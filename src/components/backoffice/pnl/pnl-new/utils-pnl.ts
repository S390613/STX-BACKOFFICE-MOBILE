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
