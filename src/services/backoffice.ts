import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { store } from 'store';
import { getTime, parse } from 'date-fns';
import {
  ClientLedgerRequest,
  ClientLedgerResponse,
  ClientLedgerResponse1,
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
  TradeConfirmationResponse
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
      const SecureToken = store.getState().auth.SecureToken;
      const OdinSessionToken = store.getState().auth.OdinSessionToken;
      const deploymentEnv = store.getState().auth.DeploymentEnv;
      const Platform = store.getState().auth.Platform;
      if (deploymentEnv) {
        headers.set('DeploymentEnv', deploymentEnv);
      }
      if (Platform) {
        headers.set('Platform', Platform);
      }
      if(AuthToken) {
        headers.set('AuthToken', AuthToken);
      } else if(SecureToken) {
        headers.set('SecureToken', SecureToken);
      } else if(OdinSessionToken) {
        headers.set('OdinSession', OdinSessionToken);
      }
      return headers;
    },
  }),
  endpoints(build) {
    return {
      clientLedger: build.query<ClientLedgerResponse, ClientLedgerRequest>({
        query: (body) => ({ url: '/getfinled', method: 'POST', body }),
        transformResponse(response: ClientLedgerResponse1) {
          const mtf = [...(response?.data || [])];
          const normal = [...(response?.data || [])];
          // mtf.sort(
          //   (a, b) =>
          //     getTime(parse(b.TRDate, 'dd-MM-yyyy HH:mm:ss', new Date())) -
          //     getTime(parse(a.TRDate, 'dd-MM-yyyy HH:mm:ss', new Date()))
          // );
          // normal.sort(
          //   (a, b) =>
          //     getTime(parse(b.TRDate, 'dd-MM-yyyy HH:mm:ss', new Date())) -
          //     getTime(parse(a.TRDate, 'dd-MM-yyyy HH:mm:ss', new Date()))
          // );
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
      pdfGetfinledCls: build.query<Blob, ClientLedgerRequest>({
        query: (body) => ({ url: '/PdfGetfinledCls', method: 'POST', body }),
      }),
      myHoldings: build.query<MyHoldingResponse, MyHoldingRequest>({
        query: (body) => ({ url: '/StkList', method: 'POST', body }),
      }),
      holdingDetails: build.query<
        HoldingDetailsResponse,
        HoldingDetailsRequest
      >({
        query: (body) => ({ url: '/StockDetail', method: 'POST', body }),
      }),
      outstandingPosition: build.query<OutstandingResponse, OutstandingRequest>(
        {
          query: (body) => ({ url: '/GetOutstanding', method: 'POST', body }),
        }
      ),
      tradeConfirmation: build.query<
        TradeConfirmationResponse,
        TradeConfirmationRequest
      >({
        query: (body) => ({ url: '/TrdConfirmation', method: 'POST', body }),
        transformResponse(response: any) {
          const _data = response.data;
          return {
            ...response,
            TradeEquity: _data
          }
        },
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
