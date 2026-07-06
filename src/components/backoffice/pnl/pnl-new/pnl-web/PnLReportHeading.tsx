import {
  Box,
  Divider,
  Grid,
  IconButton,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import { InfoOutlined } from "@mui/icons-material";
import { PAndLApiResponse, SegmentData } from "types/backoffice";
import React from "react";

interface PnLReportHeadingsProps {
  data?: SegmentData | PAndLApiResponse | null;
  segment: string;
}

export default function PnLReportHeading({
  data,
  segment,
}: PnLReportHeadingsProps) {
  const theme = useTheme();

  const pnlData = (data as PAndLApiResponse) || {};
  const pnlEquity = (data as SegmentData) || {};

  const finalCharges =
    (pnlData?.total_pnl?.total_charges ?? 0) +
    (pnlData?.total_pnl?.total_stt ?? 0);

  const equityCharges = {
    charges: pnlEquity?.data?.Charges ?? 0,
    stt: pnlEquity?.data?.STT ?? 0,
    total: (pnlEquity?.data?.Charges ?? 0) + (pnlEquity?.data?.STT ?? 0),
  };

  const formatAmount = (value: number) =>
    Number(value ?? 0).toLocaleString("en-IN");

  const brokerage = formatAmount(pnlData?.total_pnl?.total_brokerage ?? 0);

  const nonEquityCharges = [
    {
      label: "Exchange Transaction Charges",
      value: pnlData?.total_pnl?.total_exch_txn_tax ?? 0,
    },
    {
      label: "Securities Transaction Tax (STT)",
      value: pnlData?.total_pnl?.total_stt ?? 0,
    },
    {
      label: "SEBI Turnover Fees",
      value: pnlData?.total_pnl?.total_sebi_tax ?? 0,
    },
    {
      label: "Stamp Duty",
      value: pnlData?.total_pnl?.total_stamp_duty ?? 0,
    },
    {
      label: "GST",
      value: pnlData?.total_pnl?.total_service_tax ?? 0,
    },
    {
      label: "Other Charges",
      value: pnlData?.total_pnl?.total_other_charges ?? 0,
    },
  ];

  const chargesTooltipContent = (
    <Box>
      <Typography variant="h6" fontWeight={600} mb={1}>
        Charges Details
      </Typography>

      <Divider sx={{ mb: 1 }} />

      <Typography
        variant="body2"
        sx={{
          fontWeight: 600,
          bgcolor: "grey.100",
          borderRadius: 1,
          py: 0.5,
          textAlign: "center",
          mb: 1,
        }}
      >
        {segment == "Equity" ? "Charges" : `Stoxkart Charges`}
      </Typography>

      {segment !== "Equity" ? (
        <>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={1}
          >
            <Typography variant="caption">Brokerage</Typography>
            <Typography variant="caption">{brokerage}</Typography>
          </Box>

          <Divider sx={{ my: 1 }} />

          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              bgcolor: "grey.100",
              borderRadius: 1,
              py: 0.5,
              textAlign: "center",
              mb: 1,
            }}
          >
            Statutory Charges (Levied by Government & Exchanges)
          </Typography>

          {nonEquityCharges.map(({ label, value }, index) => (
            <React.Fragment key={label}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                py={1}
              >
                <Typography variant="caption">{label}</Typography>
                <Typography variant="caption">{formatAmount(value)}</Typography>
              </Box>

              {index !== nonEquityCharges.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </>
      ) : (
        <Box sx={{ minWidth: 250 }}>
          {[
            {
              label: "Charges",
              value: equityCharges.charges,
            },
            {
              label: "STT",
              value: equityCharges.stt,
            },
            {
              label: "Total",
              value: equityCharges.total,
            },
          ].map((item) => (
            <Box
              key={item.label}
              display="flex"
              justifyContent="space-between"
              py={0.5}
            >
              <Typography variant="caption">{item.label}</Typography>
              <Typography variant="caption">
                {formatAmount(item.value)}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );

  const pnlHeadings = [
    {
      label: "Realized P&L",
      value: pnlData?.total_pnl?.total_realized_pnl ?? 0,
    },
    {
      label: "Charges & Taxes",
      value: finalCharges,
    },
    {
      label: "Net Realized P&L",
      value: (pnlData?.total_pnl?.total_realized_pnl ?? 0) - finalCharges,
    },
    {
      label: "Unrealized P&L",
      value: pnlData?.total_pnl?.total_unrealized_pnl ?? 0,
    },
  ];

  const pnlEquityHeadings = [
    { label: "Realized P&L", value: pnlEquity?.data?.Realise ?? 0 },
    {
      label: "Charges & Taxes",
      value: (pnlEquity?.data?.Charges ?? 0) + (pnlEquity?.data?.STT ?? 0),
    },
    {
      label: "Net Realized P&L",
      value: pnlEquity?.data?.Realise ?? 0,
    },
    { label: "Unrealized P&L", value: pnlEquity?.data?.Unrealise ?? 0 },
  ];

  const headings = segment === "Equity" ? pnlEquityHeadings : pnlHeadings;

  return (
    <Box sx={{ width: "100%", mt: 3 }}>
      <Box
        sx={{
          backgroundColor:
            theme.palette.mode === "dark" ? "#191927" : "#F3F7FD",
          border:
            theme.palette.mode === "dark" ? "1px solid #CCCCCC99" : "none",
          py: 3,
          px: 5,
          borderRadius: 1.5,
        }}
      >
        <Grid container spacing={4}>
          {headings?.map(({ label, value }, index) => (
            <Grid
              item
              xs={12}
              sm={3}
              md={3}
              key={index}
              sx={{ textAlign: "left" }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                  mb: 0.5,
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 500,
                    color: theme.palette.mode === "dark" ? "#fff" : "#6B6F8C",
                    display: "block",
                  }}
                >
                  {label}
                </Typography>
                {label === "Charges & Taxes" ? (
                  <Tooltip
                    title={chargesTooltipContent}
                    arrow
                    placement="right-start"
                    componentsProps={{
                      tooltip: {
                        sx: {
                          bgcolor: "#ffffff",
                          color: "#000000",
                          minWidth: 350,
                          maxHeight: 400,
                          p: 2,
                          fontSize: "0.875rem",
                          boxShadow: theme.shadows[1],
                          borderRadius: 2,
                          overflow: "auto",
                        },
                      },
                      arrow: {
                        sx: {
                          color: "#ffffff",
                        },
                      },
                    }}
                  >
                    <IconButton
                      sx={{
                        p: 0.5,
                        color:
                          theme.palette.mode === "dark" ? "#fff" : "#6B6F8C",
                      }}
                      size="small"
                    >
                      <InfoOutlined fontSize="small" />
                    </IconButton>
                  </Tooltip>
                ) : null}
              </Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  fontSize: "14px",
                  color:
                    typeof value === "number"
                      ? value < 0
                        ? "#FE3311"
                        : value > 0
                          ? "#0CA750"
                          : "#282A36"
                      : "#282A36",
                }}
              >
                {typeof value === "number"
                  ? value.toLocaleString("en-IN")
                  : value}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
