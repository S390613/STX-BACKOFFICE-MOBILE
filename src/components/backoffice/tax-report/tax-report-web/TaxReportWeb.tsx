import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Skeleton,
  TextField,
  useTheme,
} from "@mui/material";
import { store, useSelector } from "store";
import toast from "react-hot-toast";
import styles from "../tax-report-mobile/tax-report-mobile.module.css";
import { pAndLService } from "services/p&l";
import { Loading } from "components/states/Loading";
import { Error as ErrorState } from "components/states/Error";
import { PAndLApiResponse, TotalPAndL } from "types/backoffice";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import TaxReportTabs from "./TaxReportTabs";
import Image from "next/image";
import { useLongLoadingToast } from "../DynamicToast";
import {
  getFinancialYears,
  getQuarterEndDate,
  getQuarterEndDateLabel,
  getQuarterStartDate,
  getQuarterStartDateLabel,
} from "utils/helperFunctions";
import { generateTaxExcelWithExcelJS } from "utils/generate-pnl-xls";
import { skipToken } from "@reduxjs/toolkit/query";
import {
  fetchReportData,
  getDefaultToQuarter,
  getFromQuarterOptionsByCurrentDate,
  getToQuarterOptions,
  quarters,
  segments,
} from "../utils.tax-report";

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
  width: "180px",
};

type SegmentData = { data: any[]; total_pnl: TotalPAndL; meta: any };

export const TaxReportWeb = () => {
  const [financialYear, setFinancialYear] = useState("");
  const [fromQuarter, setFromQuarter] = useState("");
  const [toQuarter, setToQuarter] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingDownloadFile, setLoadingDownloadFile] = useState(false);
  const [data, setData] = useState<Record<
    string,
    SegmentData | PAndLApiResponse
  > | null>(null);
  const [error, setError] = useState({
    equity: false,
    currency: false,
    fo: false,
    mcx_commodity: false,
    // ncdex_commodity: false,
  });
  const [currentTabKey, setCurrentTabKey] = useState<string>("equity");
  const theme = useTheme();
  const { party } = useSelector((state) => state.auth);
  const {
    AuthToken: authToken,
    SecureToken: secureToken,
    Platform: platform,
  } = useSelector((state) => state.auth);
  const source = store.getState().auth.Source;

  useLongLoadingToast(loading);

  // const { data: loginCredentials } = pAndLService.usePAndLLoginQuery({
  //   appId: 111119,
  //   envId: 6001,
  //   apiKey: process.env.NEXT_PUBLIC_PANDL_LOGIN_KEY ?? "",
  // });

  // const queryArg = loginCredentials?.accessToken
  //   ? { accessToken: loginCredentials.accessToken }
  //   : skipToken;

  const {
    data: yearListData,
    isLoading,
    isError,
  } = pAndLService.usePAndLDateQuery(party);

  const hasAnyData = useMemo(() => {
    if (loading) return false;
    const segmentData = data?.[currentTabKey]?.data;

    if (currentTabKey === "equity") {
      const gainEntries = (segmentData as any)?.GainEntries;
      return Array.isArray(gainEntries) && gainEntries.length > 0;
    }
    return Array.isArray(segmentData) && segmentData.length > 0;
  }, [data, currentTabKey, financialYear]);

  const financialYears = useMemo(
    () => getFinancialYears(yearListData?.data),
    [yearListData],
  );

  const fromQuarterOptions = useMemo(
    () => getFromQuarterOptionsByCurrentDate(financialYear),
    [financialYear],
  );
  const toQuarterOptions = useMemo(() => {
    if (!fromQuarter) return [];
    return getToQuarterOptions(fromQuarter, financialYear);
  }, [fromQuarter, financialYear]);

  const isInputValid = useMemo(
    () =>
      Boolean(
        financialYear &&
        fromQuarter &&
        toQuarter &&
        quarters.indexOf(fromQuarter) <= quarters.indexOf(toQuarter),
      ),
    [financialYear, fromQuarter, toQuarter],
  );

  const handleFinancialYearChange = (value: string) => {
    setFinancialYear(value);
    setFromQuarter("Q1");
    setToQuarter(getDefaultToQuarter(value));
  };

  const downloadXlsReport = async () => {
    if (!isInputValid) {
      toast.error("Please select valid financial year and quarters.");
      return;
    }
    setLoadingDownloadFile(true);
    try {
      const fromDate = getQuarterStartDate(financialYear, fromQuarter);
      const toDate = getQuarterEndDate(financialYear, toQuarter);
      const segmentData = data;

      await generateTaxExcelWithExcelJS(
        segments,
        segmentData,
        fromDate,
        toDate,
        party,
      );
    } catch (error) {
      toast.error("Something went wrong while generating Excel.");
      console.error(error);
    } finally {
      setLoadingDownloadFile(false);
    }
  };

  const downloadReport = async () => {
    if (!isInputValid) {
      toast.error("Please select valid financial year and quarters.");
      return;
    }
    setCurrentTabKey("equity");
    setLoading(true);
    const fromDate = getQuarterStartDate(financialYear, fromQuarter);
    const toDate = getQuarterEndDate(financialYear, toQuarter);
    const tab = "tax";

    const promises = segments?.map(async (segment) => {
      try {
        const res = await fetchReportData(
          segment,
          party,
          fromDate,
          toDate,
          // loginCredentials,
          authToken,
          secureToken,
          platform,
          source,
          tab,
        );
        if (res) {
          if (res?.data) {
            setData((prev) => ({ ...prev, [segment]: res }));
          } else {
            setData((prev) => ({ ...prev, [segment]: { ...res, data: [] } }));
          }
        }
      } catch (error) {
        console.error(`Error fetching ${segment}`, error);
        setError((prev) => ({ ...prev, [segment]: true }));
      }
    });

    await Promise.allSettled(promises);
    setLoading(false);
  };

  useEffect(() => {
    if (!financialYear && financialYears?.length) {
      const fy = financialYears[0];
      setFinancialYear(fy);
      setFromQuarter("Q1");
      setToQuarter(getDefaultToQuarter(fy));
    }
  }, [financialYears, financialYear]);

  useEffect(() => {
    if (
      fromQuarter &&
      toQuarter &&
      quarters.indexOf(fromQuarter) > quarters.indexOf(toQuarter)
    ) {
      setToQuarter(fromQuarter);
    }
  }, [fromQuarter]);

  return (
    <Box pt={0}>
      <Box sx={{ display: "flex", gap: 3 }}>
        <TextField
          variant="outlined"
          id="outlined-select-year"
          select
          label="Financial Year"
          value={financialYear}
          onChange={(e) => handleFinancialYearChange(e.target.value)}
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
          {fromQuarterOptions?.map((q) => (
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
          {toQuarterOptions.map((q) => (
            <MenuItem key={q} value={q}>
              {getQuarterEndDateLabel(q, financialYear, theme)}
            </MenuItem>
          ))}
        </TextField>
        <Button
          endIcon={!loading && <ArrowForwardIcon sx={{ ml: 0.5 }} />}
          variant="contained"
          sx={{
            backgroundColor: "#3AA29F",
            color: "#FFFFFF",
            textTransform: "capitalize",
            fontSize: "14px",
            borderRadius: "8px",
            minWidth: "120px",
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
          onClick={loading ? () => {} : downloadReport}
        >
          {loading ? (
            <CircularProgress size={20} color="inherit" />
          ) : (
            "Continue"
          )}
        </Button>
      </Box>
      {loading ? (
        <>
          <Skeleton sx={{ height: 70, my: 3 }} />
          <Skeleton sx={{ height: 300, my: 3 }} />
        </>
      ) : data && Object.keys(data).length > 0 ? (
        <>
          <TaxReportTabs
            segmentsData={data}
            setCurrentTabKey={setCurrentTabKey}
            error={error}
          />
          {/* Button */}
          {hasAnyData && (
            <>
              <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-end" }}>
                <Button
                  variant="outlined"
                  onClick={downloadXlsReport}
                  disabled={
                    !financialYear || !fromQuarter || !toQuarter || loading
                  }
                  sx={{
                    border: "1px solid #A7ACC1",
                    color: theme.palette.mode === "dark" ? "#fff" : "#4D5168",
                    borderRadius: "8px",
                    fontSize: "14px",
                    fontWeight: 500,
                    paddingY: 1,
                    textTransform: "Capitalize",
                    cursor: "pointer",
                    minWidth: "195px",
                    "&.Mui-disabled": {
                      backgroundColor:
                        theme.palette.mode === "dark" ? "#3AA29F" : "#fff",
                      color:
                        theme.palette.mode === "dark" ? "#fff" : "#5a5a5aff",
                    },
                    "&:hover": {
                      backgroundColor:
                        theme.palette.mode === "dark" ? "none" : "#fff",
                    },
                    "&:active": {
                      backgroundColor:
                        theme.palette.mode === "dark" ? "none" : "#fff",
                    },
                    "&:focus": {
                      backgroundColor:
                        theme.palette.mode === "dark" ? "none" : "#fff",
                    },
                  }}
                >
                  {loadingDownloadFile ? (
                    <span
                      style={{ display: "inline-flex", alignItems: "center" }}
                    >
                      Generating
                      <span className={styles.dots} />
                    </span>
                  ) : (
                    <>
                      Download Tax Report &nbsp;
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M12.4444 16H3.55555C2.60588 16 1.71302 15.6302 1.04142 14.9586C0.369847 14.287 0 13.3941 0 12.4444V11.5555C0 11.0646 0.397948 10.6666 0.888894 10.6666C1.37984 10.6666 1.77779 11.0646 1.77779 11.5555V12.4444C1.77779 12.9193 1.96273 13.3657 2.29845 13.7015C2.63426 14.0372 3.08068 14.2222 3.55555 14.2222H12.4444C12.9193 14.2222 13.3657 14.0372 13.7015 13.7015C14.0372 13.3656 14.2222 12.9192 14.2222 12.4444V11.5555C14.2222 11.0646 14.6202 10.6666 15.1111 10.6666C15.602 10.6666 16 11.0646 16 11.5555V12.4444C16 13.3941 15.6302 14.2869 14.9586 14.9586C14.287 15.6302 13.3941 16 12.4444 16ZM7.99998 12.4444C7.87702 12.4444 7.75996 12.4194 7.65346 12.3743C7.55409 12.3323 7.46072 12.2713 7.37903 12.1916C7.379 12.1915 7.379 12.1915 7.37897 12.1915C7.37838 12.191 7.37779 12.1904 7.3772 12.1898C7.37704 12.1897 7.37685 12.1894 7.3767 12.1893C7.3762 12.1888 7.37577 12.1884 7.3753 12.1879C7.37499 12.1876 7.37471 12.1874 7.3744 12.187C7.37409 12.1867 7.37369 12.1863 7.37341 12.186C7.37279 12.1854 7.3721 12.1847 7.37148 12.1841L3.81591 8.62852C3.46879 8.2814 3.46879 7.71857 3.81591 7.37142C4.16302 7.0243 4.72588 7.02427 5.073 7.37142L7.11112 9.40954V0.888894C7.11109 0.397948 7.50904 0 7.99998 0C8.49093 0 8.88891 0.397948 8.88891 0.888894V9.40951L10.927 7.37142C11.2741 7.0243 11.837 7.0243 12.1841 7.37142C12.5312 7.71854 12.5312 8.2814 12.1841 8.62852L8.62852 12.1841C8.6279 12.1847 8.62721 12.1854 8.62659 12.186C8.62625 12.1863 8.62588 12.1867 8.6256 12.1869C8.62529 12.1873 8.62501 12.1875 8.6247 12.1878C8.62426 12.1883 8.62377 12.1888 8.62333 12.1892C8.62318 12.1894 8.62296 12.1896 8.6228 12.1897C8.62224 12.1903 8.62165 12.1909 8.62106 12.1915C8.62103 12.1915 8.62103 12.1915 8.621 12.1915C8.61122 12.201 8.60132 12.2103 8.59119 12.2193C8.51676 12.2857 8.43386 12.3375 8.3462 12.3744C8.34589 12.3745 8.34564 12.3747 8.34533 12.3748C8.34499 12.3749 8.34471 12.3751 8.34437 12.3752C8.23842 12.4198 8.12211 12.4444 7.99998 12.4444Z"
                          fill={
                            theme.palette.mode === "dark" ? "#fff" : "#4D5168"
                          }
                        />
                      </svg>
                    </>
                  )}
                </Button>
              </Box>
            </>
          )}
        </>
      ) : (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            margin: "7rem auto",
          }}
        >
          <Image
            src="/tax-report/tax-web-download.svg"
            alt="Tax Report"
            width={500}
            height={500}
            style={{ width: "300px", height: "auto" }}
          />
        </Box>
      )}
    </Box>
  );
};
