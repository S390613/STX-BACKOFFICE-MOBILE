import React, { useEffect } from "react";
import {
  Box,
  Stack,
  SwipeableDrawer,
  Typography,
  useTheme,
} from "@mui/material";
import { PAndMobileGenericTable } from "./PAndLMobileGenericTable";
import { PnLMobileRowType } from "types/backoffice";
import { getEquityQty, getFinalQty } from "utils/helperFunctions";
import { BuyAndSellButton } from "./BuyAndSellButton";
import toast from "react-hot-toast";

interface PAndLMobileGenericDrawerProps {
  open: boolean;
  drawerData: PnLMobileRowType[];
  onClose: () => void;
  handleSort: (column: "script" | "realised" | "unrealised" | "total") => void;
  renderSortIcon: (
    column: "script" | "realised" | "unrealised" | "total",
  ) => React.ReactNode;
  hasError: boolean;
  loading: boolean;
  selectedSegment: string;
}

export const PAndLMobileGenericDrawer: React.FC<
  PAndLMobileGenericDrawerProps
> = ({
  open,
  onClose,
  drawerData,
  handleSort,
  renderSortIcon,
  hasError,
  loading,
  selectedSegment,
}) => {
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";
  const textColor = dark ? "#fff" : "#6B6F8C";

  const [buySellData, setBuySellData] = React.useState<any>(null);
  const getColor = (value: number) => {
    if (value > 0) return "#0CA750";
    if (value < 0) return "#FF5630";
    return dark ? "#fff" : "#000";
  };

  const getBuySellParams = () => {
    if (
      drawerData?.[0]?.tags?.some((tag) => ["Future", "Option"].includes(tag))
    ) {
      setBuySellData({ segmentflag: true });
    } else {
      setBuySellData({ Isin: drawerData?.[0]?.Isin, segmentflag: false });
    }
  };

  const handleRowClick = (row: PnLMobileRowType) => {
    // if (!row)
    return;
    // if (row?.tags?.some((tag) => ["Delivery", "Intraday"].includes(tag)))
    //   return;
    // const expiry = row?.expiry_date;

    // const isGreaterThanToday = expiry
    //   ? new Date(expiry).getTime() > Date.now()
    //   : false;

    // setBuySellData({
    //   ...row,
    //   segmentflag: isGreaterThanToday === true ? false : true,
    // });
    // if (!isGreaterThanToday) {
    //   toast.error("Expiry date is less than today");
    // }
  };

  const mergedData = drawerData?.reduce(
    (acc: any, item, index) => {
      const segmentFlag = item?.tags?.some(
        (tag) => tag === "Future" || tag === "Option",
      );
      if (index === 0) {
        acc.symbol = item.symbol;
        acc.MKTRate = segmentFlag ? item?.cl_rate : item.MKTRate;
        acc.DayChangePercentage = segmentFlag
          ? item.day_change_percentage
          : item?.DayChangePercentage;
        acc.segmentFlag = segmentFlag;
      }

      acc.qty += segmentFlag ? getFinalQty(item) : getEquityQty(item);
      acc.realized_pnl += Number(item?.realized_pnl || 0);
      acc.unrealized_pnl += Number(item?.unrealized_pnl || 0);
      acc.turnover += segmentFlag
        ? Number(item?.purchase_amt + item?.sell_amt)
        : Number(
            (item?.BuyValue !== 0 ? item?.BuyValue : item?.OPValue) +
              item?.SellVal,
          );
      acc.total_charges += segmentFlag
        ? Number(item?.charges + item?.stt)
        : Number(item?.Charges || 0);
      return acc;
    },
    {
      symbol: "",
      MKTRate: 0,
      DayChangePercentage: 0,
      qty: 0,
      realized_pnl: 0,
      unrealized_pnl: 0,
      turnover: 0,
      total_charges: 0,
      segmentFlag: false,
    },
  );

  useEffect(() => {
    if (open) {
      getBuySellParams();
    }
  }, [open]);

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onOpen={(event) => {
        console.log("Drawer opened", event);
      }}
      onClose={onClose}
      PaperProps={{
        sx: {
          maxHeight: "90vh",
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
          px: 1.5,
          pt: 1,
          pb: 1,
        },
      }}
    >
      {mergedData && (
        <>
          {/* Header */}
          <Box
            sx={{
              width: 70,
              height: 3,
              bgcolor: dark ? "#fff" : "#D9D9D9",
              borderRadius: 2,
              mx: "auto",
              mb: 1.5,
            }}
          ></Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "top",
              mb: 0.5,
            }}
          >
            <Typography
              fontWeight={500}
              variant="h6"
              sx={{ fontSize: "16px", color: dark ? "#fff" : "#191919" }}
            >
              {mergedData?.symbol}
            </Typography>
            <Typography
              fontWeight={400}
              sx={{
                color:
                  mergedData?.DayChangePercentage > 0
                    ? "#0CA750"
                    : mergedData?.DayChangePercentage < 0
                      ? "#FF5630"
                      : textColor,
                whiteSpace: "nowrap",
                display: mergedData?.segmentFlag === true ? "none" : "block",
              }}
            >
              <span style={{ color: textColor }}>NSE:</span> ₹
              {mergedData?.MKTRate?.toFixed(2)}{" "}
              {mergedData?.DayChangePercentage > 0
                ? "▲"
                : mergedData?.DayChangePercentage < 0
                  ? "▼"
                  : ""}
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 1.5,
              flexWrap: "wrap",
            }}
          >
            <Typography
              fontSize={12}
              sx={{
                color: dark ? "#fff" : "#424242",
                background: dark ? "#191927" : "#EFEFEF",
                border: dark ? "1px solid #EFEFEF" : "none",
                borderRadius: "4px",
                padding: "2px 4px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              Qty: {mergedData?.qty}
            </Typography>
            <Typography
              fontSize={14}
              sx={{
                color: dark ? "#fff" : "#A7ACC1",
                borderRadius: "4px",
                padding: "2px 4px",
                display: mergedData?.segmentFlag === true ? "none" : "block",
              }}
            >
              ({mergedData?.DayChangePercentage ?? 0} %)
            </Typography>
          </Box>

          <Box
            sx={{
              p: 1,
              mb: 1.5,
              border: "1px solid #EDF1FE",
              borderRadius: "6px",
              backgroundColor: dark ? "#191927" : "#fff",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography fontSize={14} sx={{ color: textColor }}>
              Total P&L:
            </Typography>
            <Typography
              fontSize={14}
              sx={{
                color: getColor(
                  mergedData?.realized_pnl + mergedData?.unrealized_pnl,
                ),
              }}
            >
              ₹
              {(
                mergedData?.realized_pnl + mergedData?.unrealized_pnl
              )?.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Typography>
          </Box>

          <Box
            sx={{
              p: 1,
              mb: 1.5,
              border: "1px solid #EDF1FE",
              borderRadius: "6px",
              backgroundColor: dark ? "#191927" : "#fff",
            }}
          >
            <Stack direction="row" justifyContent="space-between" fontSize={14}>
              {/* Realised */}
              <Stack
                direction="row"
                spacing={0.5}
                alignItems="center"
                sx={{
                  "@media (max-width:370px)": {
                    flexDirection: "column",
                    alignItems: "flex-start",
                  },
                }}
              >
                <Box sx={{ color: textColor }}>Realised P&amp;L:</Box>

                <Box
                  component="span"
                  sx={{
                    color: getColor(mergedData?.realized_pnl),
                  }}
                >
                  ₹
                  {mergedData?.realized_pnl?.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </Box>
              </Stack>

              {/* Unrealised */}
              <Stack
                direction="row"
                spacing={0.5}
                alignItems="right"
                sx={{
                  "@media (max-width:370px)": {
                    flexDirection: "column",
                    alignItems: "flex-end",
                  },
                }}
              >
                <Box sx={{ color: textColor }}>Un-Realised P&amp;L:</Box>

                <Box
                  component="span"
                  sx={{
                    color: getColor(mergedData?.unrealized_pnl),
                  }}
                >
                  ₹
                  {mergedData?.unrealized_pnl?.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </Box>
              </Stack>
            </Stack>
            {/* second row */}
            <Stack
              direction="row"
              justifyContent="space-between"
              fontSize={14}
              mt={1}
            >
              {/* Turnover */}
              <Stack
                direction="row"
                spacing={0.5}
                alignItems="center"
                sx={{
                  "@media (max-width:370px)": {
                    flexDirection: "column",
                    alignItems: "flex-start",
                  },
                }}
              >
                <Box sx={{ color: textColor }}>Turnover:</Box>

                <Box
                  component="span"
                  sx={{
                    color: getColor(mergedData?.turnover),
                  }}
                >
                  ₹
                  {mergedData?.turnover?.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </Box>
              </Stack>

              {/* Charges */}
              <Stack
                direction="row"
                spacing={0.5}
                alignItems="center"
                sx={{
                  "@media (max-width:370px)": {
                    flexDirection: "column",
                    alignItems: "flex-end",
                  },
                }}
              >
                <Box sx={{ color: textColor }}>Total Charges:</Box>

                <Box
                  component="span"
                  sx={{
                    color: dark ? "#fff" : "#000",
                  }}
                >
                  ₹
                  {mergedData?.total_charges?.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </Box>
              </Stack>
            </Stack>
          </Box>

          {/* Detailed table */}
          <PAndMobileGenericTable
            rows={drawerData}
            onRowClick={handleRowClick}
            handleSort={handleSort}
            renderSortIcon={renderSortIcon}
            flag={selectedSegment}
            hasError={hasError}
            loading={loading}
            searchValue=""
            open={open}
            showBorderByContractName={buySellData?.contractname}
          />
          {/* <BuyAndSellButton getBuySellParams={buySellData} /> */}
        </>
      )}
    </SwipeableDrawer>
  );
};
