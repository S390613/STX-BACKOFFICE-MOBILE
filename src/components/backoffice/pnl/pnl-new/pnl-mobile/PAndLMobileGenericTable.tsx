import React from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Stack,
  Box,
  styled,
  CircularProgress,
  useTheme,
} from "@mui/material";
import { getDisplayTags } from "../utils-pnl";
import { PnLMobileRowType } from "types/backoffice";
import Image from "next/image";

const StyledTableRow = styled(TableRow)(() => ({
  "& td, & th": {
    borderBottom: "none",
  },
}));

type PAndMobileGenericTableProps = {
  rows: PnLMobileRowType[];
  onRowClick?: (row: PnLMobileRowType) => void;
  handleSort?: (column: "script" | "realised" | "unrealised" | "total") => void;
  renderSortIcon?: (
    column: "script" | "realised" | "unrealised" | "total",
  ) => React.ReactNode;
  flag?: string;
  hasError?: boolean;
  loading: boolean;
  searchValue: string;
  open: boolean;
  showBorderByContractName?: string;
};

export const PAndMobileGenericTable = ({
  rows,
  onRowClick,
  handleSort,
  renderSortIcon,
  flag,
  hasError,
  loading,
  searchValue,
  open,
  showBorderByContractName,
}: PAndMobileGenericTableProps) => {
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";

  const getColor = (value: number | undefined) => {
    if (value === undefined) return "inherit";
    if (value > 0) return "#0CA750";
    if (value < 0) return "#FF5630";
    return "inherit";
  };

  return (
    <TableContainer
      component={Paper}
      sx={{
        maxHeight: "calc(100vh - 10px)",
        width: "100%",
        overflowY: "auto",
      }}
    >
      <Table stickyHeader size="small" aria-label="P&L table">
        <TableHead>
          <TableRow>
            {["script", "realised", "unrealised", "total"].map((col) => (
              <TableCell
                key={col}
                scope="col"
                onClick={() =>
                  handleSort?.(
                    col as "script" | "realised" | "unrealised" | "total",
                  )
                }
                sx={{
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  background: dark ? "#191927" : "#E8E8E8",
                  border: dark ? "1px solid #E8E8E8" : "inherit",
                }}
                align={col === "script" ? "left" : "right"}
              >
                <Stack
                  direction="row"
                  spacing={0.3}
                  alignItems="center"
                  justifyContent={col === "script" ? "flex-start" : "flex-end"}
                >
                  <Typography
                    sx={{
                      color: dark ? "#fff" : "#191919",
                      fontWeight: 400,
                      fontSize: "12px",
                    }}
                  >
                    {col === "script"
                      ? "Scrip"
                      : col === "realised"
                        ? "Realised"
                        : col === "unrealised"
                          ? "Un-Realised"
                          : "Total P&L"}
                  </Typography>
                  {renderSortIcon?.(
                    col as "script" | "realised" | "unrealised" | "total",
                  )}
                </Stack>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell
                colSpan={4}
                sx={{ pt: 10, pb: 10, textAlign: "center" }}
              >
                <CircularProgress />
              </TableCell>
            </TableRow>
          ) : hasError ? (
            <TableRow>
              <TableCell colSpan={4} sx={{ pt: 5, pb: 5, textAlign: "center" }}>
                <Typography variant="body1"> Something went wrong</Typography>
              </TableCell>
            </TableRow>
          ) : rows?.length > 0 ? (
            rows?.map((row, index) => (
              <React.Fragment key={row.id || index}>
                <StyledTableRow
                  key={row.id || index}
                  hover
                  sx={{
                    cursor: onRowClick ? "pointer" : "default",
                    backgroundColor:
                      row?.contractname === showBorderByContractName
                        ? "#0CA7501A !important"
                        : dark
                          ? index % 2 === 0
                            ? "#353553"
                            : "#191927"
                          : index % 2 === 0
                            ? "#fff"
                            : "#EFEFEF",
                  }}
                  onClick={() => onRowClick?.(row)}
                >
                  {/* Symbol & tags */}
                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 12,
                        color: dark ? "#fff" : "#191919",
                        fontWeight: 400,
                        maxWidth: "15rem",
                        minWidth: "6rem",
                      }}
                    >
                      {open ? row?.contractname : row?.symbol}
                    </Typography>
                  </TableCell>

                  {/* Realised PnL */}
                  <TableCell
                    align="right"
                    sx={{
                      color: getColor(row.realized_pnl),
                      fontSize: 12,
                      fontWeight: 400,
                    }}
                  >
                    {row.realized_pnl?.toFixed(2) ?? 0}
                  </TableCell>

                  {/* Unrealised PnL */}
                  <TableCell
                    align="right"
                    sx={{
                      color: getColor(row.unrealized_pnl),
                      fontSize: 12,
                      fontWeight: 400,
                    }}
                  >
                    {row.unrealized_pnl?.toFixed(2) ?? 0}
                  </TableCell>

                  {/* Total PnL */}
                  <TableCell
                    align="right"
                    sx={{
                      color: getColor(
                        (row.realized_pnl || 0) + (row.unrealized_pnl || 0),
                      ),
                      fontSize: 12,
                      fontWeight: 400,
                    }}
                  >
                    {(
                      (row.realized_pnl || 0) + (row.unrealized_pnl || 0)
                    ).toFixed(2)}
                  </TableCell>
                </StyledTableRow>
                <TableRow
                  sx={{
                    backgroundColor:
                      row?.contractname === showBorderByContractName
                        ? "#0CA7501A !important"
                        : dark
                          ? index % 2 === 0
                            ? "#353553"
                            : "#191927"
                          : index % 2 !== 0
                            ? "#EFEFEF"
                            : "#fff",
                  }}
                  onClick={() => onRowClick?.(row)}
                >
                  <TableCell colSpan={4} sx={{ pt: 0, pb: 1 }}>
                    <Stack direction="row" spacing={0.5}>
                      {getDisplayTags(row, flag, open).map(
                        (tag: string | number, i: number) => (
                          <Box
                            key={`${tag}-${i}`}
                            sx={{
                              backgroundColor: dark
                                ? index % 2 === 0
                                  ? "#191927"
                                  : "#353553"
                                : index % 2 !== 0
                                  ? "#fff"
                                  : "#EFEFEF",
                              px: 0.8,
                              py: 0.2,
                              borderRadius: 1,
                              fontSize: 10,
                              fontWeight: 500,
                              color: dark ? "#fff" : "#1A1A1A",
                              userSelect: "none",
                              textWrap: "nowrap",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "start",
                            }}
                          >
                            {flag !== "equity" &&
                              // flag !== "All" &&
                              !String(tag)?.includes("Open Qty") &&
                              i == 0 &&
                              open === true && (
                                <Image
                                  src="/pnl-report/pnl-qty-icon.svg"
                                  alt="Icon"
                                  width={10}
                                  height={10}
                                  style={{ marginRight: "4px" }}
                                />
                              )}

                            {tag}
                          </Box>
                        ),
                      )}
                    </Stack>
                  </TableCell>
                </TableRow>
              </React.Fragment>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={4} sx={{ pt: 5, pb: 5, textAlign: "center" }}>
                <Typography variant="body1">
                  {" "}
                  {searchValue
                    ? "No results found"
                    : "No data available for the selected date range"}{" "}
                </Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
