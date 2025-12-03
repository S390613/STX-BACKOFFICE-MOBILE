import { ArrowBack, FormatListBulleted, GridView } from "@mui/icons-material";
import {
  Box,
  Breadcrumbs,
  Button,
  Container,
  Dialog,
  Drawer,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
  CircularProgress,
  Backdrop,
  Theme,
  Snackbar,
  TextField,
  Alert,
} from "@mui/material";
import { SaveAlt, Close } from "@mui/icons-material";
import { StyledDatePicker } from "components/StyledDatePicker";
import { FilterButton } from "components/FilterButton";
import { Inner } from "components/Inner";
import { StyledLetter } from "components/StyledLetter";
import { StyledRow } from "components/StyledRow";
import { add, sub, differenceInMonths, differenceInDays } from "date-fns";
import React from "react";
import { backofficeService } from "services/backoffice";
import { store, useSelector } from "store";
import { ClientLedgerRequest } from "types/backoffice";
import { Combined, Exchange, Filter, Segment } from "types/common";
import { makeString } from "utils/date";
import { N } from "utils/number";
import { getDialogProps, getDrawerProps } from "utils/responsive";
import { BackofficeTabs } from "../BackofficeTabs";
import { Transactions } from "./Transactions";
import { TransactionsFilters } from "./TransactionsFilters";
import { InfoButton } from "./InfoButton";

export const ClientLedger = () => {
  const { party } = useSelector((state) => state.auth);
  const [filters, setFilters] = React.useState<ClientLedgerRequest>({
    combinedon: Combined.INDIVIDUAL,
    excd: Exchange.ALL,
    filteron: Filter.ALL,
    fromdate: makeString(sub(new Date(), { months: 1 })),
    todate: makeString(new Date()),
    party: party,
    seg: Segment.ALL,
    withmrg: "Y",
    withmtf: "Y",
  });

  const mdUp = useMediaQuery<Theme>((theme) => theme.breakpoints.up("md"));

  const { data: withoutMarginData } = backofficeService.useClientLedgerQuery({
    ...filters,
  });

  const [transactionsOpen, setTransactionsOpen] =
    React.useState<boolean>(false);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [downloadOpen, setDownloadOpen] = React.useState<boolean>(false);
  const [fromDate, setFromDate] = React.useState<Date>(
    sub(new Date(), { months: 1 })
  );
  const [toDate, setToDate] = React.useState<Date>(new Date());
  const [show, setShow] = React.useState<"mtf" | "normal" | "both">("both");
  const [filtersOpen, setFiltersOpen] = React.useState<boolean>(false);
  const [selectedView, setSelectedView] = React.useState<"grid" | "list">(
    "list"
  );
  const [snackbarOpen, setSnackbarOpen] = React.useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = React.useState<string>("");
  const [disableDownload, setDisableDownload] = React.useState<boolean>(false);
  const [showEmail, setShowEmail] = React.useState<boolean>(false);
  const [email, setUserEmail] = React.useState<string>("");
  const source = store.getState().auth.Source;
  const [alertSeverity, setAlertSeverity] = React.useState<"success" | "error">(
    "success"
  );

  const handleClose = (
    event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
  };

  const ledger = withoutMarginData?.data?.normal?.slice(-1)[0];

  const mtf = withoutMarginData?.data?.mtf?.find(
    (value) => value.Narr.toLowerCase().trim() === "OPENING BALANCE"
  );

  const total = N(ledger?.DrCr === "" ? -ledger?.Amount : ledger?.Amount).plus(
    mtf?.DrCr === "Dr" ? -mtf?.Amount : mtf?.Amount
  );

  const authToken = useSelector((state) => state.auth.AuthToken);
  const secureToken = useSelector((state) => state.auth.SecureToken);
  const sessionId = useSelector((state) => state.auth.OdinSessionToken);
  const platform = useSelector((state) => state.auth.Platform);
  const alertMessage = (message: string, severity: "success" | "error") => {
    setAlertSeverity(severity);
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  const handleDownload = () => {
    const organizationName = process.env.NEXT_PUBLIC_ORGANIZATION_NAME;
    if (showEmail && email === "") {
      alertMessage("Please enter your email.", "error");
      setLoading(false);
      return;
    } else if (showEmail && email !== "") {
      const emailTrimmed = email.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const isSingleEmail =
        emailTrimmed.split(",").length === 1 &&
        emailTrimmed.split(";").length === 1;
      if (!emailRegex.test(email) || !isSingleEmail) {
        alertMessage(
          "Invalid email format or multiple emails detected. Please enter a single, valid email.",
          "error"
        );
        setLoading(false);
        return;
      }
      alertMessage(
        "Your request is being processed. You will receive an email with the Report.",
        "success"
      );
      setLoading(false);
      setDownloadOpen(false);
      const url =
        organizationName === "SMC"
          ? "https://backoffice.smcindiaonline.org/cls-bosmc-api/SmcBo/NotificationCenterFinled"
          : "https://backoffice.smcindiaonline.org/StxKartBackOffice/BoApi/NotificationCenterFinled";
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Platform: platform,
          ...(authToken
            ? { authtoken: authToken }
            : secureToken
            ? { securetoken: secureToken }
            : { OdinSession: sessionId }),
          Source: source,
        },
        body: JSON.stringify({
          ...filters,
          userEmail: emailTrimmed,
          excd: "ALL",
          fromdate: makeString(fromDate),
          todate: makeString(toDate),
        }),
      };

      fetch(url, options)
        .then((response) => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
        })
        .catch(() =>
          console.error("An error occurred while downloading the PDF file")
        )
        .finally(() => {
          setLoading(false);
        });
    } else {
      setDownloadOpen(false);
      const url =
        organizationName === "SMC"
          ? "https://backoffice.smcindiaonline.org/cls-bosmc-api/SmcBo/PdfGetfinledCls"
          : "https://backoffice.smcindiaonline.org/StxKartBackOffice/BoApi/PdfGetfinledCls";
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Platform: platform,
          ...(authToken
            ? { authtoken: authToken }
            : secureToken
            ? { securetoken: secureToken }
            : { OdinSession: sessionId }),
          Source: source,
        },
        body: JSON.stringify({
          ...filters,
          fromdate: makeString(fromDate),
          todate: makeString(toDate),
        }),
      };

      fetch(url, options)
        .then((response) => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          const contentType = response.headers.get("content-type");
          if (
            contentType &&
            contentType.toLowerCase().includes("application/octet-stream")
          ) {
            return response.blob();
          } else {
            throw new Error("The response does not contain a PDF file");
          }
        })
        .then((blob) => {
          const fileName = `${
            filters.party
          }-client-ledger-${new Date().getTime()}.pdf`;
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", fileName);
          document.body.appendChild(link);
          link.click();
          link.remove();
        })
        .catch(() =>
          console.error("An error occurred while downloading the PDF file")
        )
        .finally(() => {
          setLoading(false);
        });
    }
  };

  return (
    <Stack>
      <Stack>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            my: 2,
          }}
        >
          <Typography variant="h2">Ledger Summary</Typography>
        </Box>
        <TableContainer>
          <Table sx={{ borderCollapse: "separate", borderSpacing: "0 12px" }}>
            <TableBody>
              <StyledRow
                onClick={() => {
                  setTransactionsOpen(true);
                  setShow("normal");
                }}
              >
                <TableCell>
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <StyledLetter>A</StyledLetter>
                    <Stack>
                      <Typography variant="subtitle2">Ledger</Typography>
                      <Typography
                        variant="subtitle2"
                        color="text.secondary"
                        noWrap
                      >
                        (EQ + F&O + CURR)
                      </Typography>
                    </Stack>
                  </Box>
                </TableCell>
                <TableCell
                  align="right"
                  sx={{
                    color:
                      parseFloat(ledger?.RunningBalance || "0") < 0
                        ? "error.main"
                        : ledger?.DrCr === ""
                        ? "success.main"
                        : "text.primary",
                  }}
                >
                  {N(ledger?.RunningBalance).format()}
                </TableCell>
              </StyledRow>
              <TableRow>
                <TableCell colSpan={3} align="right">
                  <Button
                    startIcon={<SaveAlt />}
                    onClick={() => {
                      setDownloadOpen(true);
                      setShowEmail(false);
                      setUserEmail("");
                    }}
                  >
                    Download
                  </Button>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
        <Box sx={{ display: "flex", justifyContent: "center", my: 3 }}>
          <Button
            onClick={() => {
              setTransactionsOpen(true);
              setShow("both");
            }}
          >
            View all Transactions
          </Button>
        </Box>
        <Drawer
          anchor="right"
          open={transactionsOpen}
          onClose={() => {
            setTransactionsOpen(false);
            setShowEmail(false);
            setDisableDownload(true);
          }}
          PaperProps={{
            sx: { width: "100%", p: 2, bgcolor: "background.default" },
          }}
          {...getDrawerProps()}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alingItems: "center",
              gap: 1,
              pb: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton onClick={() => setTransactionsOpen(false)}>
                <ArrowBack />
              </IconButton>
              <Typography variant="h2">
                {show === "mtf" ? "MTF" : show === "normal" ? "Ledger" : "All"}{" "}
                Transactions
              </Typography>
            </Box>
            <FilterButton onClick={() => setFiltersOpen(true)} />
          </Box>
          <TransactionsFilters
            show={show}
            open={filtersOpen}
            onClose={() => setFiltersOpen(false)}
            filters={filters}
            setFilters={setFilters}
          />
          <Transactions filters={filters} show={show} view="list" />
        </Drawer>
        <Drawer
          anchor={mdUp ? "right" : "bottom"}
          open={downloadOpen}
          onClose={() => setDownloadOpen(false)}
          PaperProps={{
            sx: {
              width: mdUp ? "40%" : "100%",
              p: 2,
              bgcolor: "background.default",
              zIndex: (theme) => theme.zIndex.drawer - 1,
            },
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 2,
            }}
          >
            <h2>Select Date</h2>
            <IconButton onClick={() => setDownloadOpen(false)}>
              <Close />
            </IconButton>
          </Box>
          <Stack gap={2}>
            <Typography style={{ marginTop: "10px" }} variant="body2">
              Date Range
            </Typography>
            <Box sx={{ display: "flex", gap: 2 }}>
              <StyledDatePicker
                format="yyyy/MM/dd"
                value={fromDate}
                maxDate={new Date()}
                onChange={(value: Date | null) => {
                  if (
                    value &&
                    differenceInDays(toDate, value) < 60 &&
                    differenceInDays(new Date(), value) >= 0
                  ) {
                    setDisableDownload(false);
                    setShowEmail(false);
                    setFromDate(value);
                  } else {
                    if ((value as any) == "Invalid Date") {
                      setDisableDownload(true);
                      setShowEmail(false);
                      alertMessage("Invalid date", "error");
                    } else if (
                      differenceInDays(new Date(), value as Date) < 0
                    ) {
                      setDisableDownload(true);
                      setShowEmail(false);
                      alertMessage(
                        "Cannot select a future date as from date.",
                        "error"
                      );
                    } else if (
                      differenceInDays(toDate, value as Date) > 60 &&
                      differenceInDays(toDate, value as Date) < 360
                    ) {
                      setFromDate(value as Date);
                      setShowEmail(true);
                      setDisableDownload(false);
                    } else if (differenceInDays(toDate, value as Date) >= 360) {
                      setDisableDownload(true);
                      setShowEmail(false);
                      alertMessage(
                        "Cannot select date range greater than 360 days.",
                        "error"
                      );
                    } else if (fromDate > toDate) {
                      setDisableDownload(true);
                      setShowEmail(false);
                      alertMessage(
                        "From date cannot be after to date.",
                        "error"
                      );
                    }
                  }
                }}
              />
              <StyledDatePicker
                format="yyyy/MM/dd"
                value={toDate}
                maxDate={new Date()}
                minDate={fromDate}
                onChange={(value: Date | null) => {
                  if (
                    value &&
                    differenceInDays(value, fromDate) <= 60 &&
                    differenceInDays(value, fromDate) >= 0
                  ) {
                    setToDate(value);
                    setDisableDownload(false);
                    setShowEmail(false);
                  } else {
                    if ((value as any) == "Invalid Date") {
                      setDisableDownload(true);
                      setShowEmail(false);
                      alertMessage("Invalid date", "error");
                    } else if (differenceInDays(value as Date, fromDate) < 0) {
                      setDisableDownload(true);
                      setShowEmail(false);
                      alertMessage(
                        "To date cannot be before from date.",
                        "error"
                      );
                    } else if (differenceInDays(value as Date, fromDate) > 60) {
                      setDisableDownload(false);
                      setShowEmail(true);
                    } else if (
                      differenceInDays(value as Date, fromDate) >= 360
                    ) {
                      setDisableDownload(true);
                      setShowEmail(false);
                      alertMessage(
                        "Cannot select date range greater than 360 days.",
                        "error"
                      );
                    }
                  }
                  // Update fromDate's maxDate to ensure it's not later than the new toDate
                  if (toDate > new Date()) {
                    setFromDate(new Date());
                  }
                }}
              />
            </Box>
            {showEmail && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Enter your email
                  <InfoButton />
                </Typography>
                <TextField
                  fullWidth
                  label="Email"
                  variant="outlined"
                  onChange={(e) => setUserEmail(e.target.value)}
                />
              </Box>
            )}
          </Stack>
          <Button
            variant="contained"
            color="primary"
            onClick={() => {
              setLoading(true);
              handleDownload();
            }}
            fullWidth
            sx={{ marginTop: 2 }}
            disabled={disableDownload}
          >
            Download
          </Button>
        </Drawer>
        <Dialog
          fullScreen
          open={transactionsOpen}
          onClose={() => setTransactionsOpen(false)}
          {...getDialogProps()}
          PaperProps={{ sx: { bgcolor: "background.default", pb: 4 } }}
        >
          <BackofficeTabs />
          <Box
            sx={{ borderBottom: "1px solid", borderColor: "divider", py: 1 }}
          >
            <Container>
              <Breadcrumbs>
                <Typography
                  color="text.primary"
                  sx={{ cursor: "pointer" }}
                  onClick={() => setTransactionsOpen(false)}
                >
                  Ledger Summary
                </Typography>
                <Typography>
                  {show === "mtf"
                    ? "MTF"
                    : show === "normal"
                    ? "Ledger"
                    : "All"}{" "}
                  Transactions
                </Typography>
              </Breadcrumbs>
            </Container>
          </Box>
          <Container>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                my: 4,
              }}
            >
              <Typography variant="h2">
                {show === "mtf" ? "MTF" : show === "normal" ? "Ledger" : "All"}{" "}
                Transactions
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                <IconButton
                  sx={{
                    p: 1,
                    borderRadius: "4px",
                    ...(selectedView === "grid" && {
                      color: "text.primary",
                      backgroundColor: "background.light",
                    }),
                  }}
                  onClick={() => setSelectedView("grid")}
                >
                  <GridView />
                </IconButton>
                <IconButton
                  sx={{
                    p: 1,
                    borderRadius: "4px",
                    ...(selectedView === "list" && {
                      color: "text.primary",
                      backgroundColor: "background.light",
                    }),
                  }}
                  onClick={() => setSelectedView("list")}
                >
                  <FormatListBulleted />
                </IconButton>
                <FilterButton onClick={() => setFiltersOpen((prev) => !prev)} />
              </Box>
            </Box>
            <Box sx={{ display: "flex", gap: 2 }}>
              <TransactionsFilters
                show={show}
                filters={filters}
                setFilters={setFilters}
                open={filtersOpen}
                onClose={() => setFiltersOpen(false)}
              />
              <Inner open={filtersOpen}>
                <Transactions
                  filters={filters}
                  show={show}
                  view={selectedView}
                  filtersOpen={filtersOpen}
                />
              </Inner>
            </Box>
          </Container>
        </Dialog>
      </Stack>
      {loading && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
          }}
        >
          <Backdrop
            open={loading}
            sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
          >
            <CircularProgress color="inherit" />
          </Backdrop>
        </Box>
      )}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleClose}
      >
        <Alert
          onClose={handleClose}
          severity={alertSeverity}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Stack>
  );
};
