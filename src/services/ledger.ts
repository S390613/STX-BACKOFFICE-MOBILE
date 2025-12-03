import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { store } from "store";
import {
  LedgerReportRequest,
  LedgerReportResponse,
  LedgerReportData,
  MarginSummary,
  MarginSummaryResponse,
  CollateralDetails,
  CollateralDetailsResponse,
  MTFDetails,
  MTFDetailsResponse,
  MTFCollateralDetailsResponse,
  MTFFundedDetailsResponse,
} from "types/ledger";

interface SessionData {
  UserId: string;
  Target_App: string;
  AuthToken: string;
  Platform: string;
  timestamp: number;
}

export const ledgerService = createApi({
  reducerPath: "ledger",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_BO_SERVICE_URL,
    credentials: "include",
    prepareHeaders: (headers) => {
      const AuthToken = store.getState().auth.AuthToken;
      const platform = store.getState().auth.Platform;
      const source = store.getState().auth.Source;
      let sessionData = localStorage.getItem("sessionData");

      if (sessionData) {
        try {
          const parsedSessionData: SessionData = JSON.parse(sessionData);
          if (parsedSessionData && parsedSessionData.UserId) {
            headers.set("client-id", parsedSessionData.UserId);
          } else {
            console.error("UserId is missing or invalid in session data.");
          }
        } catch (error) {
          console.error("Error parsing sessionData from localStorage", error);
        }
      } else {
        console.error("sessionData not found in localStorage");
      }
      headers.set("client-version", "android_11.20");
      headers.set("api-version", "V2");
      headers.set("x-api-secret", "8LPeva3XiipdSTolMZcTPv");
      headers.set("x-api-key", "Fuhsd2aDllb2vkjD");
      headers.set("device-id", "gyuguyg7uihiuh");
      headers.set("platform", platform);
      // headers.set("session", AuthToken); chanage this
      headers.set("session", "64e5e848-41cb-424d-bb81-1db52bbb9e96");
      headers.set("x-source", source);

      return headers;
    },
  }),
  keepUnusedDataFor: 1,
  endpoints(build) {
    return {
      withoutMarginReport: build.query<LedgerReportData, LedgerReportRequest>({
        query: (body) => ({
          url: "/ledger/report/v2/without-margin",
          method: "POST",
          body,
        }),
        transformResponse(response: LedgerReportResponse) {
          return {
            ...response.data,
          };
        },
      }),
      withMarginReport: build.query<LedgerReportData, LedgerReportRequest>({
        query: (body) => ({
          url: "/ledger/report/v2/with-margin",
          method: "POST",
          body,
        }),
        transformResponse(response: LedgerReportResponse) {
          return {
            ...response.data,
          };
        },
      }),
      marginSummaryReport: build.query<LedgerReportData, LedgerReportRequest>({
        query: (body) => ({ url: "/ledger/v2/summary", method: "POST", body }),
        transformResponse(response: MarginSummaryResponse) {
          const ledger_info: MarginSummary[] = [...response.data];
          return {
            ledger_info: response.data,
          };
        },
      }),
      collateralDetailsReport: build.query<
        LedgerReportData,
        LedgerReportRequest
      >({
        query: (body) => ({
          url: "/ledger/v2/collateral-details",
          method: "POST",
          body,
        }),
        transformResponse(response: CollateralDetailsResponse) {
          const ledger_info: CollateralDetails[] = [...response.data];
          return {
            ledger_info,
          };
        },
      }),
      mtfLedgerReport: build.query<LedgerReportData, LedgerReportRequest>({
        query: (body) => ({
          url: "/ledger/mtf/v2/with-mtf",
          method: "POST",
          body,
        }),
        transformResponse(response: LedgerReportResponse) {
          return {
            ...response.data,
          };
        },
      }),
      mtfDetailsReport: build.query<LedgerReportData, LedgerReportRequest>({
        query: (body) => ({
          url: "/ledger/mtf/v2/details",
          method: "POST",
          body,
        }),
        transformResponse(response: MTFDetailsResponse) {
          const ledger_info: MTFDetails[] = [...response.data.mtfDetailList];
          return {
            ledger_info,
            ...response.data,
          };
        },
      }),
      mtfFundedDetailsReport: build.query<
        LedgerReportData,
        LedgerReportRequest
      >({
        query: (body) => ({
          url: "/ledger/mtf/v2/funded-details",
          method: "POST",
          body,
        }),
        transformResponse(response: MTFFundedDetailsResponse) {
          const ledger_info: MTFDetails[] = [...response.data.mtfFundedList];
          return {
            ledger_info,
            ...response.data,
          };
        },
      }),
      mtfCollateralDetailsReport: build.query<
        LedgerReportData,
        LedgerReportRequest
      >({
        query: (body) => ({
          url: "/ledger/mtf/v2/collateral-details",
          method: "POST",
          body,
        }),
        transformResponse(response: MTFCollateralDetailsResponse) {
          const ledger_info: MTFDetails[] = [
            ...response.data.mtfCollateralList,
          ];
          return {
            ledger_info,
            ...response.data,
          };
        },
      }),
      combinedLedgerReport: build.query<LedgerReportData, LedgerReportRequest>({
        query: (body) => ({
          url: "/ledger/report/v2/combined",
          method: "POST",
          body,
        }),
        transformResponse(response: LedgerReportResponse) {
          return {
            ...response.data,
          };
        },
      }),
    };
  },
});
