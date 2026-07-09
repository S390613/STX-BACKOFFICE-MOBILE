import type { Response } from "types";
import { Combined, Exchange, Filter, Segment } from "./common";

export interface ClientLedgerRequest {
  combinedon: Combined;
  excd: Exchange;
  filteron: Filter;
  fromdate: string;
  party: string;
  seg: Segment;
  todate: string;
  withmrg: string;
  withmtf: string;
}

export interface LedgerHolding {
  Amount: string;
  BillNo: string;
  CreditAmount: string;
  DebitAmount: string;
  DrCr: string;
  Excd: string;
  Narr: string;
  RunDrCr: string;
  RunningBalance: string;
  Settlement: string;
  TRDate: string;
}

export type ClientLedgerResponse = Response<{
  mtf: LedgerHolding[] | null;
  normal: LedgerHolding[] | null;
}>;

export type ClientLedgerResponse1 = Response<LedgerHolding[] | null>;

export type SettlementRequest = { common: string };

export type SettlementResponse = Response<any>;

export interface OutstandingPosition {
  Series: string;
  Symbol: string;
  avgrate: string;
  bqty: string;
  contractname: string;
  convqty: string;
  excd: string;
  party: string;
  scrip: string;
  scripname: string;
  sqty: string;
  val: string;
  releasedPL: string;
  unreleasedPL: string;
  instTyp: string;
  netQty: string;
}

export interface OutstandingRequestExtended {
  from: string;
  to: string;
  segment: string;
  party: string;
}

export interface OutstandingRequest {
  party: string;
  segment: string;
  fromDate: string;
  toDate: string;
}

export type OutstandingResponse = Response<OutstandingPosition[]>;

export interface TradeConfirmationRequest {
  Party: string;
  Segment:
    | "ALL"
    | "NSECM"
    | "BSECM"
    | "NSEFO"
    | "NSXFO"
    | "BSXFO"
    | "BSEFO"
    | "BCX"
    | "BCXCO"
    | "MCXFO"
    | "MCX";
  FromDate: string;
  ToDate: string;
  seg?: string;
}

export type TradeConfirmationResponse = Response<{
  TradeCommodity?: Trade[];
  TradeDerrivative?: Trade[];
  TradeEquity?: TradeEquity[];
}>;

export interface Trade {
  Series: string;
  Symbol: string;
  bs: string;
  callput: string;
  convqty?: number;
  duedate: string;
  excd: string;
  instrument: string;
  ordno: string;
  ottime: string;
  qty: number;
  rate: number;
  secu: string;
  sname: string;
  strike: string;
  trade: string;
  trdate: string;
  ttime: string;
}

export interface TradeEquity {
  SERIES: string;
  SYMBOL: string;
  bs: string;
  excd: string;
  ordno: string;
  ottime: string;
  qty: number;
  rate: number;
  secu: string;
  sname: string;
  trade: string;
  trdate: string;
  ttime: string;
}

export interface MyHolding {
  Series: string;
  Symbol: string;
  hcvalue: number;
  isin: string;
  netvalue: number;
  qty: number;
  rate: number;
  secu: string;
  sname: string;
}

export type MyHoldingResponse = Response<MyHolding[]>;

export type MyHoldingRequest = { Party: string };

export interface HoldingDetails {
  HCValue: number;
  ISIN: string;
  MTFCollTrateral: number;
  MTFMargin: number;
  Onbehalf: number;
  Rate: number;
  SName: string;
  Secu: string;
  Series: string;
  Symbol: string;
  bsependqty: number;
  dpQty: number;
  margin: number;
  nsependqty: number;
  shortage: number;
}

export type HoldingDetailsResponse = Response<HoldingDetails[]>;

export type HoldingDetailsRequest = { Party: string; Secu: string };

export interface EquitySettlement {
  avgrate: string;
  contract: string;
  excd: string;
  netqty: string;
  netvalue: string;
  party: string;
  pqty: string;
  pvalue: string;
  secu: string;
  sname: string;
  sqty: string;
  stt: string;
  svalue: string;
  trdate: string;
}

export type EquitySettlementResponse = Response<EquitySettlement[]>;

export type EquitySettlementRequest = {
  party: string;
  seg: string;
  billNo: string;
  setCode: string;
};

export interface CommoditySettlement {
  CLOSERATE: string;
  CONTRACT: string;
  EXCD: string;
  MRATE: string;
  NETVALUE: string;
  PARTY: string;
  PQTY: string;
  QTY: string;
  SECU: string;
  SNAME: string;
  SQTY: string;
  STT: string;
  TRDATE: string;
}

export type CommoditySettlementResponse = Response<CommoditySettlement[]>;

export type CommoditySettlementRequest = {
  party: string;
  seg: string;
  billNo: string;
  setCode: string;
};

export interface PAndLDate {
  ltdcur: string;
  sdtcur: string;
}

interface PAndLLoginResponseData {
  accessToken?: string;
  refreshToken?: string;
  expiresIn?: number;
}

interface PAndLLoginRequesteData {
  appId: number;
  envId: number;
  apiKey: string;
}

export type PAndLResponse = Response<PAndLDate[]>;

export type PAndLLoginRequest = PAndLLoginRequesteData;

export type PAndLLoginResponse = PAndLLoginResponseData;

export type PAndLRequest = {
  party?: string;
  party_code?: string;
  from_date?: string;
  to_date?: string;
};

export interface TotalPAndL {
  future_profit: number;
  future_turnover: number;
  option_profit: number;
  option_turnover: number;
  total_bf_amt: number;
  total_charges: number;
  total_exc_ass_amt: number;
  total_exc_ass_qty: number;
  total_gross_profit: number;
  total_net_qty: number;
  total_net_realized_pnl: number;
  total_net_unrealized_pnl: number;
  total_purchase: number;
  total_purchase_amt: number;
  total_realized_pnl: number;
  total_sell: number;
  total_sell_amt: number;
  total_stt: number;
  total_unrealized_pnl: number;
  total_brokerage: number;
  total_exch_txn_tax: number;
  total_sebi_tax: number;
  total_stamp_duty: number;
  total_service_tax: number;
  total_other_charges: number;
}

export interface PAndLReportData {
  symbol?: string;
  expiry_date?: string;
  inst_type?: string;
  strike_price?: number | string;
  option_type?: string;
  net_qty?: number | string;
  avg_rate?: number | string;
  bf_qty?: number | string;
  bf_rate?: number | string;
  bf_amt?: number | string;
  purchase_qty?: number | string;
  purchase_rate?: number | string;
  purchase_amt?: number | string;
  sell_qty?: number | string;
  sell_rate?: number | string;
  sell_amt?: number | string;
  exc_ass_qty?: number | string;
  exc_ass_amt?: number | string;
  stt?: number | string;
  charges?: number | string;
  realized_pnl?: number | string;
  unrealized_pnl?: number | string;
  GainEntries?: any[];
  tags?: string[];
  Isin: string;
  segmentflag?: boolean;
}

export interface PAndLApiResponse {
  data?: PAndLReportData[];
  total_pnl?: TotalPAndL;
  error?: any;
}

export interface AgeingEntries {
  Secu: string;
  Name: string;
  OpDate: string;
  OPQTY: number;
  OPAVGRate: number;
  OPValue: number;
  BuyDate: string | null;
  BuyQTY: number;
  BuyAVGRate: number;
  BuyValue: number;
  StrDate: string | null;
  SellQTY: number;
  SellAVGRate: number;
  SellVal: number;
  Holding: number;
  AVGRate: number;
  HoldVal: number;
  Charges: number;
  STTPaid: number;
  MKTRate: number;
  Specilative: number;
  SGain: number;
  LGain: number;
  Realise: number;
  Unrealise: number;
  Days: number;
  Isin: string;
  tags?: string[];
  segmentflag?: boolean;
}

export type SegmentData = {
  data?: {
    AgeingEntries: AgeingEntries[];
    Charges: number;
    Realise: number;
    Unrealise: number;
    STT: number;
  };
  meta?: any;
  error?: any;
};

export type PnLMobileRowType = {
  id?: string | number;
  symbol: string;
  realized_pnl?: number;
  unrealized_pnl?: number;
  [key: string]: any;
  tags?: any[];
};
