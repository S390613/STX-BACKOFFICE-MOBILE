// import { getFinalQty } from "utils/helperFunctions";

// export const getDisplayTags = (
//   row: any,
//   flag: string | undefined,
//   open: boolean,
// ) => {
//   const tags = row?.tags || [];

//   if ((flag === "All" || flag === "equity") && open !== true) {
//     if (tags[0] === "Intraday" || tags[0] === "Delivery") {
//       return ["Equity", ...tags];
//     }
//     return tags;
//   }

//   if (flag === "All" && open === true) {
//     if (tags[0] === "Intraday" || tags[0] === "Delivery") {
//       return [
//         row?.OpDate ? String(row.OpDate) : "",
//         row?.BuyQTY || row?.OPQTY
//           ? `Open Qty: ${(row.BuyQTY ?? 0) + (row.OPQTY ?? 0)}`
//           : "",
//         ...tags,
//       ].filter(Boolean);
//     } else if (tags[0] === "Future" || tags[0] === "Option") {
//       return [getFinalQty(row), ...tags].filter(Boolean);
//     }
//   }

//   if (flag === "equity" && open === true) {
//     return [
//       row?.OpDate ? String(row.OpDate) : "",
//       row?.BuyQTY || row?.OPQTY
//         ? `Open Qty: ${(row.BuyQTY ?? 0) + (row.OPQTY ?? 0)}`
//         : "",
//       ...tags,
//     ].filter(Boolean);
//   }
//   if (
//     (flag === "fo" || flag === "commodity" || flag === "currency") &&
//     open == true
//   ) {
//     return [getFinalQty(row), ...tags].filter(Boolean);
//   }

//   return tags;
// };

import { getFinalQty } from "utils/helperFunctions";
import {
  fetchReportData,
  segments,
} from "components/backoffice/tax-report/utils.tax-report";
import {
  AgeingEntries,
  PAndLApiResponse,
  PAndLReportData,
  SegmentData,
} from "types/backoffice";

type FetchAllSegmentsPnLDataParams = {
  party: string;
  fromDate: string;
  toDate: string;
  authToken?: string;
  secureToken?: string;
  platform?: string;
  source?: string;
  segmentKeys?: string[];
};

export const fetchAllSegmentsPnLData = async ({
  party,
  fromDate,
  toDate,
  authToken,
  secureToken,
  platform,
  source,
  segmentKeys,
}: FetchAllSegmentsPnLDataParams) => {
  const data: Record<string, SegmentData | PAndLApiResponse> = {};
  const error = {
    equity: false,
    currency: false,
    fo: false,
    mcx_commodity: false,
  };

  const segmentsToFetch =
    segmentKeys && segmentKeys.length > 0 ? segmentKeys : segments;

  const promises = segmentsToFetch.map(async (segment) => {
    try {
      const res = await fetchReportData(
        segment,
        party,
        fromDate,
        toDate,
        authToken,
        secureToken,
        platform,
        source,
        "pnl",
      );

      if (res?.data) {
        if (segment === "equity") {
          data[segment] = {
            ...res,
            data: {
              ...res.data,
              AgeingEntries:
                res.data?.AgeingEntries?.map((item: AgeingEntries) => ({
                  ...item,
                  realized_pnl: item?.Realise ?? 0,
                  unrealized_pnl: item?.Unrealise ?? 0,
                  symbol: item?.Name ?? "",
                  contractname: item?.Name ?? "",
                  tags: item?.Specilative !== 0 ? ["Intraday"] : ["Delivery"],
                })) || [],
            },
          };
        } else {
          data[segment] = {
            ...res,
            data:
              res.data?.map((item: PAndLReportData) => ({
                ...item,
                tags: item?.inst_type === "FUTSTK" ? ["Future"] : ["Option"],
              })) || [],
          };
        }
      } else {
        data[segment] = { ...res, data: [] };
      }
    } catch (err) {
      console.error(`Error fetching ${segment}`, err);
      error[segment as keyof typeof error] = true;
    }
  });

  await Promise.allSettled(promises);

  return { data, error };
};

export const getDisplayTags = (row: any, flag?: string, open?: boolean) => {
  const tags = row?.tags || [];

  const isEquityTag = ["Intraday", "Delivery"].includes(tags[0]);
  const isFoTag = ["Future", "Option"].includes(tags[0]);

  const openQty = row?.Holding ?? 0;

  const openQtyLabel = openQty > 0 ? `Open Qty: ${openQty}` : "";

  // const date = row?.OpDate ? String(row.OpDate) : "";
  const date = "";

  if (!open) {
    if ((flag === "All" || flag === "equity") && isEquityTag) {
      return ["Equity", ...tags];
    }
    return tags;
  }

  if ((flag === "All" || flag === "equity") && isEquityTag) {
    return [date, openQtyLabel, ...tags].filter(Boolean);
  }

  if (["fo", "commodity", "currency", "All"].includes(flag || "") && isFoTag) {
    return [getFinalQty(row), ...tags].filter(Boolean);
  }

  return tags;
};
