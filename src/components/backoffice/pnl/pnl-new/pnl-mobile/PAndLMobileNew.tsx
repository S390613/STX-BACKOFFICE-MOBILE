import { Box } from "@mui/material";
import { BackofficeTabButton } from "components/backoffice/BackofficeTabButton";
import DateRangePickerNew from "../pnl-web/PnLDatePickerNew";
import { useEffect, useRef, useState } from "react";
import { format, sub } from "date-fns";
import { PAndLMobileOverallHeading } from "./PAndLMobileOverallHeading";
import { PAndLMobileSearchAndFilter } from "./PAndLMobileSearchAndFilter";
import { PAndLMobileTableContainer } from "./PAndLMobileTableContainer";
import { fetchAllSegmentsPnLData } from "../utils-pnl";
import {
  segmentMap,
  segments,
} from "components/backoffice/tax-report/utils.tax-report";
import toast from "react-hot-toast";
import { PAndLApiResponse, SegmentData } from "types/backoffice";
import { store, useSelector } from "store";
import { useLongLoadingToast } from "components/backoffice/tax-report/DynamicToast";
import { downloadPnLAllSegmentsExcel } from "utils/generate-pnl-xls";
import { useRouter } from "next/router";

interface PAndLMobileNewProps {
  initialSegment?: string;
  initialFromDate?: Date;
  initialToDate?: Date;
  initialSearchValue?: string;
  handleBack?: () => void;
}

export const PAndLMobileNew = ({
  initialSegment,
  initialFromDate,
  initialToDate,
  initialSearchValue,
  handleBack,
}: PAndLMobileNewProps = {}) => {
  const router = useRouter();

  const { party } = useSelector((state) => state.auth);
  const {
    AuthToken: authToken,
    SecureToken: secureToken,
    Platform: platform,
  } = useSelector((state) => state.auth);
  const source = store.getState().auth.Source;

  const [selectedSegment, setSelectedSegment] = useState<string>(
    initialSegment || "All",
  );
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingDownload, setLoadingDownload] = useState(false);
  const [searchValue, setSearchValue] = useState<string>(
    initialSearchValue || "",
  );
  const [fromDate, setFromDate] = useState<Date>(
    initialFromDate || sub(new Date(), { months: 1 }),
  );
  const [toDate, setToDate] = useState<Date>(initialToDate || new Date());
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

  const fetchedSegmentsRef = useRef<Set<string>>(new Set());
  const lastDateKeyRef = useRef<string>("");

  useLongLoadingToast(loading);

  const isInputValid = fromDate && toDate;

  const hasEmptySegment = Object.entries(data || {}).every(
    ([key, segment]: any) => {
      if (key === "equity") {
        return !(segment?.data?.AgeingEntries?.length > 0);
      }
      return !(segment?.data?.length > 0);
    },
  );

  const downloadReport = async (segmentKeys: string[]) => {
    if (!isInputValid || segmentKeys.length === 0) {
      if (!isInputValid) {
        toast.error("Please select valid from date and to date.");
      }
      return;
    }

    setLoading(true);

    const { data: newData, error: newError } = await fetchAllSegmentsPnLData({
      party,
      fromDate: formattedFromDate,
      toDate: formattedToDate,
      authToken: "a337862e-c422-4c27-8572-c0b41edc7b0b",
      secureToken,
      platform,
      source,
      segmentKeys,
    });

    segmentKeys.forEach((key) => fetchedSegmentsRef.current.add(key));

    setData((prev) => ({ ...prev, ...newData }));
    setError((prev) => {
      const merged = { ...prev };
      segmentKeys.forEach((key) => {
        merged[key as keyof typeof merged] =
          newError[key as keyof typeof newError];
      });
      return merged;
    });
    setLoading(false);
  };

  const downloadXlsReport = async () => {
    if (!isInputValid) {
      toast.error("Please select valid Segment and Date range.");
      return;
    }
    setLoadingDownload(true);

    try {
      const missingSegments = segments.filter(
        (key) => !fetchedSegmentsRef.current.has(key),
      );

      let fullData = data;

      if (missingSegments.length > 0) {
        const { data: newData, error: newError } =
          await fetchAllSegmentsPnLData({
            party,
            fromDate: formattedFromDate,
            toDate: formattedToDate,
            authToken,
            secureToken,
            platform,
            source,
            segmentKeys: missingSegments,
          });

        missingSegments.forEach((key) => fetchedSegmentsRef.current.add(key));

        fullData = { ...data, ...newData };
        setData(fullData);
        setError((prev) => {
          const merged = { ...prev };
          missingSegments.forEach((key) => {
            merged[key as keyof typeof merged] =
              newError[key as keyof typeof newError];
          });
          return merged;
        });
      }

      await downloadPnLAllSegmentsExcel(
        fullData,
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
    const dateKey = `${formattedFromDate}_${formattedToDate}`;
    const neededSegments = segmentMap[selectedSegment] || [];

    if (lastDateKeyRef.current !== dateKey) {
      lastDateKeyRef.current = dateKey;
      fetchedSegmentsRef.current = new Set();
      setData({});
      setError({
        equity: false,
        currency: false,
        fo: false,
        mcx_commodity: false,
      });
      downloadReport(neededSegments);
      return;
    }

    const missingSegments = neededSegments.filter(
      (key) => !fetchedSegmentsRef.current.has(key),
    );
    downloadReport(missingSegments);
  }, [selectedSegment, formattedFromDate, formattedToDate]);

  return (
    <>
      <BackofficeTabButton
        title="P/L Report"
        handleBack={handleBack ?? (() => router.push("/backoffice"))}
      />

      <Box sx={{ width: "100%", mt: 1, px: 2 }}>
        <DateRangePickerNew
          fromDate={fromDate}
          toDate={toDate}
          setFromDate={setFromDate}
          setToDate={setToDate}
        />
        <PAndLMobileOverallHeading data={data} loading={loading} />
      </Box>
      <PAndLMobileSearchAndFilter
        setSearchValue={setSearchValue}
        onDownload={downloadXlsReport}
        loadingDownload={loadingDownload}
        downloadDisabled={hasEmptySegment}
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
    </>
  );
};
