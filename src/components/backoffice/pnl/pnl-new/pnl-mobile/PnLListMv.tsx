import React, { useState } from "react";
import { Box, Typography, Button, TextField, useTheme } from "@mui/material";
import { sub } from "date-fns";
import { makeDateNew, makeStringNew } from "utils/date";
import { BackofficeTabButton } from "components/backoffice/BackofficeTabButton";
import { useRouter } from "next/router";
import { StyledDatePicker } from "components/StyledDateRangePicker/StyledDatePicker";
import { dateFilterConfig } from "components/StyledDateRangePicker/utils";
import Image from "next/image";
import toast from "react-hot-toast";
import { store, useSelector } from "store";
import { fetchAllSegmentsPnLData } from "../utils-pnl";
import { downloadPnLAllSegmentsExcel } from "utils/generate-pnl-xls";
import { downloadPnLAllSegmentsPDF } from "utils/generate-pnl-pdf";
import { ExportReportDialog } from "components/backoffice/ExportReportDialog";
import { PAndLMobileNew } from "./PAndLMobileNew";

const segmentOptions = [
  { value: "equity", label: "Equity" },
  { value: "fo", label: "F&O" },
  { value: "currency", label: "Currency" },
  { value: "commodity", label: "Commodity" },
  { value: "All", label: "All" },
];

const getCurrentFY = () => {
  const now = new Date();
  const year = now.getMonth() < 3 ? now.getFullYear() - 1 : now.getFullYear();
  return { from: new Date(year, 3, 1), to: now };
};

const getPreviousFY = () => {
  const now = new Date();
  const year =
    now.getMonth() < 3 ? now.getFullYear() - 2 : now.getFullYear() - 1;
  return { from: new Date(year, 3, 1), to: new Date(year + 1, 2, 31) };
};

const PnLListMv = () => {
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";
  const router = useRouter();

  const [selectedSegment, setSelectedSegment] = useState<string>("equity");
  const [fromDate, setFromDate] = useState<Date>(
    sub(new Date(), { months: 1 }),
  );
  const [toDate, setToDate] = useState<Date>(new Date());
  const [filterType, setFilterType] = useState<string>("");
  const [symbol, setSymbol] = useState<string>("");
  const [view, setView] = useState<"filter" | "report">("filter");
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [downloadingFormat, setDownloadingFormat] = useState<
    "pdf" | "xls" | null
  >(null);

  const { party } = useSelector((state) => state.auth);
  const {
    AuthToken: authToken,
    SecureToken: secureToken,
    Platform: platform,
  } = useSelector((state) => state.auth);
  const source = store.getState().auth.Source;

  const financialYearArray = dateFilterConfig["Financial Year"];
  const minDateFY = financialYearArray[0]?.[1]?.dateRange?.fromDate;
  const maxDateFY = financialYearArray[0]?.[0]?.dateRange?.toDate;

  const applyQuickRange = (from: Date, to: Date, key: string) => {
    setFromDate(from);
    setToDate(to);
    setFilterType(key);
  };

  const quickOptions = [
    {
      key: "LAST_7",
      label: "Last 7 days",
      onClick: () =>
        applyQuickRange(sub(new Date(), { days: 7 }), new Date(), "LAST_7"),
    },
    {
      key: "LAST_30",
      label: "Last 30 days",
      onClick: () =>
        applyQuickRange(sub(new Date(), { days: 30 }), new Date(), "LAST_30"),
    },
    {
      key: "PRE_FY",
      label: "Pre.FY",
      onClick: () => {
        const { from, to } = getPreviousFY();
        applyQuickRange(from, to, "PRE_FY");
      },
    },
    {
      key: "CURR_FY",
      label: "Current FY",
      onClick: () => {
        const { from, to } = getCurrentFY();
        applyQuickRange(from, to, "CURR_FY");
      },
    },
  ];

  const handleDownload = async (format: "pdf" | "xls") => {
    setDownloadingFormat(format);

    try {
      const formattedFromDate = makeStringNew(fromDate, "yyyy-MM-dd");
      const formattedToDate = makeStringNew(toDate, "yyyy-MM-dd");

      const { data } = await fetchAllSegmentsPnLData({
        party,
        fromDate: formattedFromDate,
        toDate: formattedToDate,
        authToken: "b219fd2d-272b-473d-ba58-f10e893fad9e",
        secureToken,
        platform,
        source,
      });

      if (format === "pdf") {
        downloadPnLAllSegmentsPDF(data, formattedFromDate, formattedToDate, party);
      } else {
        await downloadPnLAllSegmentsExcel(
          data,
          formattedFromDate,
          formattedToDate,
          party,
        );
      }
    } catch (err) {
      toast.error(
        `Something went wrong while generating ${format === "pdf" ? "PDF" : "Excel"}.`,
      );
      console.error(err);
    } finally {
      setDownloadingFormat(null);
      setDownloadOpen(false);
    }
  };

  if (view === "report") {
    return (
      <PAndLMobileNew
        initialSegment={selectedSegment}
        initialFromDate={fromDate}
        initialToDate={toDate}
        initialSearchValue={symbol}
        handleBack={() => setView("filter")}
      />
    );
  }

  return (
    <>
      <BackofficeTabButton
        title="P/L Report"
        handleBack={() => router.push("/backoffice")}
      />
      <Box sx={{ maxWidth: 580, margin: "auto", px: 3, pb: 14 }}>
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Typography
            sx={{
              fontFamily: "Roboto",
              fontSize: "20px",
              fontWeight: 700,
              color: dark ? "#EEEEEE" : "#000",
            }}
          >
            P/L Report
          </Typography>
          <Typography
            sx={{
              fontFamily: "Roboto",
              fontSize: "12px",
              fontWeight: 400,
              color: dark ? "#ABABAB" : "#616161",
              mt: 0.5,
            }}
          >
            Detailed Record of Client Financial Activities
          </Typography>
        </Box>

        <Typography
          sx={{
            fontFamily: "Roboto",
            fontSize: "14px",
            fontWeight: 500,
            mb: 1.5,
            color: dark ? "#EEEEEE" : "#000",
          }}
        >
          Segment
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 1.5,
            mb: 3,
          }}
        >
          {segmentOptions.map((option) => (
            <Button
              key={option.value}
              variant="outlined"
              onClick={() => setSelectedSegment(option.value)}
              sx={{
                textTransform: "none",
                borderRadius: "8px",
                fontSize: "14px",
                fontWeight: 400,
                py: 1,
                border:
                  selectedSegment === option.value
                    ? "1px solid #0CA750"
                    : `1px solid ${dark ? "#494958" : "#CCD0DE"}`,
                color:
                  selectedSegment === option.value
                    ? "#0CA750"
                    : dark
                      ? "#EEEEEE"
                      : "#616161",
                backgroundColor: dark ? "#232337" : "#fff",
                "&:hover": {
                  backgroundColor: dark ? "#232337" : "#fff",
                  border:
                    selectedSegment === option.value
                      ? "1px solid #0CA750"
                      : `1px solid ${dark ? "#494958" : "#CCD0DE"}`,
                },
              }}
            >
              {option.label}
            </Button>
          ))}
        </Box>

        <Typography
          sx={{
            fontFamily: "Roboto",
            fontSize: "14px",
            fontWeight: 500,
            mb: 2,
            color: dark ? "#EEEEEE" : "#000",
          }}
        >
          Date Range
        </Typography>
        <Box sx={{ display: "flex", gap: 1.5 }}>
          <StyledDatePicker
            label="From Date"
            format="dd/MM/yyyy"
            placement="bottom-start"
            desktopModeMediaQuery="@media (min-width:0px)"
            value={fromDate}
            minDate={makeDateNew(minDateFY, "yyyy-MM-dd")}
            maxDate={toDate}
            onChange={(value: Date | null) => {
              if (value) {
                setFromDate(value);
                setFilterType("Custom");
              }
            }}
            onError={() => setFilterType("Custom")}
          />
          <StyledDatePicker
            label="To Date"
            format="dd/MM/yyyy"
            placement="bottom-end"
            desktopModeMediaQuery="@media (min-width:0px)"
            value={toDate}
            minDate={fromDate}
            maxDate={makeDateNew(maxDateFY, "yyyy-MM-dd")}
            onChange={(value: Date | null) => {
              if (value) {
                setToDate(value);
                setFilterType("Custom");
              }
            }}
            onError={() => setFilterType("Custom")}
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mt: 1.5,
            flexWrap: "wrap",
          }}
        >
          {quickOptions.map((q, idx) => (
            <React.Fragment key={q.key}>
              <Typography
                onClick={q.onClick}
                sx={{
                  fontFamily: "Roboto",
                  fontSize: "12px",
                  cursor: "pointer",
                  color:
                    filterType === q.key
                      ? "#365EED"
                      : dark
                        ? "#ABABAB"
                        : "#365EED",
                  fontWeight: filterType === q.key ? 600 : 400,
                }}
              >
                {q.label}
              </Typography>
              {idx !== quickOptions.length - 1 && (
                <Typography sx={{ color: dark ? "#494958" : "#365EED" }}>
                  |
                </Typography>
              )}
            </React.Fragment>
          ))}
        </Box>

        <Typography
          sx={{
            fontFamily: "Roboto",
            fontSize: "14px",
            fontWeight: 500,
            mt: 3,
            mb: 1.5,
            color: dark ? "#EEEEEE" : "#000",
          }}
        >
          Symbols (Optional)
        </Typography>
        <TextField
          fullWidth
          placeholder="Eg:INFY"
          size="small"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          sx={{
            backgroundColor: dark ? "#232337" : "#fff",
            "& .MuiOutlinedInput-root": {
              borderRadius: "8px",
            },
            "& fieldset": {
              border: `1px solid ${dark ? "#494958" : "#CCD0DE"}`,
            },
          }}
        />
      </Box>

      <Box
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          width: "100%",
          p: 3,
          background: dark ? "#1A1A1A" : "#FFF",
        }}
      >
        <Button
          fullWidth
          variant="contained"
          onClick={() => setView("report")}
          sx={{
            background: "#0CA750",
            color: "#fff",
            borderRadius: "4px",
            fontSize: "16px",
            fontWeight: 400,
            textTransform: "none",
            height: 42,
            mb: 1.5,
            "&:hover": { backgroundColor: "#0CA750" },
          }}
        >
          View Report
        </Button>
        <Button
          fullWidth
          variant="outlined"
          onClick={() => setDownloadOpen(true)}
          sx={{
            borderColor: "#0CA750",
            color: "#0CA750",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: 400,
            textTransform: "none",
            height: 42,
          }}
          startIcon={
            <Image
              src="/pnl-report/pnl-mobile-download-icon.svg"
              alt="download"
              width={15}
              height={15}
            />
          }
        >
          Download Report
        </Button>
      </Box>

      <ExportReportDialog
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        title="Export P/L Report"
        subtitle="Please select a format to export the report"
        downloadingFormat={downloadingFormat}
        onDownloadPdf={() => handleDownload("pdf")}
        onDownloadXls={() => handleDownload("xls")}
      />
    </>
  );
};

export default PnLListMv;
