import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { FeedRequest, FeedResponse } from 'types/feed';

export const feedService = createApi({
  reducerPath: 'feed',
  baseQuery: fetchBaseQuery({
    baseUrl:
      process.env.NEXT_PUBLIC_USE_PROXY_SERVICE === '1'
        ? '/api/feed'
        : process.env.NEXT_PUBLIC_FEED_SERVICE_URL,
  }),
  endpoints(build) {
    return {
      liveFeed: build.query<FeedResponse[], FeedRequest>({
        query: (body) => ({
          url: '/MKTDATASCAN/api/MDatas3/LiveFeed',
          method: 'POST',
          body,
        }),
        // NSE|E|11536|3217.55|3221.37|3210|3234.5|3203.05|3199.85|17.7000000000003|0.55|1|3217.55|31|3217.75|1|0|120659|151890|641609|19/05/2023 12:39:20||NL|0|0^NSE|E|22|1710.45|1716.16|1719.95|1728.4|1705|1712.45|-2|-0.12|15|1710.05|34|1710.45|6|0|70156|83313|267110|19/05/2023 12:39:20||NL|0|0
        // ExcgId|Segment|iExchSecurityId|fLastTradedPrice|fAverageTradePrice|fOpenPrice|fHighPrice |fLowPrice|fClosePrice|fNetPriceChange|Tper_change|iTouchBuyQty|fTouchBuyPrice |iTouchSellQty|fTouchSellPrice|iLastTradeQty|OI|iTotalBuyQty|iTotalSellQty|iVolTradedToday|s LastTradeTime|sLastUpdateTime|sMarketType|HighExecBand|LowExecBand
        transformResponse(rawString: string) {
          const response: FeedResponse[] = [];
          for (const record of rawString.split('^')) {
            const broadcast = record.split('|');
            response.push({
              excgId: broadcast?.[0],
              segment: broadcast?.[1],
              exchSecurityId: broadcast?.[2],
              // uncomment to simulate frequent price fluctuations
              // lastTradedPrice: (
              //   +broadcast?.[3] +
              //   (+Math.random().toFixed(2) - 1.0)
              // ).toString(),
              lastTradedPrice: broadcast?.[3],
              averageTradePrice: broadcast?.[4],
              openPrice: broadcast?.[5],
              highPrice: broadcast?.[6],
              lowPrice: broadcast?.[7],
              closePrice: broadcast?.[8],
              netPriceChange: broadcast?.[9],
              perChange: broadcast?.[10],
              touchBuyQty: broadcast?.[11],
              touchBuyPrice: broadcast?.[12],
              touchSellQty: broadcast?.[13],
              touchSellPrice: broadcast?.[14],
              lastTradedQty: broadcast?.[15],
              oi: broadcast?.[16],
              totalBuyQty: broadcast?.[17],
              totalSellQty: broadcast?.[18],
              volTradedToday: broadcast?.[19],
              lastTradeTime: broadcast?.[20],
              lastUpdateTime: broadcast?.[21],
              marketType: broadcast?.[22],
              highExecBand: broadcast?.[23],
              lowExecBand: broadcast?.[24],
              isin: broadcast?.[25],
            });
          }
          return response;
        },
      }),
    };
  },
});
