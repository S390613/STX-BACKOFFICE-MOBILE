import React, { useMemo, useState } from "react";
import { Tabs, Tab, Box, Grid, Typography, useTheme } from "@mui/material";
import { TotalPAndL } from "types/backoffice";
import { Error } from "components/states/Error";

const tabKeys = [
  "equity",
  "currency",
  "fo",
  "mcx_commodity",
  "ncdex_commodity",
] as const;

type TabKey = (typeof tabKeys)[number];

type EquityData = {
  BuyValue: number;
  SellValue: number;
  SGain: number;
  LGain: number;
  Speculative: number;
  Charges: number;
  STT: number;
  GainEntries: any[];
  total_bf_amt?: number;
};

type NonEquityData = any[];

type SegmentData = {
  data: EquityData | NonEquityData;
  total_pnl: TotalPAndL;
  meta: any;
};

type SegmentsMap = Partial<Record<TabKey, SegmentData>>;

interface TaxReportTabsProps {
  segmentsData: SegmentsMap;
  error: Partial<Record<TabKey, boolean>>;
  setCurrentTabKey: (tab: TabKey) => void;
}

/* ------------------ TYPE GUARD ------------------ */

function isEquityData(data: any): data is EquityData {
  return data && typeof data === "object" && "GainEntries" in data;
}

const TaxReportTabs: React.FC<TaxReportTabsProps> = ({
  segmentsData,
  setCurrentTabKey,
  error,
}) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const theme = useTheme();

  const currentTabKey = tabKeys[activeTab] ?? "equity";

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    setCurrentTabKey(tabKeys[newValue]);
  };

  const segment = segmentsData?.[currentTabKey];

  const noData = useMemo(() => {
    if (!segment || !segment.data) return true;

    if (isEquityData(segment.data)) {
      return !(segment.data.GainEntries?.length > 0);
    }

    return !(Array.isArray(segment.data) && segment.data.length > 0);
  }, [segment]);

  const getDataByTab = (tab: TabKey) => {
    const seg = segmentsData?.[tab];
    if (!seg) return [];

    const total = seg.total_pnl;
    const raw = seg.data;

    if (isEquityData(raw)) {
      const Intraday_data = raw?.GainEntries?.filter(
        (x: any) => x.Speculative !== 0,
      );

      const IntradayTurnover = Intraday_data?.reduce(
        (acc: number, curr: any) => {
          return acc + (curr.SellVal + curr.Val);
        },
        0,
      );
      return [
        { label: "Intraday profit", value: raw?.Speculative ?? 0 },
        { label: "Short term realized profit", value: raw?.SGain ?? 0 },
        { label: "Long term realized profit", value: raw?.LGain ?? 0 },
        { label: "Intraday turnover", value: IntradayTurnover ?? 0 },
        { label: "Total charges", value: raw?.Charges + raw?.STT || 0 },
        { label: "Other credits/debits", value: 0 },
      ];
    }

    return [
      { label: "Futures profit", value: total?.future_profit ?? 0 },
      { label: "Options profit", value: total?.option_profit ?? 0 },
      {
        label: "Total charges",
        value: total?.total_charges + total?.total_stt || 0,
      },
      { label: "Futures turnover", value: total?.future_turnover ?? 0 },
      { label: "Options turnover", value: total?.option_turnover ?? 0 },
      { label: "Other credits/debits", value: 0 },
      { label: "Total gross profit", value: total?.total_gross_profit ?? 0 },
    ];
  };

  const currentData = useMemo(() => {
    if (noData) return [];
    return getDataByTab(currentTabKey);
  }, [noData, currentTabKey, segmentsData]);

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
            minHeight: "35px",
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
        {/* <Tab disableRipple label="NCDEX Commodity" /> */}
      </Tabs>

      {/* Data Grid */}
      {error[currentTabKey] && <Error />}
      {noData && !error[currentTabKey] && (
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
      {!noData && (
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
                sm={4}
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
