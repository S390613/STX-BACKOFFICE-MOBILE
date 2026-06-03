import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { store } from "store";
import {
  PAndLLoginRequest,
  PAndLLoginResponse,
  PAndLResponse,
} from "types/backoffice";

export const pAndLService = createApi({
  reducerPath: "pAndLDate",
  baseQuery: fetchBaseQuery({
    baseUrl:
      process.env.NEXT_PUBLIC_USE_PROXY_SERVICE === "0"
        ? "/api/pAndL"
        : process.env.NEXT_PUBLIC_ENV === "DEV"
          ? process.env.NEXT_PUBLIC_PANDL_REPORT_UAT_SERVICE_URL
          : process.env.NEXT_PUBLIC_PANDL_REPORT_PRD_SERVICE_URL,
    credentials: "include",
    prepareHeaders: (headers) => {
      const AuthToken = store.getState().auth.AuthToken;
      const SecureToken = store.getState().auth.SecureToken;
      const OdinSessionToken = store.getState().auth.OdinSessionToken;
      const deploymentEnv = store.getState().auth.DeploymentEnv;
      const Platform = store.getState().auth.Platform;
      headers.set("client-version", "android_11.20");
      headers.set("api-version", "v2");
      headers.set("x-api-secret", "arLaVEGwk3wBw9tBbl93Sx");
      headers.set("x-api-key", "XRCrI2kVdUmTdY0k");
      headers.set("device-id", "gyuguyg7uihiuh");
      headers.set("x-auth-type", "SESSION_BASED");

      if (Platform) {
        headers.set("Platform", Platform);
      }
      if (deploymentEnv) {
        headers.set("DeploymentEnv", deploymentEnv);
      }
      if (AuthToken) {
        headers.set("AuthToken", AuthToken);
      } else if (SecureToken) {
        headers.set("SecureToken", SecureToken);
      } else if (OdinSessionToken) {
        headers.set("OdinSession", OdinSessionToken);
      }
      return headers;
    },
  }),
  endpoints(build) {
    return {
      pAndLDate: build.query<PAndLResponse, any>({
        query: ({ party }) => ({
          url: "/api/portfolio/date-ranges",
          method: "GET",
          headers: {
            "client-id": party,
          },
        }),
      }),
      pAndLLogin: build.query<PAndLLoginResponse, PAndLLoginRequest>({
        query: (body) => ({
          url: "/api/login",
          method: "POST",
          body,
        }),
      }),
    };
  },
});
