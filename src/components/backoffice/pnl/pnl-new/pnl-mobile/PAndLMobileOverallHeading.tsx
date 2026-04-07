import React from "react";
import { Box, Skeleton, Typography, useTheme } from "@mui/material";

interface PAndLMobileOverallHeadingProps {
  data: Record<string, any>;
  loading: boolean;
}

export const PAndLMobileOverallHeading = ({
  data,
  loading,
}: PAndLMobileOverallHeadingProps) => {
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";

  const getColor = (value: number) =>
    value > 0 ? "#0AA74F" : value < 0 ? "#F45B38" : dark ? "#fff" : "#000";

  const formatCurrency = (val: number) =>
    val.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const totals = React.useMemo(() => {
    let realised = 0;
    let unrealised = 0;
    let charges = 0;

    Object.entries(data || {}).forEach(([segment, segmentData]: any) => {
      const d =
        segment === "equity"
          ? (segmentData?.data ?? {})
          : (segmentData?.total_pnl ?? {});
      if (!d) return;

      const toNumber = (val: any) => Number(val ?? 0);

      if (segment === "equity") {
        realised += toNumber(d.Realise);
        unrealised += toNumber(d.Unrealise);
        charges += toNumber(d.Charges);
      } else {
        realised += toNumber(d.total_realized_pnl);
        unrealised += toNumber(d.total_unrealized_pnl);
        charges += toNumber((d.total_charges ?? 0) + (d.total_stt ?? 0));
      }
    });

    return {
      realisedPnl: realised,
      unrealisedPnl: unrealised,
      overallPnl: realised + unrealised - charges,
      totalCharges: charges,
    };
  }, [data]);

  const { overallPnl, realisedPnl, unrealisedPnl, totalCharges } = totals;

  return (
    <>
      {loading ? (
        <Skeleton
          variant="rounded"
          width="100%"
          height={110}
          sx={{ width: "100%", mt: 2 }}
        />
      ) : (
        <Box
          sx={{
            background: dark
              ? "linear-gradient(#191927, #191927)"
              : "linear-gradient(#F6F6F6, #EBEBEB)",
            borderRadius: 2,
            p: 1.5,
            display: "flex",
            justifyContent: "space-between",
            border: "1px solid #D5D5D5",
            mt: 2,
          }}
        >
          {/* LEFT SIDE */}
          <Box>
            <Typography sx={{ fontSize: 12, color: dark ? "#fff" : "#71797E" }}>
              Overall P&L
            </Typography>

            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 500,
                color: getColor(overallPnl),
                mb: 1,
              }}
            >
              ₹{formatCurrency(overallPnl)}
            </Typography>

            <Typography sx={{ fontSize: 12, color: dark ? "#fff" : "#71797E" }}>
              Realised P&L
            </Typography>

            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 500,
                color: getColor(realisedPnl),
              }}
            >
              ₹{formatCurrency(realisedPnl)}
            </Typography>
          </Box>

          {/* RIGHT SIDE */}
          <Box textAlign="right">
            <Typography sx={{ fontSize: 12, color: dark ? "#fff" : "#71797E" }}>
              Total Charges
            </Typography>

            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 500,
                color: dark ? "#fff" : "#191919",
                mb: 1,
              }}
            >
              ₹{formatCurrency(totalCharges)}
            </Typography>

            <Typography sx={{ fontSize: 12, color: dark ? "#fff" : "#71797E" }}>
              Un-Realised P&L
            </Typography>

            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 500,
                color: getColor(unrealisedPnl),
              }}
            >
              ₹{formatCurrency(unrealisedPnl)}
            </Typography>
          </Box>
        </Box>
      )}
    </>
  );
};
