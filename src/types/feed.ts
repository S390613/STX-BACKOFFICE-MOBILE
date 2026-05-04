export enum UserType {
  Client = "C",
  Guest = "G",
}

export enum Source {
  Website = "W",
  mWeb = "M",
  Android = "N",
  iOS = "I",
  Admin = "A",
  TWS = "R",
  OWS = "O",
}

export enum Exchange {
  NSE = 1,
  BSE = 2,
  MCX = 3,
  NCDEX = 4,
}

export enum Segment {
  Equity = 1,
  FNO = 2,
  Currency = 3,
  BSE_Equity = 4,
  MCX_Commodity = 5,
  NCDEX_Commodity = 6,
}

export interface FeedData {
  SecIdxCode: number;
  Exch: Exchange;
  Seg: Segment;
  ScripIdLst?: number[]; // for 150, 151 and 152 requests
  TradingSymbolLst?: string[]; // for 131 request
}

export interface FeedRequest {
  RequestCode: "150" | "151" | "152" | "146";
  UserId: string;
  Data: FeedData;
  Count: string;
  DoCompress: boolean;
  UserType: UserType;
  Source: Source;
  Reserved: string;
}

export type FeedResponse = {
  excgId: string;
  segment: string;
  exchSecurityId: string;
  lastTradedPrice: string;
  averageTradePrice: string;
  openPrice: string;
  highPrice: string;
  lowPrice: string;
  closePrice: string;
  netPriceChange: string;
  perChange: string;
  touchBuyQty: string;
  touchBuyPrice: string;
  touchSellQty: string;
  touchSellPrice: string;
  lastTradedQty: string;
  oi: string;
  totalBuyQty: string;
  totalSellQty: string;
  volTradedToday: string;
  lastTradeTime: string;
  lastUpdateTime: string;
  marketType: string;
  highExecBand: string;
  lowExecBand: string;
  isin: string;
};

export type GlobalSearchRequest = Partial<{
  [key in
    | "wt"
    | "indent"
    | "rows"
    | "sort"
    | "csv.separator"
    | "fl"
    | "fq"
    | "q"]: string | string[];
}>;

export type GlobalSearchResponse = {
  responseHeader: ResponseHeader;
  response: GlobalSearchData;
  data: SearchResult[];
};

export type GlobalSearchData = {
  numFound: number;
  start: number;
  numFoundExact: boolean;
  docs: SearchResult[];
};

export type SearchResult = {
  Sid_s: string; // "3499"
  Seg_s: string; // "E"
  Sym_t: string; // "TATASTEEL"
  Ticker_t: string; // "TATASTEEL"
  TradeSym_t: string; // "TATASTEEL-EQ"
  CompName_t: string; // "PATEL STEEL LIMITED"
  Inst_s: string; // "EQUITY"
  Series_s: string; // "EQ"
  ExpDate_s: Date; // "0001-01-01T00:00:00"
  ExpDate_s_julian: number[];
  OptType_s: string; // " "
  Strike_d: number; // 0.0
  ExpCode_s: string; // "0"
  ExpCode_i: number;
  Gsm_s: string; // "N"
  UnderLyingId_s: string; // "0"
  _Exch_s: string; // "NSE"
  NSE_tick_size_d: number; // 0.05
  NSE_Regular_lot_i: number; // 1
  Mcx_Multiplier_i: number; // 1
  Upper_ckt_d: number; // 115.7
  LoweCkt_d: number; // 94.7
  SearcTerm_s: string;
  ISIN_code_s: string; // "INE081A01020"
  LOT_UNITS_s: string; // "null"
  Sector_s: string; // "Steel"
  ExchStatus_s: string;
  Face_value_s: string; // "1"
  MarketType_s: string; // "LARGECAP"
  MarketCap_d: number;
  UpperCkt_d: number;
  LowerCkt_d: number;
  volume_i: number; // 24208481
  FreezeQty_i: number;
  ExchTradingSymbol_s: string;
  Index_ss: string[];
  Mjid_s: string; // "594470"
  Gsm_Stage_s: string; // " "
  Gsm_Description_s: string;
  Fno_Flag_s: string; // "Y"
  T2T_Flag_s: string;
  IntradayMargin_i: number; // 5
  BOPrmMargin_i: number; // 5
  BONrmlMargin_i: number; // 5
  DeliveryMargin_i: number; // 1
  MTFMargin_i: number; // 50
  d_exch: string;
  d_exch_t: string;
  disp_inst_s: string;
  disp_inst_t: string;
  disp_sym_s?: string;
  disp_sym_t?: string;
  oms_sym_s: string;
  oms_id_s: string;
  expcode_n_s: string;
  search_term_new_s: string;
  priority_i: number;
  IndexNID_s: string;
  SubSector_s: string;
  ListingDate_dt: Date;
  exchInstname_s: string;
  isDetailedFNo_s: string;
  Seo_symbol_s?: string;
  davailablef_s: string;
  id: string;
  _version_: number;
  exp_type_s?: string;
};

export type ResponseHeader = {
  status: number;
  QTime: number;
  params: GlobalSearchRequest;
};
