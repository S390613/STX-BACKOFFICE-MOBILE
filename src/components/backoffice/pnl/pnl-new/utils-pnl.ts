import { getFinalQty } from "utils/helperFunctions";

export const getDisplayTags = (row: any, flag: string | undefined) => {
  const tags = row?.tags || [];

  if (flag === "All") {
    if (tags[0] === "Intraday" || tags[0] === "Delivery") {
      return ["Equity", ...tags];
    }
    return tags;
  }

  if (flag === "equity") {
    return [
      row?.OpDate ? String(row.OpDate) : "",
      row?.BuyQTY || row?.OPQTY
        ? `Open Qty: ${(row.BuyQTY ?? 0) + (row.OPQTY ?? 0)}`
        : "",
      ...tags,
    ].filter(Boolean);
  }
  return [getFinalQty(row), ...tags].filter(Boolean);
};
