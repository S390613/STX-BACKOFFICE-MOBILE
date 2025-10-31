import React, { useState } from "react";
import { Tabs, Tab, Box, Grid, Typography, useTheme } from "@mui/material";

interface DataItem {
  name: string;
  price: number;
}

interface DataType {
  [key: string]: DataItem[];
}

// Example data for each tab
const data: DataType = {
  equity: [
    { name: "Reliance", price: 2500 },
    { name: "TCS", price: 3500 },
  ],
  currency: [
    { name: "USD/INR", price: 83.12 },
    { name: "EUR/INR", price: 89.45 },
  ],
  fo: [
    { name: "NIFTY Future", price: 19800 },
    { name: "BANKNIFTY Future", price: 45200 },
  ],
  mcx_commodity: [
    { name: "Crude Oil", price: 6800 },
    { name: "Natural Gas", price: 220 },
  ],
};

const tabKeys: (keyof typeof data)[] = [
  "equity",
  "currency",
  "fo",
  "mcx_commodity",
];

const dataByTab: Record<string, { label: string; value: string | number }[]> = {
  equity: [
    { label: "Intraday profit", value: "0.00" },
    { label: "Short term realized profit", value: "0.00" },
    { label: "Long term realized profit", value: "0.00" },
    { label: "Intraday turnover", value: "0.00" },
    { label: "Total charges", value: "0.00" },
    { label: "Other credits/debits", value: "0.00" },
  ],
  currency: [
    { label: "Futures profit", value: "100.00" },
    { label: "Options profit", value: "100.00" },
    { label: "Total charges", value: "83.12" },
    { label: "Futures turnover", value: "83.50" },
    { label: "Options turnover", value: "5000" },
    { label: "Other credits/debits", value: "10.00" },
    { label: "Total gross profit", value: "0.00" },
  ],
  fo: [
    { label: "Futures profit", value: "100.00" },
    { label: "Options profit", value: "100.00" },
    { label: "Total charges", value: "83.12" },
    { label: "Futures turnover", value: "83.50" },
    { label: "Options turnover", value: "5000" },
    { label: "Other credits/debits", value: "10.00" },
    { label: "Total gross profit", value: "0.00" },
  ],
  mcx_commodity: [
    { label: "Futures profit", value: "100.00" },
    { label: "Options profit", value: "100.00" },
    { label: "Total charges", value: "83.12" },
    { label: "Futures turnover", value: "83.50" },
    { label: "Options turnover", value: "5000" },
    { label: "Other credits/debits", value: "10.00" },
    { label: "Total gross profit", value: "0.00" },
  ],
};

export default function TaxReportTabs() {
  const [value, setValue] = useState<number>(0);
  const theme = useTheme();
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const currentTabKey = tabKeys[value];
  const currentData = dataByTab[currentTabKey];

  return (
    <Box
      sx={{
        width: "100%",
        mt: 5,
      }}
    >
      {/* Tabs Row */}
      <Tabs
        value={value}
        onChange={handleChange}
        variant="fullWidth"
        TabIndicatorProps={{ style: { display: "none" } }}
        sx={{
          width: "100%",
          "& .MuiTabs-flexContainer": {
            width: "100%",
          },
          "& .MuiTab-root": {
            flex: 1,
            position: "relative",
            textTransform: "none",
            fontWeight: 400,
            color: "#707070",
            minHeight: "39px",
            fontSize: "14px",
            paddingY: 1,
            paddingX: 0,
            borderRadius: "4px",
            marginRight: "1px",
            backgroundColor: "transparent",
            transition: "none",
            margin: "0px",
            "&::after": {
              content: '""',
              position: "absolute",
              right: "0",
              top: "25%",
              height: "50%",
              width: "1px",
              backgroundColor: "#E0E0E0",
            },
          },
          "& .MuiTab-root:last-of-type::after": {
            display: "none", // remove divider on last tab
          },
          "& .Mui-selected": {
            color: theme.palette.mode === "dark" ? "#fff" : "#3AA29F",
            fontWeight: 500,
            zIndex: 1, // ensure it's above dividers
            backgroundColor: "transparent !important",
            borderBottom: "none !important",
          },
          "& .MuiTab-root:last-of-type": {
            borderRight: "none", // remove line after last tab
          },
          "& .Mui-selected::before": {
            content: '""',
            position: "absolute",
            left: "5%", // centers the 90% width
            top: 0,
            width: "90%",
            height: "100%",
            backgroundColor: "#3AA29F1A",
            borderRadius: "4px",
            zIndex: -1, // behind text
          },
        }}
      >
        <Tab disableRipple label="Equity" />
        <Tab disableRipple label="Currency" />
        <Tab disableRipple label="F/O" />
        <Tab disableRipple label="MCX Commodity" />
      </Tabs>

      {/* Table Section */}
      <Box
        sx={{
          backgroundColor:
            theme.palette.mode === "dark" ? "#191927" : "#F3F7FD",
          border: theme.palette.mode === "dark" ? "1px solid #A7ACC1" : "none",
          py: 3,
          px: 5,
          borderRadius: 1.5,
          mt: 5,
        }}
      >
        <Grid container spacing={4}>
          {currentData.map(({ label, value }, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={index}
              sx={{ textAlign: "left" }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontWeight: 500, mb: 0.5, color: "#6B6F8C" }}
              >
                {label}
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  color: theme.palette.mode === "dark" ? "#fff" : "#282A36",
                  fontSize: "14px",
                }}
              >
                {value}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
