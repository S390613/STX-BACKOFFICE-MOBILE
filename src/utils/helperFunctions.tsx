import { Box, useTheme } from "@mui/material";

export function getFinancialYears(data: any) {
  if (!data) return [];
  return data?.map(({ sdtcur, ldtcur }: any) => {
    const startYear = new Date(sdtcur).getFullYear();
    const endYear = new Date(ldtcur).getFullYear();
    return `${startYear}-${endYear}`;
  });
}

export const getQuarterStartDate = (finYear: string, quarter: string) => {
  const [startYearStr, endYearStr] = finYear.split("-");
  const startYear = parseInt(startYearStr);
  const endYear = parseInt(endYearStr);

  switch (quarter) {
    case "Q1":
      return `${startYear}-04-01`;
    case "Q2":
      return `${startYear}-07-01`;
    case "Q3":
      return `${startYear}-10-01`;
    case "Q4":
      return `${endYear}-01-01`; // Jan of next calendar year
    default:
      return "";
  }
};

export const getQuarterEndDate = (finYear: string, quarter: string) => {
  const [startYearStr, endYearStr] = finYear.split("-");
  const startYear = parseInt(startYearStr);
  const endYear = parseInt(endYearStr);

  let quarterEndDate: Date | null = null;

  switch (quarter) {
    case "Q1":
      quarterEndDate = new Date(startYear, 5, 30); // 30 Jun
      break;
    case "Q2":
      quarterEndDate = new Date(startYear, 8, 30); // 30 Sep
      break;
    case "Q3":
      quarterEndDate = new Date(startYear, 11, 31); // 31 Dec
      break;
    case "Q4":
      quarterEndDate = new Date(endYear, 2, 31); // 31 Mar
      break;
    default:
      return "";
  }

  const today = new Date();

  const finalDate = quarterEndDate > today ? today : quarterEndDate;

  // format YYYY-MM-DD
  return finalDate.toISOString().split("T")[0];
};

export const getQuarterStartDateLabel = (
  quarter: string,
  finYear: string,
  theme: any,
) => {
  if (!finYear) return quarter;
  const [startYearStr, endYearStr] = finYear.split("-");
  const startYear = parseInt(startYearStr);
  const endYear = parseInt(endYearStr);
  //   const theme = useTheme();

  let label = "";
  let date = "";

  switch (quarter) {
    case "Q1":
      label = "Q1";
      date = `01/04/${startYear}`;
      break;
    case "Q2":
      label = "Q2";
      date = `01/07/${startYear}`;
      break;
    case "Q3":
      label = "Q3";
      date = `01/10/${startYear}`;
      break;
    case "Q4":
      label = "Q4";
      date = `01/01/${endYear}`;
      break;
    default:
      return quarter;
  }

  return (
    <Box
      component="span"
      sx={{ display: "flex", gap: 1, alignItems: "center" }}
    >
      <span>{label} —</span>
      <span
        style={{
          color: theme?.palette?.mode === "dark" ? "#fff" : "gray",
          fontWeight: 500,
          fontSize: "12px",
        }}
      >
        {date}
      </span>
    </Box>
  );
};

export const getQuarterEndDateLabel = (
  quarter: string,
  finYear: string,
  theme: any,
) => {
  if (!finYear) return quarter;

  const [startYearStr, endYearStr] = finYear.split("-");
  const startYear = parseInt(startYearStr);
  const endYear = parseInt(endYearStr);

  let label = "";
  let quarterEndDate: Date | null = null;

  switch (quarter) {
    case "Q1":
      label = "Q1";
      quarterEndDate = new Date(startYear, 5, 30); // 30 Jun
      break;
    case "Q2":
      label = "Q2";
      quarterEndDate = new Date(startYear, 8, 30); // 30 Sep
      break;
    case "Q3":
      label = "Q3";
      quarterEndDate = new Date(startYear, 11, 31); // 31 Dec
      break;
    case "Q4":
      label = "Q4";
      quarterEndDate = new Date(endYear, 2, 31); // 31 Mar
      break;
    default:
      return quarter;
  }

  const today = new Date();

  const displayDate = quarterEndDate > today ? today : quarterEndDate;

  const formattedDate = displayDate.toLocaleDateString("en-GB"); // dd/mm/yyyy

  return (
    <Box
      component="span"
      sx={{ display: "flex", gap: 1, alignItems: "center" }}
    >
      <span>{label} —</span>
      <span
        style={{
          color: theme?.palette?.mode === "dark" ? "#fff" : "gray",
          fontWeight: 500,
          fontSize: "12px",
        }}
      >
        {formattedDate}
      </span>
    </Box>
  );
};

export const getPurchaseAmt = (
  purchase_amt: number,
  bf_amt: number,
  ex_amt: number,
) => {
  const valid_bf_amt = bf_amt >= 0 ? bf_amt : 0;
  // const valid_exc_ass_amt = ex_amt >= 0 ? ex_amt : 0;

  const sum = purchase_amt + valid_bf_amt + ex_amt;
  return sum;
};

// export const getPurchaseRate = (
//   purchase_rate: number,
//   bf_rate: number,
//   exc_ass_rate: number
// ) => {
//   const valid_bf_amt = bf_rate >= 0 ? bf_rate : 0;
//   const valid_exc_ass_amt = exc_ass_rate >= 0 ? exc_ass_rate : 0;

//   const sum = purchase_rate + valid_bf_amt + valid_exc_ass_amt;
//   return sum;
// };

export const getSellAmt = (
  sell_amt: number,
  bf_amt: number,
  ass_amt: number,
) => {
  const valid_bf_amt = bf_amt <= 0 ? Math.abs(bf_amt) : 0;
  // const valid_exc_ass_amt = ass_amt >= 0 ? Math.abs(ass_amt) : 0;

  const sum = sell_amt + valid_bf_amt + ass_amt;
  return sum;
};

export const getPurchaseQuantity = (
  purchase_qty: number,
  bf_qty: number,
  ex_qty: number,
) => {
  const valid_bf_qty = bf_qty >= 0 ? bf_qty : 0;
  // const valid_exc_ass_qty = ex_qty >= 0 ? ex_qty : 0;

  const sum = purchase_qty + valid_bf_qty + ex_qty;
  return sum;
};

export const getSellQuantity = (
  sell_qty: number,
  bf_qty: number,
  ass_qty: number,
) => {
  const valid_bf_qty = bf_qty <= 0 ? Math.abs(bf_qty) : 0;
  // const valid_exc_ass_qty = exc_ass_qty <= 0 ? Math.abs(exc_ass_qty) : 0;

  const sum = sell_qty + valid_bf_qty + ass_qty;
  return sum;
};

export const getEquityQty = (row: any): number => {
  const buyQty = Number(row?.BuyQTY || 0) + Number(row?.OPQTY || 0);
  const sellQty = Number(row?.SellQTY || 0);

  let finalQty;

  if (buyQty > 0 && sellQty > 0) {
    finalQty = Math.min(buyQty, sellQty);
  } else {
    finalQty = buyQty || sellQty;
  }

  return finalQty;
};

export const getFinalQty = (row: any) => {
  const purchase = getPurchaseQuantity(
    row.purchase_qty,
    row.bf_qty,
    row.ex_qty,
  );
  const sell = getSellQuantity(row.sell_qty, row.bf_qty, row.ass_qty);
  let finalQty;

  if (purchase > 0 && sell > 0) {
    finalQty = Math.min(purchase, sell);
  } else {
    finalQty = purchase || sell;
  }

  return Math.max(1, finalQty);
};

export const getFinalQtyDownload = (row: any) => {
  const purchase = getPurchaseQuantity(
    row.purchase_qty,
    row.bf_qty,
    row.ex_qty,
  );
  const sell = getSellQuantity(row.sell_qty, row.bf_qty, row.ass_qty);
  const finalQty = Math.min(purchase, sell);
  return finalQty;
};

export const buyValue = (
  purchase_amt: number,
  purchase_qty: number,
  quantity: number,
) => {
  if (purchase_amt == 0) return 0;
  if (purchase_qty == 0) return 0;
  return (purchase_amt / purchase_qty) * quantity;
};

export const sellValue = (
  sell_amt: number,
  sell_qty: number,
  quantity: number,
) => {
  if (sell_amt == 0) return 0;
  if (sell_qty == 0) return 0;
  return (sell_amt / sell_qty) * quantity;
};

export const calcRealizedPercent = (row: any) => {
  const purchaseAmt = getPurchaseAmt(
    row?.purchase_amt,
    row?.bf_amt,
    row?.ex_amt || 0,
  );

  if (!purchaseAmt || purchaseAmt === 0) return 0;
  if (row?.realized_pnl === 0) return 0;

  return (row?.realized_pnl / purchaseAmt) * 100;
};

export const calcEquityUnrealizedPercent = (row: any) => {
  if (!row?.Unrealise || !row?.HoldVal) return 0;
  return (row.Unrealise / row.HoldVal) * 100;
};

export const calcUnrealizedPercent = (row: any) => {
  const purchaseAmt = getPurchaseAmt(
    row?.purchase_amt,
    row?.bf_amt,
    row?.ex_amt || 0,
  );
  const sellAmt = getSellAmt(row?.sell_amt, row?.bf_amt, row?.ass_amt || 0);

  let finalAmt;

  if (!purchaseAmt || purchaseAmt === 0) {
    finalAmt = sellAmt;
  } else {
    finalAmt = purchaseAmt;
  }

  if (row?.unrealized_pnl === 0) return 0;

  return (row?.unrealized_pnl / finalAmt) * 100;
};

export const calcPnlEquityRealizedPercent = (realized: any, BuyValue: any) => {
  if (!realized || realized === 0) return 0;

  if (BuyValue === 0) return 0;

  return (realized / BuyValue) * 100;
};

export const calcPnlEquityUnrealizedPercent = (
  Unrealise: any,
  BuyValue: any,
) => {
  if (!Unrealise || Unrealise === 0) return 0;

  if (BuyValue === 0) return 0;

  return (Unrealise / BuyValue) * 100;
};
