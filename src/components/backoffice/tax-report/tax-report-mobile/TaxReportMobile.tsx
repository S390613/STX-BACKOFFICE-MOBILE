import { useState } from "react";
import {
  Box,
  Button,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import Image from "next/image";
import { useSelector } from "store";
import toast from "react-hot-toast";
import styles from "./tax-report-mobile.module.css";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import DescriptionIcon from "@mui/icons-material/Description";
import { pAndLService } from "services/p&l";
import { generatePDF } from "./tax-download-pdf";
import { Loading } from "components/states/Loading";
import { Error as ErrorState } from "components/states/Error";
import { generateExcelWithExcelJS } from "./tax-download-xls";
import { PAndLApiResponse } from "types/backoffice";
import { useLongLoadingToast } from "../DynamicToast";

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

export const TaxReportMobile = () => {
  const [financialYear, setFinancialYear] = useState("");
  const [fromQuarter, setFromQuarter] = useState("");
  const [toQuarter, setToQuarter] = useState("");
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const theme = useTheme();

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const { party } = useSelector((state) => state.auth);
  const authToken = useSelector((state) => state.auth.AuthToken);
  const secureToken = useSelector((state) => state.auth.SecureToken);
  const Platform = useSelector((state) => state.auth.Platform);

  const { data, isLoading, isError } = pAndLService.usePAndLDateQuery();

  useLongLoadingToast(loading);

  function getFinancialYears(data: any) {
    if (!data) return [];
    return data?.map(({ sdtcur, ldtcur }: any) => {
      const startYear = new Date(sdtcur).getFullYear();
      const endYear = new Date(ldtcur).getFullYear();
      return `${startYear}-${endYear}`;
    });
  }

  const financialYears = getFinancialYears(data?.data);

  const getQuarterStartDate = (finYear: string, quarter: string) => {
    const [startYearStr, endYearStr] = finYear.split("-");
    const startYear = parseInt(startYearStr);
    const endYear = parseInt(endYearStr);

    switch (quarter) {
      case "Q1":
        return `${startYear}-04-01`;
      case "Q2":
        return `${startYear}-07-01`;
      case "Q3":
        return `${startYear}-10-01`;
      case "Q4":
        return `${endYear}-01-01`; // Jan of next calendar year
      default:
        return "";
    }
  };

  const getQuarterEndDate = (finYear: string, quarter: string) => {
    const [startYearStr, endYearStr] = finYear.split("-");
    const startYear = parseInt(startYearStr);
    const endYear = parseInt(endYearStr);

    switch (quarter) {
      case "Q1":
        return `${startYear}-06-30`;
      case "Q2":
        return `${startYear}-09-30`;
      case "Q3":
        return `${startYear}-12-31`;
      case "Q4":
        return `${endYear}-03-31`; // Mar of next calendar year
      default:
        return "";
    }
  };

  const getQuarterStartDateLabel = (quarter: string, finYear: string) => {
    if (!finYear) return quarter;
    const [startYearStr, endYearStr] = finYear.split("-");
    const startYear = parseInt(startYearStr);
    const endYear = parseInt(endYearStr);

    let label = "";
    let date = "";

    switch (quarter) {
      case "Q1":
        label = "Q1";
        date = `01/04/${startYear}`;
        break;
      case "Q2":
        label = "Q2";
        date = `01/07/${startYear}`;
        break;
      case "Q3":
        label = "Q3";
        date = `01/10/${startYear}`;
        break;
      case "Q4":
        label = "Q4";
        date = `01/01/${endYear}`;
        break;
      default:
        return quarter;
    }

    return (
      <Box
        component="span"
        sx={{ display: "flex", gap: 1, alignItems: "center" }}
      >
        <span>{label} —</span>
        <span style={{ color: "gray", fontWeight: 500, fontSize: "12px" }}>
          {date}
        </span>
      </Box>
    );
  };

  const getQuarterEndDateLabel = (quarter: string, finYear: string) => {
    if (!finYear) return quarter;
    const [startYearStr, endYearStr] = finYear.split("-");
    const startYear = parseInt(startYearStr);
    const endYear = parseInt(endYearStr);

    let label = "";
    let date = "";

    switch (quarter) {
      case "Q1":
        label = "Q1";
        date = `30/06/${startYear}`;
        break;
      case "Q2":
        label = "Q2";
        date = `30/09/${startYear}`;
        break;
      case "Q3":
        label = "Q3";
        date = `31/12/${startYear}`;
        break;
      case "Q4":
        label = "Q4";
        date = `31/03/${endYear}`;
        break;
      default:
        return quarter;
    }

    return (
      <Box
        component="span"
        sx={{ display: "flex", gap: 1, alignItems: "center" }}
      >
        <span>{label} —</span>
        <span style={{ color: "gray", fontWeight: 500, fontSize: "12px" }}>
          {date}
        </span>
      </Box>
    );
  };

  async function fetchReportData(
    party: string,
    fromDate: string,
    toDate: string
  ): Promise<PAndLApiResponse> {
    const url = `${process.env.NEXT_PUBLIC_PANDL_REPORT_SERVICE_URL}/api/portfolio/pnl-fo`;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (authToken) headers.authtoken = authToken;
    else if (secureToken) headers.securetoken = secureToken;
    if (Platform) headers.platform = Platform;

    const options = {
      method: "POST",
      headers,
      body: JSON.stringify({
        party_code: party,
        from_date: fromDate,
        to_date: toDate,
      }),
    };

    const res = await fetch(url, options);
    if (!res.ok) throw new Error("Failed to fetch report");
    return res.json();
  }

  const isInputValid =
    financialYear &&
    fromQuarter &&
    toQuarter &&
    quarters.indexOf(fromQuarter) <= quarters.indexOf(toQuarter);

  const downloadXlsReport = async () => {
    if (!isInputValid) {
      toast.error("Please select valid financial year and quarters.");
      return;
    }
    setLoading(true);
    try {
      const fromDate = getQuarterStartDate(financialYear, fromQuarter);
      const toDate = getQuarterEndDate(financialYear, toQuarter);

      const data = await fetchReportData(party, fromDate, toDate);
      await generateExcelWithExcelJS(data, fromDate, toDate, party);
    } catch (error) {
      toast.error("Something went wrong while generating Excel.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const downloadTaxReport = async () => {
    if (!isInputValid) {
      toast.error("Please select valid financial year and quarters.");
      return;
    }
    setLoading(true);
    try {
      const fromDate = getQuarterStartDate(financialYear, fromQuarter);
      const toDate = getQuarterEndDate(financialYear, toQuarter);

      const data = await fetchReportData(party, fromDate, toDate);
      generatePDF(data, fromDate, toDate, party);
    } catch (error) {
      toast.error("Something went wrong while generating PDF.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const DrawerList = (
    <Box
      sx={{ width: "100%" }}
      role="presentation"
      onClick={toggleDrawer(false)}
    >
      <List sx={{ listStyle: "none", padding: 0, margin: 0 }}>
        <ListItem disablePadding sx={{ textDecoration: "none" }}>
          <ListItemButton onClick={downloadTaxReport}>
            <ListItemIcon sx={{ color: "red" }}>
              <PictureAsPdfIcon />
            </ListItemIcon>
            <ListItemText primary="Download as PDF" />{" "}
          </ListItemButton>
        </ListItem>
      </List>
      <Divider />
      <List sx={{ listStyle: "none", padding: 0, margin: 0 }}>
        <ListItem disablePadding onClick={downloadXlsReport}>
          <ListItemButton>
            <ListItemIcon sx={{ color: "green" }}>
              <DescriptionIcon />
            </ListItemIcon>
            <ListItemText>Download as XLS</ListItemText>
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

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

      <Box sx={{ mt: 4 }}>
        <TextField
          variant="outlined"
          id="outlined-select-year"
          select
          label="Financial Year"
          value={financialYear}
          onChange={(e) => setFinancialYear(e.target.value)}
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
            {quarters.map((q) => (
              <MenuItem key={q} value={q}>
                {getQuarterStartDateLabel(q, financialYear)}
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
            {quarters.map((q) => (
              <MenuItem key={q} value={q}>
                {getQuarterEndDateLabel(q, financialYear)}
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
        onClick={toggleDrawer(true)}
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
              theme.palette.mode === "dark" ? "#3AA29F" : "#bcbdbeff",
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
      <Drawer
        open={open}
        onClose={toggleDrawer(false)}
        anchor="bottom"
        PaperProps={{
          sx: { borderRadius: "8px 8px 0px 0px" },
        }}
      >
        {DrawerList}
      </Drawer>
    </Box>
  );
};
