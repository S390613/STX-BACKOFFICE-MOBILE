import { Box, Grid, Typography, useTheme } from "@mui/material";
import { TotalPAndL } from "types/backoffice";

interface PnLReportHeadingsProps {
  data?: TotalPAndL;
}

export default function PnLReportHeading({ data }: PnLReportHeadingsProps) {
  const theme = useTheme();
  const finalCharges = (data?.total_charges ?? 0) + (data?.total_stt ?? 0);
  const pnlHeadings = [
    { label: "Realized P&L", value: data?.total_realized_pnl ?? 0 },
    {
      label: "Charges & Taxes",
      value: finalCharges,
    },
    {
      label: "Net Realized P&L",
      value: (data?.total_realized_pnl ?? 0) - finalCharges,
    },
    { label: "Unrealized P&L", value: data?.total_unrealized_pnl ?? 0 },
  ];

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
          {pnlHeadings.map(({ label, value }, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={3}
              key={index}
              sx={{ textAlign: "left" }}
            >
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 500,
                  color: theme.palette.mode === "dark" ? "#fff" : "#6B6F8C",
                  display: "block",
                  mb: 0.5,
                }}
              >
                {label}
              </Typography>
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
