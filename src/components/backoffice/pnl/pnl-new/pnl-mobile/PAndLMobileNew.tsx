import { Box, Button, CircularProgress, useTheme } from "@mui/material";
import { BackofficeTabButton } from "components/backoffice/BackofficeTabButton";
import DateRangePickerNew from "../pnl-web/PnLDatePickerNew";
import { useEffect, useState } from "react";
import { format, sub } from "date-fns";
import { PAndLMobileOverallHeading } from "./PAndLMobileOverallHeading";
import { PAndLMobileSearchAndFilter } from "./PAndLMobileSearchAndFilter";
import { PAndLMobileTableContainer } from "./PAndLMobileTableContainer";
import {
  fetchReportData,
  segments,
} from "components/backoffice/tax-report/utils.tax-report";
import toast from "react-hot-toast";
import {
  AgeingEntries,
  PAndLApiResponse,
  PAndLReportData,
  SegmentData,
} from "types/backoffice";
import { store, useSelector } from "store";
import { useLongLoadingToast } from "components/backoffice/tax-report/DynamicToast";
import { pAndLService } from "services/p&l";
import Image from "next/image";
import { downloadPnLAllSegmentsExcel } from "utils/generate-pnl-xls";

export const PAndLMobileNew = () => {
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";

  const { party } = useSelector((state) => state.auth);
  const {
    AuthToken: authToken,
    SecureToken: secureToken,
    Platform: platform,
  } = useSelector((state) => state.auth);
  const source = store.getState().auth.Source;

  const [selectedSegment, setSelectedSegment] = useState<string>("All");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingDownload, setLoadingDownload] = useState(false);
  const [searchValue, setSearchValue] = useState<string>("");
  const [fromDate, setFromDate] = useState<Date>(
    sub(new Date(), { months: 1 }),
  );
  const [toDate, setToDate] = useState<Date>(new Date());
  const [data, setData] = useState<
    Record<string, SegmentData | PAndLApiResponse>
  >({});
  const [error, setError] = useState({
    equity: false,
    currency: false,
    fo: false,
    mcx_commodity: false,
  });
  const formattedFromDate = format(new Date(fromDate), "yyyy-MM-dd");
  const formattedToDate = format(new Date(toDate), "yyyy-MM-dd");

  useLongLoadingToast(loading);

  const { data: loginCredentials } = pAndLService.usePAndLLoginQuery({
    appId: 111119,
    envId: 6001,
    apiKey: process.env.NEXT_PUBLIC_PANDL_LOGIN_KEY ?? "",
  });

  const isInputValid = fromDate && toDate;

  const hasEmptySegment = Object.entries(data || {}).every(
    ([key, segment]: any) => {
      if (key === "equity") {
        return !(segment?.data?.AgeingEntries?.length > 0);
      }
      return !(segment?.data?.length > 0);
    },
  );

  const downloadReport = async () => {
    if (!isInputValid) {
      toast.error("Please select valid from date and to date.");
      return;
    }

    if (!loginCredentials?.accessToken) {
      toast.error("Login token not valid");
      return;
    }

    setLoading(true);

    const tempError: any = {
      equity: false,
      currency: false,
      fo: false,
      mcx_commodity: false,
    };

    const tempData: Record<string, SegmentData | PAndLApiResponse> = {};

    const tab = "pnl";

    const promises = segments.map(async (segment) => {
      try {
        const res = await fetchReportData(
          segment,
          party,
          formattedFromDate,
          formattedToDate,
          loginCredentials,
          authToken,
          secureToken,
          platform,
          source,
          tab,
        );

        if (res?.data) {
          if (segment === "equity") {
            tempData[segment] = {
              ...res,
              data: {
                ...res.data,
                AgeingEntries:
                  res.data?.AgeingEntries?.map((item: AgeingEntries) => ({
                    ...item,
                    realized_pnl: item?.Realise ?? 0,
                    unrealized_pnl: item?.Unrealise ?? 0,
                    symbol: item?.Name ?? "",
                    contractname: item?.Name ?? "",
                    tags: item?.Specilative !== 0 ? ["Intraday"] : ["Delivery"],
                  })) || [],
              },
            };
          } else {
            tempData[segment] = {
              ...res,
              data:
                res.data?.map((item: PAndLReportData) => ({
                  ...item,
                  tags: item?.inst_type === "FUTSTK" ? ["Future"] : ["Option"],
                })) || [],
            };
          }
        } else {
          tempData[segment] = { ...res, data: [] };
        }
      } catch (err) {
        console.error(`Error fetching ${segment}`, err);
        tempError[segment] = true;
      }
    });

    await Promise.allSettled(promises);

    setData(tempData);
    setError(tempError);
    setLoading(false);
  };

  const downloadXlsReport = async () => {
    if (!isInputValid) {
      toast.error("Please select valid Segment and Date range.");
      return;
    }
    setLoadingDownload(true);

    try {
      await downloadPnLAllSegmentsExcel(
        data,
        formattedFromDate,
        formattedToDate,
        party,
      );
    } catch (error) {
      toast.error("Something went wrong while generating Excel.");
      console.error(error);
    } finally {
      setLoadingDownload(false);
    }
  };

  useEffect(() => {
    if (!loginCredentials?.accessToken) return;

    downloadReport();
  }, [toDate, loginCredentials]);

  return (
    <>
      <BackofficeTabButton title="P/L Report" />

      <Button
        variant="outlined"
        disabled={loadingDownload || hasEmptySegment}
        startIcon={
          !loadingDownload && (
            <Image
              src="/pnl-report/pnl-mobile-download-icon.svg"
              alt="download-icon"
              height={20}
              width={20}
              style={{ height: "15px", width: "auto" }}
            />
          )
        }
        sx={{
          position: "absolute",
          top: 12,
          right: 16,
          border: dark ? "1px solid #fff" : "1px solid #999CA1",
          color: dark ? "#fff" : "#616161",
          fontSize: "12px",
          borderRadius: 2,
          fontWeight: 400,
          minHeight: "32px",
          minWidth: "148px",
        }}
        onClick={downloadXlsReport}
      >
        {loadingDownload ? <CircularProgress size="18px" /> : "Download Report"}
      </Button>
      <Box sx={{ width: "100%", mt: 1 }}>
        <DateRangePickerNew
          fromDate={fromDate}
          toDate={toDate}
          setFromDate={setFromDate}
          setToDate={setToDate}
        />
        <PAndLMobileOverallHeading data={data} loading={loading} />
        <PAndLMobileSearchAndFilter
          selectedSegment={selectedSegment}
          selectedFilters={selectedFilters}
          setSelectedFilters={setSelectedFilters}
          setSearchValue={setSearchValue}
        />
        <PAndLMobileTableContainer
          data={data}
          setSelectedSegment={setSelectedSegment}
          selectedSegment={selectedSegment}
          selectedFilters={selectedFilters}
          searchValue={searchValue}
          error={error}
          loading={loading}
        />
      </Box>
    </>
  );
};
