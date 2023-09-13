import { CommonRequest, Exchange } from 'types/common';
import {
  Exchange as FeedExchange,
  FeedRequest,
  GlobalSearchRequest,
  Segment,
  Source,
  UserType,
} from 'types/feed';

/**
 * Creates a string with a specific format based on the given inputs.
 *
 * @param {string} party - An object containing information about the party.
 * @param {Exchange} [exchange=Exchange.ALL] - An optional enum value representing the exchange type.
 * @param {string} [bill=''] - An optional string representing the bill.
 * @param {string} [settlement=''] - An optional string representing the settlement.
 * @param {string} [from=''] - An optional string representing the starting point.
 * @param {string} [to=''] - An optional string representing the end point.
 * @return {string} A string with a specific format based on the given inputs.
 */
export const makeCommon = ({
  party,
  exchange = Exchange.ALL,
  bill = '',
  settlement = '',
  from = '',
  to = '',
}: CommonRequest) => {
  if (from && to) {
    return `${party}|FT|${exchange}|2023|${from}|${to}|||`;
  }
  return `${party}|FT|${exchange}|2023|${bill}|${settlement}|||`;
};

export const makeSearch = (query: string): GlobalSearchRequest => {
  return {
    wt: 'json',
    indent: 'true',
    rows: '50',
    fq: 'Inst_s:EQUITY',
    // sort: 'Inst_s asc,volume_i desc,Ticker_t asc,ExpDate_s asc',
    // fl: 'Sid_s,Seg_s,Sym_t,_Exch_s,TradeSym_t,CompName_t,Inst_s,ExpDate_s,Series_s,Ticker_t,ISIN_code_s,volume_i,Upper_ckt_d,LoweCkt_d,NSE_Regular_lot_i,Face_value_s,NSE_tick_size_d,ExpCode_s,Strike_d,OptType_s,Mcx_Multiplier_i,UnderLyingId_s,LOT_UNITS_s,Mjid_s,Gsm_s,Gsm_Stage_s,Fno_Flag_s,IntradayMargin_i,BOPrmMargin_i,BONrmlMargin_i,DeliveryMargin_i,MTFMargin_i,Sector_s,MarketType_s',
    // fq: [
    // '-((_Exch_s:NSE AND Seg_s:M)OR(customdatainst:OPT_CHAIN)OR(customdatainst:OPT_SUMMARY)OR(customdatainst:FUT_SUMMARY)OR(_Exch_s:BSE AND Seg_s:M)OR(_Exch_s:BSE AND Seg_s:D)OR(_Exch_s:MCX AND Inst_s:COM)OR(_Exch_s:NCDEX AND Inst_s:COM))',
    // 'Inst_s:EQUITY',
    // ],
    // 'csv.separator': '~',
    q: `{!q.op=AND df=SearcTerm_s}*${query.toUpperCase()}*`,
  };
};

export const makeLiveFeed = (
  party: string,
  scrips: (number | string)[],
  exchange: FeedExchange,
  segment: Segment
): FeedRequest => {
  const isStringArray =
    Array.isArray(scrips) &&
    scrips.length > 0 &&
    scrips.every((value) => {
      return typeof value === 'string';
    });
  return {
    RequestCode: isStringArray ? '146' : '150',
    UserId: party,
    Count: scrips.length.toString(),
    Data: {
      SecIdxCode: -1,
      Exch: exchange,
      Seg: segment,
      [isStringArray ? 'TradingSymbolLst' : 'ScripIdLst']: scrips,
    },
    DoCompress: false,
    UserType: UserType.Client,
    Source: Source.mWeb,
    Reserved: '',
  };
};
