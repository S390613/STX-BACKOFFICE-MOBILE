import { useMemo, useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import Image from "next/image";
import { store, useSelector } from "store";
import toast from "react-hot-toast";
import styles from "./tax-report-mobile.module.css";
import { pAndLService } from "services/p&l";
import { Loading } from "components/states/Loading";
import { Error as ErrorState } from "components/states/Error";
import { PAndLApiResponse, TotalPAndL } from "types/backoffice";
import { useLongLoadingToast } from "../DynamicToast";
import {
  getFinancialYears,
  getQuarterEndDate,
  getQuarterEndDateLabel,
  getQuarterStartDate,
  getQuarterStartDateLabel,
} from "utils/helperFunctions";
import { generateTaxExcelWithExcelJS } from "utils/generate-pnl-xls";
import { format } from "date-fns";
import { skipToken } from "@reduxjs/toolkit/query";

const quarters = ["Q1", "Q2", "Q3", "Q4"];

const textFieldStyles = {
  "& .MuiOutlinedInput-root": {
    height: 48,
    "& fieldset": {
      borderRadius: 1,
    },
  },
  "& .MuiOutlinedInput-input": {
    height: 48,
    padding: "0 14px",
    boxSizing: "border-box",
  },
};

type SegmentData = { data: any[]; total_pnl: TotalPAndL; meta: any };

export const TaxReportMobile = () => {
  const [financialYear, setFinancialYear] = useState("");
  const [fromQuarter, setFromQuarter] = useState("");
  const [toQuarter, setToQuarter] = useState("");
  const [loading, setLoading] = useState(false);
  const theme = useTheme();

  const { party } = useSelector((state) => state.auth);
  const authToken = useSelector((state) => state.auth.AuthToken);
  const secureToken = useSelector((state) => state.auth.SecureToken);
  const Platform = useSelector((state) => state.auth.Platform);
  const source = store.getState().auth.Source;

  useLongLoadingToast(loading);

  const { data: loginCredentials } = pAndLService.usePAndLLoginQuery({
    appId: 111119,
    envId: 6001,
    apiKey: "b86df50e-a7f2-428c-8b38-47013a64d793",
  });

  const queryArg = loginCredentials?.accessToken
    ? { accessToken: loginCredentials.accessToken }
    : skipToken;

  const {
    data: yearListData,
    isLoading,
    isError,
  } = pAndLService.usePAndLDateQuery(queryArg);

  const financialYears = useMemo(
    () => getFinancialYears(yearListData?.data),
    [yearListData]
  );

  const getCurrentFYQuarterIndex = () => {
    const today = new Date();
    const month = today.getMonth() + 1; // 1-12
    // FY Q1: Apr-Jun
    if (month >= 4 && month <= 6) return 0; // Q1

    // FY Q2: Jul-Sep
    if (month >= 7 && month <= 9) return 1; // Q2

    // FY Q3: Oct-Dec
    if (month >= 10 && month <= 12) return 2; // Q3

    // FY Q4: Jan-Mar
    return 3; // Q4
  };

  const getFromQuarterOptionsByCurrentDate = () => {
    const currentYear = new Date().getFullYear();
    const [startYear, endYear] = financialYear?.split("-").map(Number);

    if (startYear < currentYear) {
      return quarters;
    }
    const currentQuarterIndex = getCurrentFYQuarterIndex();
    return quarters.slice(0, currentQuarterIndex + 1);
  };

  const getToQuarterOptions = (fromQuarter: string) => {
    const currentYear = new Date().getFullYear();
    const [startYear, endYear] = financialYear?.split("-").map(Number);
    const currentQuarterIndex = getCurrentFYQuarterIndex();

    let startIndex = 0;
    if (fromQuarter) {
      startIndex = quarters.indexOf(fromQuarter);
    }

    if (startYear < currentYear) {
      return quarters.slice(startIndex, 4);
    }
    return quarters.slice(startIndex, currentQuarterIndex + 1);
  };

  const SEGMENT_ENDPOINTS: Record<string, string> = {
    equity: "/StxKartBackOffice/BoApi/STCGLTCGReport",
    fo: "/api/portfolio/tax/pnl-fo",
    currency: "/api/portfolio/tax/curfo/pnl-fo",
    mcx_commodity: "/api/portfolio/tax/mcx/pnl-fo",
    ncdex_commodity: "/api/portfolio/tax/ncdx/pnl-fo",
  };

  async function fetchReportData(
    segment: string,
    party: string,
    fromDate: string,
    toDate: string
  ): Promise<PAndLApiResponse> {
    const baseUrl = process.env.NEXT_PUBLIC_PANDL_REPORT_PRD_SERVICE_URL;
    const baseUrlEquity = "https://backoffice.smcindiaonline.org";

    const endpoint = SEGMENT_ENDPOINTS[segment];

    if (!endpoint) {
      throw new Error(`Invalid segment: ${segment}`);
    }
    let url = "";

    if (segment === "equity") {
      url = `${baseUrlEquity}${endpoint}`;
    } else {
      url = `${baseUrl}${endpoint}`;
    }
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (segment !== "equity" && loginCredentials) {
      headers["Authorization"] = `Bearer ${loginCredentials?.accessToken}`;
    }
    if (segment === "equity" && authToken) headers.authtoken = authToken;
    else if (secureToken) headers.securetoken = secureToken;
    if (Platform) headers.platform = Platform;
    if (source) headers.source = source;

    let body;

    if (segment === "equity") {
      body = JSON.stringify({
        Party: party,
        FromDate: format(new Date(fromDate), "yyyyMMdd"),
        ToDate: format(new Date(toDate), "yyyyMMdd"),
        WithSummary: true,
      });
    } else {
      body = JSON.stringify({
        party_code: party,
        from_date: fromDate,
        to_date: toDate,
      });
    }
    const options = {
      method: "POST",
      headers,
      body,
    };

    const res = await fetch(url, options);
    let data;
    try {
      data = await res.json();
    } catch {
      data = null;
    }
    if (!res.ok) {
      throw new Error(data?.error?.message || "Failed to fetch report");
    }
    return data;
  }

  const isInputValid =
    financialYear &&
    fromQuarter &&
    toQuarter &&
    quarters.indexOf(fromQuarter) <= quarters.indexOf(toQuarter);

  const downloadReport = async () => {
    if (!isInputValid) {
      toast.error("Please select valid financial year and quarters.");
      return;
    }
    setLoading(true);
    try {
      const fromDate = getQuarterStartDate(financialYear, fromQuarter);
      const toDate = getQuarterEndDate(financialYear, toQuarter);

      const segments = [
        "equity",
        "currency",
        "fo",
        "mcx_commodity",
        "ncdex_commodity",
      ];
      const data: Record<string, SegmentData | PAndLApiResponse> = {};
      const promises = segments.map(async (segment) => {
        try {
          const res = await fetchReportData(segment, party, fromDate, toDate);
          if (res) {
            if (res?.data) {
              data[segment] = {
                ...res,
                data: res.data || [],
              };
            } else {
              data[segment] = { data: [] };
            }
          }
        } catch (error) {
          console.error(`Error fetching ${segment}`, error);
        }
      });

      await Promise.allSettled(promises);

      await generateTaxExcelWithExcelJS(
        segments,
        data,
        fromDate,
        toDate,
        party
      );
    } catch (error) {
      console.error("Error downloading report", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ width: "100%", p: 0 }}>
      <Box>
        <Typography
          variant="body1"
          sx={{
            fontSize: "18px",
            fontWeight: 600,
            color: theme.palette.mode === "dark" ? "#fff" : "#282A36",
            mb: 1,
          }}
        >
          Download Tax Report
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontWeight: 400,
            color: theme.palette.mode === "dark" ? "#fff" : "#707070",
          }}
        >
          Select the financial year and quarter range to download your report.
        </Typography>
      </Box>

      <Box sx={{ mt: 1 }}>
        <TextField
          variant="outlined"
          id="outlined-select-year"
          select
          label="Financial Year"
          value={financialYear}
          onChange={(e) => {
            const value = e.target.value;
            setFinancialYear(value);
            setFromQuarter("Q1");
            if (!value) return;
            const currentDate = new Date();
            const currentYear = currentDate.getFullYear();
            const currentMonth = currentDate.getMonth() + 1;
            const [startYear, endYear] = value.split("-").map(Number);
            let currentQuarter = "Q1";
            if (currentMonth <= 3) currentQuarter = "Q4";
            else if (currentMonth <= 6) currentQuarter = "Q1";
            else if (currentMonth <= 9) currentQuarter = "Q2";
            else currentQuarter = "Q3";
            if (startYear < currentYear) {
              return setToQuarter("Q4");
            }
            if (startYear === currentYear) {
              return setToQuarter(currentQuarter);
            }
            setToQuarter(currentQuarter);
          }}
          fullWidth
          size="medium"
          sx={{
            ...textFieldStyles,
            "& .MuiSelect-select": {
              display: "flex",
              alignItems: "center",
            },
            mt: 2,
          }}
        >
          {isError ? (
            <ErrorState />
          ) : isLoading ? (
            <Loading />
          ) : (
            financialYears?.map((year: any) => (
              <MenuItem key={year} value={year}>
                {year}
              </MenuItem>
            ))
          )}
        </TextField>

        <Box sx={{ display: "flex", gap: 2, mt: 2, mb: 2 }}>
          <TextField
            variant="outlined"
            id="outlined-select-q1"
            select
            label="From Quarter"
            value={fromQuarter}
            onChange={(e) => setFromQuarter(e.target.value)}
            fullWidth
            size="medium"
            sx={{
              ...textFieldStyles,
              "& .MuiSelect-select": {
                display: "flex",
                alignItems: "center",
              },
            }}
          >
            {getFromQuarterOptionsByCurrentDate()?.map((q) => (
              <MenuItem key={q} value={q}>
                {getQuarterStartDateLabel(q, financialYear, theme)}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            variant="outlined"
            id="outlined-select-q2"
            select
            label="To Quarter"
            value={toQuarter}
            onChange={(e) => setToQuarter(e.target.value)}
            fullWidth
            size="medium"
            sx={{
              ...textFieldStyles,
              "& .MuiSelect-select": {
                display: "flex",
                alignItems: "center",
              },
            }}
          >
            {getToQuarterOptions(fromQuarter).map((q) => (
              <MenuItem key={q} value={q}>
                {getQuarterEndDateLabel(q, financialYear, theme)}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "center", my: 10 }}>
        <Image
          src="/tax-report/download.svg"
          alt="Tax Report"
          width={500}
          height={500}
          style={{ width: "180px", height: "auto" }}
        />
      </Box>

      <Button
        variant="contained"
        fullWidth
        onClick={downloadReport}
        disabled={!financialYear || !fromQuarter || !toQuarter || loading}
        sx={{
          position: "fixed",
          bottom: 16,
          left: 16,
          right: 16,
          width: "-webkit-fill-available",
          height: 44,
          background: "#3AA29F",
          color: "#fff",
          borderRadius: "8px",
          fontSize: "16px",
          fontWeight: 500,
          textTransform: "none",
          "&.Mui-disabled": {
            backgroundColor:
              theme.palette.mode === "dark" ? "#5a5a5aff" : "#bcbdbeff",
            color: theme.palette.mode === "dark" ? "#fff" : "#5a5a5aff",
          },
          "&:hover": {
            backgroundColor: "#3AA29F",
          },
          "&:active": {
            backgroundColor: "#3AA29F",
          },
          "&:focus": {
            backgroundColor: "#3AA29F",
          },
        }}
      >
        {loading ? (
          <span style={{ display: "inline-flex", alignItems: "center" }}>
            Generating
            <span className={styles.dots} />
          </span>
        ) : (
          "Download Tax Report"
        )}
      </Button>
    </Box>
  );
};
