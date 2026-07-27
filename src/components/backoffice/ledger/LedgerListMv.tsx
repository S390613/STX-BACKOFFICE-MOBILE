import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Menu,
  MenuItem,
  Radio,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogContent,
  IconButton,
  useTheme,
  CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { sub } from "date-fns";
import { makeDateNew, makeStringNew } from "utils/date";
import { BackofficeTabButton } from "../BackofficeTabButton";
import { useSegment } from "contexts/GlobalState";
import { useSelector } from "store";
import { downloadReport } from "../clientLedger/utils";
import LedgerOptionsTableMv from "./LedgerOptionsTableMv";
import { DateRange } from "components/StyledDateRangePicker";
import Image from "next/image";
import { useRouter } from "next/router";
import { StyledDatePicker } from "components/StyledDateRangePicker/StyledDatePicker";
import { dateFilterConfig } from "components/StyledDateRangePicker/utils";

const options = [
  { Selected: "1", title: "Normal Ledger" },
  { Selected: "2", title: "MTF Ledger" },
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

const LedgerListMv = () => {
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";
  const router = useRouter();

  const [selected, setSelected] = useState(options[0]);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [dateRange, setDateRange] = useState<DateRange>({
    fromDate: makeStringNew(sub(new Date(), { months: 1 }), "yyyy-MM-dd"),
    toDate: makeStringNew(new Date(), "yyyy-MM-dd"),
    filterType: "Custom",
  });
  const [view, setView] = useState<"filter" | "report">("filter");
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [downloadingFormat, setDownloadingFormat] = useState<
    "pdf" | "xls" | null
  >(null);

  const { setShowSegment } = useSegment();
  const { party } = useSelector((state) => state.auth);
  const authToken = useSelector((state) => state.auth.AuthToken);
  const secureToken = useSelector((state) => state.auth.SecureToken);

  const financialYearArray = dateFilterConfig["Financial Year"];

  const minDateFY = financialYearArray[0]?.[1]?.dateRange?.fromDate;
  const maxDateFY = financialYearArray[0]?.[0]?.dateRange?.toDate;

  const handleSelectLedger = (option: (typeof options)[number]) => {
    setSelected(option);
    setShowSegment(option.title !== "MTF Ledger");
    setAnchorEl(null);
  };

  const applyQuickRange = (from: Date, to: Date, key: string) => {
    setDateRange((prev) => ({
      ...prev,
      fromDate: makeStringNew(from, "yyyy-MM-dd"),
      toDate: makeStringNew(to, "yyyy-MM-dd"),
      filterType: key,
    }));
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
    await downloadReport({
      format,
      party,
      authToken,
      secureToken,
      setLoading: () => {},
      selectedReport: {
        type: selected.title.replace(/\s+/g, "_").toLowerCase(),
      },
      filters: {
        fromDate: dateRange.fromDate,
        toDate: dateRange.toDate,
      },
    });
    setDownloadingFormat(null);
    setDownloadOpen(false);
  };

  if (view === "report") {
    return (
      <>
        <BackofficeTabButton
          title="Client Ledger"
          handleBack={() => setView("filter")}
        />
        <LedgerOptionsTableMv
          Selected={selected}
          dateRange={dateRange}
          setDateRange={setDateRange}
        />
      </>
    );
  }

  return (
    <>
      <BackofficeTabButton
        title="Client Ledger"
        handleBack={() => router.push("/backoffice")}
      />
      <Box sx={{ maxWidth: 580, margin: "auto", px: 3 }}>
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Typography
            sx={{
              fontFamily: "Roboto",
              fontSize: "20px",
              fontWeight: 700,
              color: dark ? "#EEEEEE" : "#000",
            }}
          >
            Client Ledger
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
          Ledger
        </Typography>
        <Button
          variant="outlined"
          fullWidth
          onClick={(e) => setAnchorEl(e.currentTarget)}
          endIcon={<KeyboardArrowDownIcon sx={{ fontSize: "24px" }} />}
          sx={{
            justifyContent: "space-between",
            borderRadius: "8px",
            textTransform: "none",
            color: dark ? "#EEEEEE" : "#616161",
            fontWeight: 400,
            fontSize: "14px",
            padding: "8px 12px",
            borderColor: dark ? "#494958" : "#CCD0DE",
            backgroundColor: dark ? "#232337" : "#FFF",
            fontFamily: "Roboto",
            mb: 2,
            border: "1px solid #EDF1FE",
          }}
        >
          {selected.title}
        </Button>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          slotProps={{
            paper: {
              sx: {
                width: anchorEl?.offsetWidth,
                borderRadius: 2,
                mt: 1,
                boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
              },
            },
          }}
        >
          {options.map((option) => (
            <MenuItem
              key={option.Selected}
              onClick={() => handleSelectLedger(option)}
              sx={{
                display: "flex",
                alignItems: "center",
                fontSize: "16px",
                borderRadius: "8px",
                fontFamily: "Roboto",
                fontWeight: 400,
                color: dark ? "#ABABAB" : "#424242",
              }}
            >
              <ListItemIcon>
                <Radio
                  checked={selected.title === option.title}
                  size="small"
                  sx={{
                    color: dark ? "#FFFFFF" : "#3F4599",
                    "&.Mui-checked": { color: dark ? "#FFFFFF" : "#3F4599" },
                  }}
                />
              </ListItemIcon>
              <ListItemText primary={option.title} />
            </MenuItem>
          ))}
        </Menu>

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
            value={makeDateNew(dateRange.fromDate, "yyyy-MM-dd")}
            minDate={makeDateNew(minDateFY, "yyyy-MM-dd")}
            maxDate={makeDateNew(dateRange.toDate, "yyyy-MM-dd")}
            onChange={(value: Date | null) => {
              if (value) {
                setDateRange((prev) => ({
                  ...prev,
                  fromDate: makeStringNew(value, "yyyy-MM-dd"),
                  filterType: "Custom",
                }));
              }
            }}
            onError={() => {
              setDateRange((prev) => ({ ...prev, filterType: "Custom" }));
            }}
          />
          <StyledDatePicker
            label="To Date"
            format="dd/MM/yyyy"
            placement="bottom-end"
            desktopModeMediaQuery="@media (min-width:0px)"
            value={makeDateNew(dateRange.toDate, "yyyy-MM-dd")}
            minDate={makeDateNew(dateRange.fromDate, "yyyy-MM-dd")}
            maxDate={makeDateNew(maxDateFY, "yyyy-MM-dd")}
            onChange={(value: Date | null) => {
              if (value) {
                setDateRange((prev) => ({
                  ...prev,
                  toDate: makeStringNew(value, "yyyy-MM-dd"),
                  filterType: "Custom",
                }));
              }
            }}
            onError={() => {
              setDateRange((prev) => ({ ...prev, filterType: "Custom" }));
            }}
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
                    dateRange.filterType === q.key
                      ? "#365EED"
                      : dark
                        ? "#ABABAB"
                        : "#365EED",
                  fontWeight: dateRange.filterType === q.key ? 600 : 400,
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
                src="/ledger/download-icon.svg"
                alt="download"
                width={15}
                height={15}
              />
            }
          >
            Download Report
          </Button>
        </Box>
      </Box>

      <Dialog
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        fullWidth
        maxWidth="xs"
        PaperProps={{ sx: { borderRadius: "12px" } }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            px: 1.5,
            pt: 1.5,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: "Roboto",
                fontSize: "16px",
                fontWeight: 500,
                color: dark ? "#EEEEEE" : "#191919",
              }}
            >
              Export Ledger Report
            </Typography>
            <Typography
              sx={{
                fontFamily: "Roboto",
                fontSize: "12px",
                color: dark ? "#ABABAB" : "#71797E",
                mt: 0.5,
              }}
            >
              Please select a format to export the report
            </Typography>
          </Box>
          <IconButton size="small" onClick={() => setDownloadOpen(false)}>
            <CloseIcon fontSize="medium" sx={{ color: "#707070" }} />
          </IconButton>
        </Box>
        <DialogContent sx={{ p: 1.5 }}>
          <Box
            onClick={() => downloadingFormat === null && handleDownload("pdf")}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              p: 1.5,
              border: `1px solid ${dark ? "#494958" : "#EDF1FE"}`,
              borderRadius: "10px",
              mb: 1.5,
              cursor: "pointer",
            }}
          >
            {downloadingFormat === "pdf" ? (
              <CircularProgress size={20} />
            ) : (
              <Box
                sx={{
                  border: "1px solid #EDF1FE",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: "7px",
                  backgroundColor: dark ? "#232337" : "#fff",
                  height: "28px",
                  width: "28px",
                }}
              >
                <Image src="/ledger/pdf.svg" alt="PDF" width={20} height={20} />
              </Box>
            )}
            <Typography
              sx={{
                fontFamily: "Roboto",
                fontSize: "14px",
                color: "#191919",
                fontWeight: 500,
              }}
            >
              Download as PDF
            </Typography>
          </Box>
          <Box
            onClick={() => downloadingFormat === null && handleDownload("xls")}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              p: 1.5,
              border: `1px solid ${dark ? "#494958" : "#EDF1FE"}`,
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            {downloadingFormat === "xls" ? (
              <CircularProgress size={20} />
            ) : (
              <Image
                src="/ledger/xl_icon_light.svg"
                alt="Excel"
                width={28}
                height={28}
              />
            )}
            <Typography
              sx={{
                fontFamily: "Roboto",
                fontSize: "14px",
                color: "#191919",
                fontWeight: 500,
              }}
            >
              Download as Excel
            </Typography>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default LedgerListMv;
