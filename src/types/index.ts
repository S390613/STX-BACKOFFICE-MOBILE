export interface Response<T = any> {
  IsSessionExpired: boolean;
  RespCode: number;
  RespMsg: string | null;
  data: T | null;
}

export enum WithSMC {
  NON_SMC = 'oth',
  SMC = 'true',
  ALL = 'false',
}
