import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { store } from 'store';
import { getTime, parse } from 'date-fns';
import {
  ClientLedgerRequest,
  ClientLedgerResponse,
  CommoditySettlementRequest,
  CommoditySettlementResponse,
  EquitySettlementRequest,
  EquitySettlementResponse,
  HoldingDetailsRequest,
  HoldingDetailsResponse,
  MyHoldingRequest,
  MyHoldingResponse,
  OutstandingRequest,
  OutstandingResponse,
  TradeConfirmationRequest,
  TradeConfirmationResponse,
} from 'types/backoffice';

export const backofficeService = createApi({
  reducerPath: 'backoffice',
  baseQuery: fetchBaseQuery({
    baseUrl:
      process.env.NEXT_PUBLIC_USE_PROXY_SERVICE === '1'
        ? '/api/backoffice'
        : process.env.NEXT_PUBLIC_MOBILE_SERVICE_URL,
    credentials: 'include',
    prepareHeaders: (headers) => {
      const AuthToken = store.getState().auth.AuthToken;
      // headers.set('AuthToken', AuthToken);
      return headers;
    },
  }),
  endpoints(build) {
    return {
      clientLedger: build.query<ClientLedgerResponse, ClientLedgerRequest>({
        query: (body) => ({ url: '/getfinled', method: 'POST', body }),
        transformResponse(response: ClientLedgerResponse) {
          const mtf = [...(response?.data?.mtf || [])];
          const normal = [...(response?.data?.normal || [])];
          mtf.sort(
            (a, b) =>
              getTime(parse(a.TRDate, 'dd/MM/yyyy', new Date())) -
              getTime(parse(b.TRDate, 'dd/MM/yyyy', new Date()))
          );
          normal.sort(
            (a, b) =>
              getTime(parse(a.TRDate, 'dd/MM/yyyy', new Date())) -
              getTime(parse(b.TRDate, 'dd/MM/yyyy', new Date()))
          );
          return {
            ...response,
            data: {
              ...response.data,
              mtf,
              normal,
            },
          };
        },
      }),
      myHoldings: build.query<MyHoldingResponse, MyHoldingRequest>({
        query: (body) => ({ url: '/StockList', method: 'POST', body }),
      }),
      holdingDetails: build.query<
        HoldingDetailsResponse,
        HoldingDetailsRequest
      >({
        query: (body) => ({ url: '/StockDetail', method: 'POST', body }),
      }),
      outstandingPosition: build.query<OutstandingResponse, OutstandingRequest>(
        {
          query: (body) => ({ url: '/OutStanding', method: 'POST', body }),
        }
      ),
      tradeConfirmation: build.query<
        TradeConfirmationResponse,
        TradeConfirmationRequest
      >({
        query: (body) => ({ url: '/TradeConfirmation', method: 'POST', body }),
      }),
      settlementEquity: build.query<
        EquitySettlementResponse,
        EquitySettlementRequest
      >({
        query: (body) => ({ url: '/CLNTNETBILL', method: 'POST', body }),
      }),
      settlementCommodity: build.query<
        CommoditySettlementResponse,
        CommoditySettlementRequest
      >({
        query: (body) => ({ url: '/ClntDayNet_Com', method: 'POST', body }),
      }),
    };
  },
});
