import { milliseconds } from 'date-fns';
import { feedService } from 'services/feed';
import { portfolioService } from 'services/portfolio';
import { useSelector } from 'store';
import { WithSMC } from 'types';
import { Exchange, FeedResponse, Segment } from 'types/feed';
import { Holding, PortfolioSummaryResponse } from 'types/portfolio';
import { makeString } from 'utils/date';
import { N } from 'utils/number';
import { makeLiveFeed } from 'utils/request';

const POLLING_INTERVAL = milliseconds({ seconds: 5 });

type MinimumRequiredData = { ISIN: string };

function isHolding(holding: any): holding is Holding {
  if (holding.hasOwnProperty('Holding')) {
    return true;
  } else {
    return false;
  }
}

function updateHolding<T extends MinimumRequiredData>(
  holding: T,
  feed: FeedResponse
): T & Partial<Holding> {
  return {
    ...holding,
    MKTRate: +feed.lastTradedPrice,
    CloseRate: +feed.closePrice,
    DayPerChange: +N(feed.lastTradedPrice)
      .minus(feed.closePrice)
      .div(feed.lastTradedPrice)
      .times(100)
      .toFixed(2),
    ...(isHolding(holding) && {
      Gain: +N(feed.lastTradedPrice)
        .minus(feed.closePrice)
        .times(holding.Holding)
        .toFixed(2),
      Unrealise: +N(feed.lastTradedPrice)
        .minus(holding.AVGRate)
        .times(holding.Holding)
        .toFixed(2),
      OverAllperchange: +N(feed.lastTradedPrice)
        .minus(holding.AVGRate)
        .div(feed.lastTradedPrice)
        .times(100)
        .toFixed(2),
      MKTValue: +N(feed.lastTradedPrice).times(holding.Holding).toFixed(2),
    }),
  };
}

export const useLivePrices = <T extends MinimumRequiredData>(
  holdings?: T[] | null
): (T & Partial<Holding>)[] => {
  const { party } = useSelector((state) => state.auth);

  const { data } = feedService.useLiveFeedQuery(
    makeLiveFeed(
      party,
      holdings?.map((holding) => holding.ISIN) || [],
      Exchange.BSE,
      Segment.BSE_Equity
    ),
    {
      skip: !holdings || holdings.length === 0,
      pollingInterval: POLLING_INTERVAL,
    }
  );

  return (
    holdings?.map((holding) => {
      const feed = data?.find((res) => res.isin === holding.ISIN);
      if (feed) {
        return updateHolding(holding, feed);
      }
      return holding;
    }) || []
  );
};

export const useLiveSummary = (
  response: PortfolioSummaryResponse | undefined,
  type: WithSMC
): PortfolioSummaryResponse => {
  const { party } = useSelector((state) => state.auth);
  const { data } = portfolioService.usePortfolioDetailsQuery({
    FromDate: makeString(new Date(2020, 3, 1)),
    ToDate: makeString(new Date()),
    Party: party,
    WithSMC: type,
  });

  const holdings = useLivePrices(data?.data);

  const marketValue = holdings?.reduce(
    (total, holding) => (total += holding.MKTValue),
    0
  );

  const holdValue = holdings?.reduce(
    (total, holding) => (total += holding.HoldVal),
    0
  );

  const closeValue = holdings?.reduce(
    (total, holding) => (total += holding.CloseRate * holding.Holding),
    0
  );

  const dayPerc =
    closeValue &&
    marketValue &&
    +N(marketValue).minus(closeValue).div(marketValue).times(100).toFixed(2);

  const overallPerc =
    holdValue &&
    marketValue &&
    +N(marketValue).minus(holdValue).div(marketValue).times(100).toFixed(2);

  return {
    IsSessionExpired: response?.IsSessionExpired || false,
    RespCode: response?.RespCode || 0,
    RespMsg: response?.RespMsg || '',
    data: {
      MktValue: marketValue || response?.data?.MktValue || 0,
      PrvValue: closeValue || response?.data?.PrvValue || 0,
      HoldVal: holdValue || response?.data?.HoldVal || 0,
      DayGainPerc: dayPerc || response?.data?.DayGainPerc || 0,
      OverallPerc: overallPerc || response?.data?.OverallPerc || 0,
      Gain:
        holdings?.reduce((total, holding) => (total += holding.Gain), 0) ||
        response?.data?.Gain ||
        0,
      OverallGain:
        holdings?.reduce((total, holding) => (total += holding.Unrealise), 0) ||
        response?.data?.OverallGain ||
        0,
    },
  };
};
