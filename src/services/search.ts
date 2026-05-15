import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { store } from "store";
import { GlobalSearchRequest, GlobalSearchResponse } from "types/feed";

export const solrService = createApi({
  reducerPath: "solr",
  baseQuery: fetchBaseQuery({
    baseUrl:
      process.env.NEXT_PUBLIC_USE_PROXY_SERVICE === "1"
        ? "/api/search"
        : process.env.NEXT_PUBLIC_SOLR_SERVICE_URL,
  }),
  endpoints(build) {
    return {
      globalSearch: build.query<GlobalSearchResponse, GlobalSearchRequest>({
        query: (params) => ({ url: "/solr/GlobalSearch/select", params }),
      }),
    };
  },
});

export const searchScripISIN = createApi({
  reducerPath: "searchScripISIN",
  tagTypes: ["SearchISIN"],

  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_UAT_SEARCH_TOKEN_ISIN,
    // baseUrl: process.env.NEXT_PUBLIC_PRD_SEARCH_TOKEN_ISIN,

    credentials: "include",
    prepareHeaders: (headers) => {
      const auth = store.getState().auth;
      const AuthToken = auth.AuthToken;
      const Source = auth.Source;

      const platform = auth.Platform || "web";
      headers.set("x-platform", platform);
      headers.set("accept", "application/json, text/plain, */*");
      headers.set("x-auth-token", `${AuthToken}`);
      if (Source) {
        headers.set("Source", Source);
      }

      return headers;
    },
  }),

  endpoints: (build) => ({
    searchByISIN: build.query<
      GlobalSearchResponse,
      { isin: string; clientId: string }
    >({
      query: ({ isin, clientId }) => ({
        url: `/searchScripISIN`,
        method: "GET",
        params: {
          isin,
        },
        headers: {
          "x-client-id": clientId,
        },
      }),
    }),
    searchByBulkISIN: build.query<
      GlobalSearchResponse,
      { isin: string; clientId: string }
    >({
      query: ({ isin, clientId }) => ({
        url: `/searchScripISINBulk`,
        method: "GET",
        params: {
          isin,
        },
        headers: {
          "x-client-id": clientId,
        },
      }),
    }),
    searchScripSymbolExpiry: build.query<
      GlobalSearchResponse,
      {
        isin?: string;
        symbol?: string;
        expiry_date?: string;
        instr?: string;
        option_type?: string;
        strike_price?: string;
        clientId: string;
      }
    >({
      query: ({ clientId, ...params }) => ({
        url: `/searchScripSymbolExpiry`,
        method: "GET",
        params,
        headers: {
          "x-client-id": clientId,
        },
      }),
    }),
  }),
});
