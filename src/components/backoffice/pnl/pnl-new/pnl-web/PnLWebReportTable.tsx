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
import { PAndLApiResponse, SegmentData } from "types/backoffice";
import {
  buyValue,
  calcEquityUnrealizedPercent,
  calcUnrealizedPercent,
  getFinalQty,
  getPurchaseAmt,
  getPurchaseQuantity,
  getSellAmt,
  getSellQuantity,
  sellValue,
} from "utils/helperFunctions";

const defaultColumns = [
  { id: "contractname", label: "Symbol" },
  { id: "quantity", label: "Qty." },
  { id: "buy_avg", label: "Buy average" },
  { id: "buy_value", label: "Buy Value" },
  { id: "sell_avg", label: "Sell average" },
  { id: "sell_value", label: "Sell value" },
  { id: "realized_pnl", label: "Realised P&L" },
  { id: "unrealized_pnl", label: "Unrealised P&L" },
];

const equityColumns = [
  { id: "Name", label: "Name" },
  { id: "BuyQTY", label: "Qty." },
  { id: "BuyAVGRate", label: "Buy average" },
  { id: "BuyValue", label: "Buy Value" },
  { id: "SellAVGRate", label: "Sell average" },
  { id: "SellVal", label: "Sell value" },
  { id: "Realise", label: "Realised P&L" },
  { id: "Unrealise", label: "Unrealised P&L" },
];

interface PnLWebReportTableProps {
  data: SegmentData["data"] | PAndLApiResponse["data"] | null;
  segment: string;
}

export default function PnLWebReportTable({
  data,
  segment,
}: PnLWebReportTableProps) {
  const theme = useTheme();
  const pnlData = (data as PAndLApiResponse["data"]) || [];
  const pnlEquity = (data as SegmentData["data"])?.AgeingEntries || [];

  const columns = segment === "Equity" ? equityColumns : defaultColumns;

  const segmentWiseData =
    segment === "Equity" ? pnlEquity ?? [] : pnlData ?? [];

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
          {segmentWiseData?.map((row: any, rowIndex: number) => {
            const qty = getFinalQty(row);

            const buy_value = buyValue(
              getPurchaseAmt(row.purchase_amt, row.bf_amt, row.ex_amt),
              getPurchaseQuantity(row.purchase_qty, row.bf_qty, row.ex_qty),
              qty
            );

            const sell_value = sellValue(
              getSellAmt(row.sell_amt, row.bf_amt, row.ass_amt),
              getSellQuantity(row.sell_qty, row.bf_qty, row.ass_qty),
              qty
            );

            return (
              <TableRow key={rowIndex} hover>
                {columns.map((column) => {
                  let rawValue = row[column.id];

                  if (column.id === "Name" || column.id === "contractname") {
                    const fullName = String(rawValue ?? "");
                    rawValue =
                      fullName.length > 25
                        ? fullName.substring(0, 25) + "..."
                        : fullName;

                    return (
                      <TableCell
                        key={column.id}
                        align="left"
                        sx={{
                          fontSize: "14px",
                          fontWeight: "400 !important",
                          border: "1px solid #CCCCCC99",
                          color:
                            theme.palette.mode === "dark"
                              ? "#bcbcbcff"
                              : "#4D5168",
                          cursor: "pointer",
                          whiteSpace: "nowrap",
                          maxWidth: "170px",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                        title={fullName}
                      >
                        <Typography component="span">{rawValue}</Typography>
                      </TableCell>
                    );
                  }

                  if (column.id === "quantity") {
                    rawValue = qty;
                  }
                  if (column.id === "BuyQTY") {
                    rawValue = row?.BuyQTY + row?.OPQTY || 0;
                  }
                  if (column.id === "BuyValue") {
                    rawValue = (row?.BuyValue + row?.OPValue)?.toFixed(2);
                  }
                  if (column.id === "BuyAVGRate") {
                    // rawValue = (row?.BuyAVGRate + row?.OPAVGRate)?.toFixed(2);
                    rawValue =
                      (row?.BuyValue + row?.OPValue) /
                      (row?.BuyQTY + row?.OPQTY || 1);
                  }
                  if (column.id === "buy_avg") {
                    rawValue = qty === 0 ? 0 : buy_value / qty;
                  }
                  if (column.id === "buy_value") {
                    rawValue = buy_value;
                  }

                  if (column.id === "sell_avg") {
                    rawValue = qty === 0 ? 0 : sell_value / qty;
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
                  if (isUnrealizedPnL) {
                    percent =
                      segment === "Equity"
                        ? calcEquityUnrealizedPercent(row).toFixed(2) + "%"
                        : calcUnrealizedPercent(row).toFixed(2) + "%";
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
                              ml: 1.5,
                              fontSize: "11px",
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
