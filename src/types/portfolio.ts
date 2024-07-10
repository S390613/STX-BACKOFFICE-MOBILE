import { Response, WithSMC } from 'types';

export interface PortfolioRequest {
  FromDate: string;
  Party: string;
  ToDate: string;
  WithSMC: WithSMC;
}

export interface Holding {
  AVGRate: number;
  BSECode: string;
  CloseRate: number;
  DayPerChange: number;
  Gain: number;
  HoldVal: number;
  Holding: number;
  ISIN: string;
  Industry: string;
  MKTRate: number;
  MKTValue: number;
  NSESymbol: string;
  Name: string;
  OverAllperchange: number;
  PL: number;
  Secu: string;
  Unrealise: number;
  cap: string;
  lgain: number;
  token: string;
}

export type PortfolioDetailsResponse = Response<Holding[]>;

export type PortfolioSummaryResponse = Response<{
  DayGainPerc: number;
  Gain: number;
  HoldVal: number;
  MktValue: number;
  OverallGain: number;
  OverallPerc: number;
  PrvValue: number;
}>;

export interface HoldDiff {
  DPhold: number;
  Diff: number;
  Portfolio: number;
  isin: string;
  name: string;
  secu: string;
}

export type PortfolioHoldDiffResponse = Response<HoldDiff[]>;

export enum ActionType {
  Add = 'I',
  Delete = 'MAND',
  Update = 'MAN',
}

export interface AddTransactionRequest {
  Action: ActionType.Add | ActionType.Update;
  BuySell: 'B' | 'S';
  Party: string;
  Qty: number;
  Rate: number;
  Scrip: string;
  Seg: string;
  Source: string;
  Stt: number;
  Taxes: number;
  TrDate: string;
  WithSMC: WithSMC;
  rowid: string;
}

export type AddTransactionResponse = Response<string>;

export interface DeleteTransactionRequest {
  Action: ActionType.Delete;
  rowid: string;
}

export type DeleteTransactionResponse = Response<string>;

export interface ScripWiseTransaction {
  AvgRate: number;
  Qty: number;
  Rowid: string;
  TrDate: string;
  TxnType: string;
  Type: string;
  Value: number;
}

export type ScripWiseTransactionRequest = { ScripCode: string };

export type ScripWiseTransactionResponse = Response<ScripWiseTransaction[]>;

export type STCGLTCGReportRequest = {
  FromDate: string;
  ToDate: string;
  Party: string;
  WithSMC?: WithSMC;
};

export interface STCGLTCGReport {
  BuyAVGRate: number;
  BuyQTY: number;
  LGain: number;
  Name: string;
  Party: string;
  Remarks: string;
  SGain: number;
  STT: number;
  Secu: string;
  SellAVGRate: number;
  SellQTY: number;
  SellVal: number;
  Speculative: number;
  StrDate: string;
  TRDate: string;
  Val: number;
}

export interface STCGLTCGReportGrouped {
  BuyAVGRate: number;
  BuyQTY: number;
  LGain: number;
  Name: string;
  Party: string;
  Remarks: string;
  SGain: number;
  STT: number;
  Secu: string;
  SellAVGRate: number;
  SellQTY: number;
  SellVal: number;
  Speculative: number;
  StrDate: string;
  TRDate: string;
  SLGain: number,
  Val: number;
  Transactions: STCGLTCGReport[];
}

export type STCGLTCGReportResponse = Response<STCGLTCGReportGrouped[]>;

export interface PLReport {
  AVGRate: number;
  BuyAVGRate: number;
  BuyDate: string;
  BuyQTY: number;
  BuyValue: number;
  Charges: number;
  Days: number;
  HoldVal: number;
  Holding: number;
  LGain: number;
  MKTRate: number;
  Name: string;
  OPAVGRate: number;
  OPQTY: number;
  OPValue: number;
  OpDate: string;
  SGain: number;
  STTPaid: number;
  Secu: string;
  SellAVGRate: number;
  SellQTY: number;
  SellVal: number;
  Specilative: number;
  StrDate: string;
  Unrealise: number;
}

export interface PLReportGrouped {
  AVGRate: number;
  BuyAVGRate: number;
  BuyDate: string;
  BuyQTY: number;
  BuyValue: number;
  Charges: number;
  Days: number;
  HoldVal: number;
  Holding: number;
  LGain: number;
  MKTRate: number;
  Name: string;
  OPAVGRate: number;
  OPQTY: number;
  OPValue: number;
  OpDate: string;
  SGain: number;
  STTPaid: number;
  Secu: string;
  SellAVGRate: number;
  SellQTY: number;
  SellVal: number;
  SLGain: number,
  TotalGainLoss: number,
  Specilative: number;
  StrDate: string;
  Unrealise: number;
  Transactions: PLReport[];
}

export type PLReportRequest = {
  FromDate: string;
  ToDate: string;
  Party: string;
  WithSMC?: WithSMC;
};

export type PLReportResponse = Response<PLReportGrouped[]>;

export type FNOPLReportRequest = {
  fromDate: string;
  toDate: string;
  partyCode: string;
  WithSMC?: WithSMC;
}

export type FNOPLReport = {
  scripName: string;
  openingBuyQty: number;
  openingBuyRate: number;
  openingBuyVal: number;
  openingSellQty: number;
  openingSellValue: number;
  buyQty: number;
  buyValue: number;
  sellQty: number;
  sellValue: number;
  buyClosePos: number;
  sellClosePos: number;
  netValue: number;
  clRate: number;
  brokerage: number;
  serviceTax: number;
  sebiTax: number;
  turnTax: number;
  brokerCharges: number;
  sttCharges: number;
  otherCharges: number;
  buyRate: number;
  sellRate: number;
  unrealizedPnL: number;
  realizedPnL: number;
  chargesAndTaxes: number;
}

export type FNOPLReportResponse = {
  status: string
  totalUnrealisedPnL: number;
  totalRealisedPnL: number;
  totalChargesAndTaxes: number;
  totalBrokerage: number;
  totalServiceTax: number;
  totalTurnoverTax: number;
  totalSebiTax: number;
  totalBrokerCharges: number;
  totalSttCharges: number;
  totalOtherCharges: number;
  brokerage: number;
  serviceTax: number;
  sebiTax: number;
  turnTax: number;
  brokerCharges: number;
  sttCharges: number;
  otherCharges: number;
  scripts: FNOPLReport[]
}
