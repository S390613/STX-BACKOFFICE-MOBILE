import { useEffect, useMemo, useState } from "react";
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
import { skipToken } from "@reduxjs/toolkit/query";
import {
  fetchReportData,
  getDefaultToQuarter,
  getFromQuarterOptionsByCurrentDate,
  getToQuarterOptions,
  quarters,
  segments,
} from "../utils.tax-report";
import { BackofficeTabButton } from "components/backoffice/BackofficeTabButton";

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

  const downloadReport = async () => {
    if (!isInputValid) {
      toast.error("Please select valid financial year and quarters.");
      return;
    }
    setLoading(true);
    try {
      const fromDate = getQuarterStartDate(financialYear, fromQuarter);
      const toDate = getQuarterEndDate(financialYear, toQuarter);

      const data: Record<string, SegmentData | PAndLApiResponse> = {};
      const tab = "tax";

      const promises = segments.map(async (segment) => {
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
        party,
      );
    } catch (error) {
      console.error("Error downloading report", error);
    } finally {
      setLoading(false);
    }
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
    <>
      <BackofficeTabButton title="Tax Report" />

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
            onChange={(e) => handleFinancialYearChange(e.target.value)}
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
    </>
  );
};
