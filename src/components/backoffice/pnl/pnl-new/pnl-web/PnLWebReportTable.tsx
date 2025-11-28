import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Box,
  Typography,
  useTheme,
} from "@mui/material";
import { PAndLApiResponse } from "types/backoffice";

const columns = [
  { id: "contractname", label: "Symbol" },
  { id: "quantity", label: "Qty." },
  { id: "buy_avg", label: "Buy average" },
  { id: "buy_value", label: "Buy Value" },
  { id: "sell_avg", label: "Sell average" },
  { id: "sell_value", label: "Sell value" },
  { id: "realized_pnl", label: "Realised P&L" },
  { id: "unrealized_pnl", label: "Unrealised P&L" },
];

export default function PnLWebReportTable({ data }: PAndLApiResponse) {
  const theme = useTheme();

  const getPurchaseQuantity = (
    purchase_qty: number,
    bf_qty: number,
    exc_ass_qty: number
  ) => {
    const valid_bf_qty = bf_qty >= 0 ? bf_qty : 0;
    const valid_exc_ass_qty = exc_ass_qty >= 0 ? exc_ass_qty : 0;

    const sum = purchase_qty + valid_bf_qty + valid_exc_ass_qty;
    return sum;
  };

  const getSellQuantity = (
    sell_qty: number,
    bf_qty: number,
    exc_ass_qty: number
  ) => {
    const valid_bf_qty = bf_qty <= 0 ? Math.abs(bf_qty) : 0;
    const valid_exc_ass_qty = exc_ass_qty <= 0 ? Math.abs(exc_ass_qty) : 0;

    const sum = sell_qty + valid_bf_qty + valid_exc_ass_qty;
    return sum;
  };

  const getFinalQty = (row: any) =>
    Math.min(
      getPurchaseQuantity(row.purchase_qty, row.bf_qty, row.exc_ass_qty),
      getSellQuantity(row.sell_qty, row.bf_qty, row.exc_ass_qty)
    );

  const buyValue = (
    purchase_amt: number,
    purchase_qty: number,
    quantity: number
  ) => {
    if (purchase_amt == 0) return 0;
    if (purchase_qty == 0) return 0;
    return (purchase_amt / purchase_qty) * quantity;
  };

  const sellValue = (sell_amt: number, sell_qty: number, quantity: number) => {
    if (sell_amt == 0) return 0;
    if (sell_qty == 0) return 0;
    return (sell_amt / sell_qty) * quantity;
  };

  return (
    <Box
      sx={{
        width: "100%",
        overflowX: "auto",
        mt: 3,
        borderRadius: "8px",
        maxHeight: "400px",
      }}
    >
      <Table stickyHeader>
        <TableHead
          sx={{
            backgroundColor:
              theme.palette.mode === "dark" ? "#191927" : "#F3F7FD",
          }}
        >
          <TableRow
            sx={{
              backgroundColor:
                theme.palette.mode === "dark" ? "#191927" : "#F3F7FD",
              "&:first-of-type th:first-of-type": {
                borderRadius: "8px 0px 0px 0px",
              },
              "&:first-of-type th:last-of-type": {
                borderRadius: "0px 8px 0px 0px",
              },
            }}
          >
            {columns?.map((column) => (
              <TableCell
                key={column.id}
                align="left"
                sx={{
                  fontWeight: "600 !important",
                  color:
                    theme.palette.mode === "dark"
                      ? "#fff !important"
                      : "#282A36 !important",
                  fontSize: "14px",
                  whiteSpace: "nowrap",
                  border: "1px solid #CCCCCC99",
                  backgroundColor:
                    theme.palette.mode === "dark" ? "#191927" : "#F3F7FD",
                }}
              >
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody
          sx={{
            "& tr:last-of-type td:first-of-type": {
              borderBottomLeftRadius: "8px",
            },
            "& tr:last-of-type td:last-of-type": {
              borderBottomRightRadius: "8px",
            },
          }}
        >
          {data?.map((row: any, rowIndex: number) => {
            const qty = getFinalQty(row);
            const buy_value = buyValue(row.purchase_amt, row.purchase_qty, qty);
            const sell_value = sellValue(row.sell_amt, row.sell_qty, qty);
            return (
              <TableRow key={rowIndex} hover>
                {columns.map((column) => {
                  let rawValue = row[column.id];

                  if (column.id === "quantity") {
                    rawValue = qty;
                  }
                  if (column.id === "buy_avg") {
                    rawValue = qty === 0 ? 0 : row.purchase_amt / qty;
                  }
                  if (column.id === "buy_value") {
                    rawValue = buy_value;
                  }

                  if (column.id === "sell_avg") {
                    rawValue = qty === 0 ? 0 : row.sell_amt / qty;
                  }

                  if (column.id === "sell_value") {
                    rawValue = sell_value;
                  }

                  const numericValue =
                    typeof rawValue === "number"
                      ? Number(rawValue.toFixed(2))
                      : rawValue;

                  const isUnrealizedPnL = column.label
                    .toLowerCase()
                    .includes("unrealised");
                  const isRealizedPnL = column.label
                    .toLowerCase()
                    .includes("realised");

                  const isPnLColumn = isUnrealizedPnL || isRealizedPnL;
                  const isNegative =
                    typeof rawValue === "number" && rawValue < 0;

                  let percent: string | null = null;
                  if (isUnrealizedPnL && row.purchase_amt !== 0) {
                    percent =
                      ((row.unrealized_pnl / row.purchase_amt) * 100).toFixed(
                        2
                      ) + "%";
                  }

                  return (
                    <TableCell
                      key={column?.id}
                      align="left"
                      sx={{
                        fontSize: "14px",
                        fontWeight: "400 !important",
                        color: isPnLColumn
                          ? isNegative
                            ? "#FE3311"
                            : "#0CA750"
                          : theme.palette.mode === "dark"
                          ? "#bcbcbcff"
                          : "#4D5168",
                        border: "1px solid #CCCCCC99",
                      }}
                    >
                      <Typography component="span">
                        {numericValue}
                        {percent ? (
                          <Typography
                            component="span"
                            sx={{
                              ml: 1,
                              fontSize: "12px",
                            }}
                          >
                            {percent}
                          </Typography>
                        ) : null}
                      </Typography>
                    </TableCell>
                  );
                })}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </Box>
  );
}
