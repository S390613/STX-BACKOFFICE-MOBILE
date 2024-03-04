export enum Exchange {
  ALL = '',
  NMCE = 'A',
  BSE_CM = 'B',
  NSE_CD = 'C',
  DGCX = 'D',
  BSE_DEBT = 'E',
  BSECD = 'F',
  MSEI_CD = 'G',
  ICEX = 'H',
  MSEI_CM = 'J',
  NSE_MF = 'K',
  ACE = 'L',
  MCX = 'M',
  NSE = 'N',
  BSE_MF = 'O',
  NSE_DEBT = 'Q',
  NSE_SLBM = 'R',
  BSE_SLBM = 'S',
  NSEL = 'T',
  UCX = 'U',
  MSEI_FO = 'W',
  BSE_FO = 'X',
  NCDEX = 'Y',
  NSE_FO = 'Z',
}

export enum Combined {
  FAMILY = 'F',
  SUBCODE = 'S',
  INDIVIDUAL = '',
}

export enum Filter {
  DEBIT = 'DEBIT',
  CREDIT = 'CREDIT',
  CHEQUE = 'CHEQUE',
  BILL = 'BILL',
  ALL = '',
}

export enum Segment {
  N='N',
  ALL = 'ALL',
  EQUITY = 'EQUITY',
  FUTURE = 'FUTURE',
  CURRENCY = 'CURRENCY',
  MULTICOM = 'MULTICOM',
  NATIONALCOM = 'NATIONALCOM'
}


export type CommonRequest = {
  party: string;
  exchange?: Exchange;
  bill?: string;
  settlement?: string;
  from?: string;
  to?: string;
};
