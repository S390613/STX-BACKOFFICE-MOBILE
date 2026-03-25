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
      row?.OPQTY ? `Open Qty: ${row.OPQTY}` : "",
      ...tags,
    ].filter(Boolean);
  }

  return [row?.open_qty ? `${row.open_qty}` : "", ...tags].filter(Boolean);
};
