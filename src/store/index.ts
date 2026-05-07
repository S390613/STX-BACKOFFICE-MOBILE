import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  TypedUseSelectorHook,
  useDispatch as useReduxDispatch,
  useSelector as useReduxSelector,
} from "react-redux";
import { backofficeService } from "services/backoffice";
import { pAndLService } from "services/p&l";
import { feedService } from "services/feed";
import { portfolioService } from "services/portfolio";
import { searchScripISIN, solrService } from "services/search";
import { appSlice } from "./app.slice";
import { authSlice } from "./auth.slice";
import { ledgerService } from "services/ledger";

const reducer = combineReducers({
  [portfolioService.reducerPath]: portfolioService.reducer,
  [backofficeService.reducerPath]: backofficeService.reducer,
  [pAndLService.reducerPath]: pAndLService.reducer,
  [feedService.reducerPath]: feedService.reducer,
  [ledgerService.reducerPath]: ledgerService.reducer,
  [solrService.reducerPath]: solrService.reducer,
  [searchScripISIN.reducerPath]: searchScripISIN.reducer,
  [appSlice.name]: appSlice.reducer,
  [authSlice.name]: authSlice.reducer,
});

export const store = configureStore({
  reducer,
  middleware(getDefaultMiddleware) {
    return getDefaultMiddleware().concat([
      portfolioService.middleware,
      backofficeService.middleware,
      feedService.middleware,
      solrService.middleware,
      searchScripISIN.middleware,
      pAndLService.middleware,
      ledgerService.middleware,
    ]);
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useDispatch: () => AppDispatch = useReduxDispatch;
export const useSelector: TypedUseSelectorHook<RootState> = useReduxSelector;
