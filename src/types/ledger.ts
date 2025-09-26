export interface LedgerReportRequest {
  fromDate: string;
  toDate: string;
  clientCode: string;
  pageNo?: number;
  pageSize?: number;
}

export interface LedgerReportData {
  summary?: Summary;
  ledger_info:
    | LedgerInfo[]
    | MarginSummary[]
    | CollateralDetails[]
    | MTFDetails[];
}

export interface LedgerReportResponse {
  reqId: string;
  message: string;
  success: boolean;
  status: string;
  errorCode: string | null;
  data: LedgerReportData;
}

export type MarginSummary = {
  exchange: string;
  actualMargin: number;
  peakMargin: number;
  postedMargin: number;
  rePledgeValue: number;
  cashEquivalent: number;
  fixMargin: number;
  pledgeValue: number;
};

export interface MarginSummaryResponse {
  reqId: string;
  message: string;
  success: boolean;
  status: string;
  errorCode: string | null;
  data: MarginSummary[];
}

export type CollateralDetails = {
  exchange: string;
  scriptName: string;
  segment: string;
  exchgRate: number;
  smcHairCut: number;
  rePledgeQty: number;
  rePledgeValue: number;
  pledgeQty: number;
  pledgeValue: number;
  cuspaQty: number;
  cuspaValue: number;
};

export type CollateralDetailsResponse = {
  reqId: string;
  message: string;
  success: boolean;
  status: string;
  errorCode: string | null;
  data: CollateralDetails[];
};

export type unbilled_charges = {
  charge_name: string;
  charge_amt: number;
};

export type Summary = {
  opening_balance: string;
  closing_balance: string;
  unbilled_charged: string;
  unbilled_breakup: unbilled_charges[];
  total_records: number;
};

export type LedgerInfo = {
  VNO: string;
  EDT: string;
  VDT: string;
  NARRATION: string;
  SHORTDESC: string;
  Credit: string;
  Debit: string;
  RunningBal: string;
  Segment: string;
};

export type MTFDetails = {
  exchange: string;
  name: string;
  exchgRate: number;
  mtfCollQty?: number;
  mtfCollValue?: number;
  mtfFundedQty?: number;
  mtfFundedValue?: number;
};

export type MTFDetailsResponse = {
  reqId: string;
  message: string;
  success: boolean;
  status: string;
  errorCode: string | null;
  data: {
    mtfDetailList: MTFDetails[];
    mtfMeta: {
      totalMtfFundedValue: number;
      totalMtfCollateralValue: number;
    };
  };
};

export type MTFFundedDetailsResponse = {
  reqId: string;
  message: string;
  success: boolean;
  status: string;
  errorCode: string | null;
  data: {
    mtfFundedList: MTFDetails[];
    mtfMeta: {
      totalMtfFundedValue: number;
      totalMtfCollateralValue: number;
    };
  };
};

export type MTFCollateralDetailsResponse = {
  reqId: string;
  message: string;
  success: boolean;
  status: string;
  errorCode: string | null;
  data: {
    mtfCollateralList: MTFDetails[];
    mtfMeta: {
      totalMtfFundedValue: number;
      totalMtfCollateralValue: number;
    };
  };
};
