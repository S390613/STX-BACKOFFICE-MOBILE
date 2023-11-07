import { Stack } from '@mui/material';
import { Error } from 'components/states/Error';
import { Loading } from 'components/states/Loading';
import { NoData } from 'components/states/NoData';
import { useLivePrices } from 'hooks/feed';
import { portfolioService } from 'services/portfolio';
import { useSelector } from 'store';
import { WithSMC } from 'types';
import { HoldDiff, Holding } from 'types/portfolio';
import { makeString } from 'utils/date';
import { N } from 'utils/number';
import { HoldDiffCard } from './HoldDiffCard';

type Props = { type: WithSMC };

export const PortfolioVsHolding = ({ type }: Props) => {
  const { party } = useSelector((state) => state.auth);
  const {
    data: holdDiffData,
    isLoading,
    isError,
  } = portfolioService.useHoldDiffQuery(party);

  const { data: holdingsData } = portfolioService.usePortfolioDetailsQuery(
    {
      FromDate: makeString(new Date(2020, 3, 1)),
      ToDate: makeString(new Date()),
      Party: party,
      WithSMC: type,
    },
    { skip: !type }
  );

  const holdings = useLivePrices(holdingsData?.data);

  const mergedData: Array<Holding & HoldDiff> = [];

  holdDiffData?.data?.forEach((holdDiff) => {
    const holding = holdings?.find((hold) => hold.ISIN === holdDiff.isin);
    if (!holding) return;
    mergedData.push({
      ...holdDiff,
      ...holding,
      MKTValue: +N(holding.MKTRate).times(holdDiff.Portfolio),
    });
  });

  return (
    <Stack gap={2} pb={8} direction='row' flexWrap='wrap'>
      {isLoading ? (
        <Loading />
      ) : isError ? (
        <Error />
      ) : mergedData?.length === 0 ? (
        <NoData />
      ) : (
        mergedData?.map((symbol) => (
          <HoldDiffCard key={symbol.ISIN} symbol={symbol} />
        ))
      )}
    </Stack>
  );
};
