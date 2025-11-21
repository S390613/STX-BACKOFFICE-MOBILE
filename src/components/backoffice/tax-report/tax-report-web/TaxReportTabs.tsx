import React, { useMemo, useState } from "react";
import {
  Tabs,
  Tab,
  Box,
  Grid,
  Typography,
  useTheme,
  CircularProgress,
} from "@mui/material";
import { PAndLApiResponse, TotalPAndL } from "types/backoffice";
import { Error } from "components/states/Error";

const tabKeys = ["equity", "currency", "fo", "mcx_commodity"] as const;
type TabKey = (typeof tabKeys)[number];

type SegmentData = {
  data: any[];
  total_pnl: TotalPAndL;
  meta: any;
};

type SegmentsMap = Partial<Record<TabKey, SegmentData>>;

interface TaxReportTabsProps {
  segmentsData: SegmentsMap;
  segmentLoading: Record<TabKey, boolean>;
  error: Partial<Record<TabKey, boolean>>;
  setCurrentTabKey: (tab: TabKey) => void;
}

const TaxReportTabs: React.FC<TaxReportTabsProps> = ({
  segmentsData,
  segmentLoading,
  setCurrentTabKey,
  error,
}) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const theme = useTheme();

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    const newTabKey = tabKeys[newValue] ?? "equity";
    setCurrentTabKey(newTabKey);
  };

  const currentTabKey = tabKeys[activeTab] ?? "equity";

  const getDataByTab = (tab: TabKey) => {
    const segment = segmentsData?.[tab];
    const total = segment?.total_pnl;

    if (!total) return [];

    switch (tab) {
      case "equity":
        return [
          {
            label: "Intraday profit",
            value: total?.total_realized_pnl ?? 0,
          },
          {
            label: "Short term realized profit",
            value: total?.total_net_realized_pnl ?? 0,
          },
          {
            label: "Long term realized profit",
            value: total?.total_unrealized_pnl ?? 0,
          },
          {
            label: "Intraday turnover",
            value: total?.total_charges ?? 0,
          },
          { label: "Total charges", value: total?.total_charges ?? 0 },
          { label: "Other credits/debits", value: total?.total_bf_amt ?? 0 },
        ];
      case "currency":
      case "fo":
      case "mcx_commodity":
        return [
          { label: "Futures profit", value: total?.future_profit ?? 0 },
          { label: "Options profit", value: total?.option_profit ?? 0 },
          { label: "Total charges", value: total?.total_charges ?? 0 },
          { label: "Futures turnover", value: total?.future_turnover ?? 0 },
          { label: "Options turnover", value: total?.option_turnover ?? 0 },
          { label: "Other credits/debits", value: total?.total_bf_amt ?? 0 },
          {
            label: "Total gross profit",
            value: total?.total_gross_profit ?? 0,
          },
        ];
      default:
        return [];
    }
  };

  const segment = segmentsData?.[currentTabKey];
  const isLoading = segmentLoading?.[currentTabKey];
  const noData = !isLoading && (!segment || !segment.data?.length);

  const currentData = useMemo(() => {
    if (isLoading || noData) return [];
    return getDataByTab(currentTabKey);
  }, [isLoading, noData, currentTabKey, segmentsData]);

  return (
    <Box sx={{ width: "100%", mt: 5 }}>
      {/* Tabs Row */}
      <Tabs
        value={activeTab}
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
            color: theme.palette.mode === "dark" ? "#fff" : "#707070",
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
            zIndex: 1,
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
            backgroundColor:
              theme.palette.mode === "dark" ? "#3AA29F" : "#3AA29F1A",
            borderRadius: "4px",
            zIndex: -1, // behind text
          },
        }}
      >
        <Tab disableRipple label="Equity" />
        <Tab disableRipple label="Currency" />
        <Tab disableRipple label="F&O" />
        <Tab disableRipple label="MCX Commodity" />
      </Tabs>
      {isLoading && (
        <Box sx={{ textAlign: "center", py: 5 }}>
          <CircularProgress color="primary" />
          <Typography sx={{ mt: 2 }}>Loading {currentTabKey}...</Typography>
        </Box>
      )}
      {/* Data Grid */}
      {!isLoading && noData && !error[currentTabKey] && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 5,
            alignItems: "center",
          }}
        >
          <Typography variant="body1">
            No data available for the selected Date. Please select another Date.
          </Typography>
        </Box>
      )}
      {error[currentTabKey] && !isLoading && <Error />}
      {!isLoading && !noData && (
        <Box
          sx={{
            backgroundColor:
              theme.palette.mode === "dark" ? "#191927" : "#F3F7FD",
            border:
              theme.palette.mode === "dark" ? "1px solid #A7ACC1" : "none",
            py: 3,
            px: 5,
            borderRadius: 1.5,
            mt: 5,
          }}
        >
          <Grid container spacing={4}>
            {currentData?.map(({ label, value }, index) => (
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
                  sx={{
                    fontWeight: 500,
                    mb: 0.5,
                    color: theme.palette.mode === "dark" ? "#fff" : "#6B6F8C",
                  }}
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
                  {Number(value).toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
};

export default TaxReportTabs;
