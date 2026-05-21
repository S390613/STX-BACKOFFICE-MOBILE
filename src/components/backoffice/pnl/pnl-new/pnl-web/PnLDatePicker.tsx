import React, { useMemo, useState } from "react";
import {
  Box,
  Menu,
  Typography,
  Stack,
  Divider,
  ButtonBase,
  TextField,
  InputAdornment,
  MenuItem,
  useTheme,
} from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { format } from "date-fns";
import { StyledDatePicker } from "components/StyledDatePicker";
import {
  getFinancialYears,
  getQuarterEndDate,
  getQuarterEndDateLabel,
  getQuarterStartDate,
  getQuarterStartDateLabel,
} from "utils/helperFunctions";
import { Loading } from "components/states/Loading";
import { Error as ErrorState } from "components/states/Error";
import toast from "react-hot-toast";
import { pAndLService } from "services/p&l";
import { useSelector } from "store";

interface DateRangeDropdownProps {
  fromDate: Date;
  toDate: Date;
  setFromDate: (date: Date) => void;
  setToDate: (date: Date) => void;
}

const quarters = ["Q1", "Q2", "Q3", "Q4"];

export default function PnLDatePicker({
  fromDate,
  toDate,
  setFromDate,
  setToDate,
}: DateRangeDropdownProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [financialYear, setFinancialYear] = useState("");
  const [fromQuarter, setFromQuarter] = useState("");
  const [toQuarter, setToQuarter] = useState("");
  const [tempFromDate, setTempFromDate] = useState<Date>(fromDate);
  const [tempToDate, setTempToDate] = useState<Date>(toDate);
  const party = useSelector((state) => state.auth.party);
  const theme = useTheme();
  const open = Boolean(anchorEl);
  const today = new Date();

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

  const clampDate = (date: Date) => {
    return date > today ? today : date;
  };

  const handleFromQuarterChange = (q: string, financialYear: string) => {
    setFromQuarter(q);
    if (q && financialYear) {
      const start = getQuarterStartDate(financialYear, q);
      const startDate = new Date(`${start}T00:00:00`);
      setTempFromDate(clampDate(startDate));
    }
  };

  const handleToQuarterChange = (q: string, financialYear: string) => {
    setToQuarter(q);
    if (financialYear && q) {
      const end = getQuarterEndDate(financialYear, q);
      const endDate = new Date(`${end}T00:00:00`);
      setTempToDate(clampDate(endDate));
    }
  };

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

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setTempFromDate(fromDate);
    setTempToDate(toDate);
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  const isSameOrBefore = (date1: Date, date2: Date) => {
    return (
      date1.getFullYear() < date2.getFullYear() ||
      (date1.getFullYear() === date2.getFullYear() &&
        (date1.getMonth() < date2.getMonth() ||
          (date1.getMonth() === date2.getMonth() &&
            date1.getDate() <= date2.getDate())))
    );
  };

  const handleApply = () => {
    if (!isSameOrBefore(tempFromDate, tempToDate)) {
      toast.error("From Date should not be after To Date");
      return;
    }

    handleClose();
    setFromDate(tempFromDate);
    setToDate(tempToDate);
  };

  const formattedLabel = `${format(fromDate, "dd-MM-yyyy")} ~ ${format(
    toDate,
    "dd-MM-yyyy",
  )}`;

  return (
    <Box>
      <TextField
        label="Date Range"
        value={formattedLabel || "Select Date Range"}
        fullWidth
        size="medium"
        onClick={handleClick}
        InputProps={{
          readOnly: true,
          endAdornment: (
            <InputAdornment position="end">
              <CalendarMonthIcon sx={{ color: "#6B6F8C" }} />
            </InputAdornment>
          ),
        }}
        InputLabelProps={{
          shrink: true,
        }}
        sx={{
          "& .MuiInputBase-root": {
            cursor: "pointer",
            paddingRight: "8px",
            height: "48px",
            minWidth: "220px",
          },
        }}
      />

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              p: 2,
              width: { xs: "100%", sm: 300 },
              overflow: "visible",
              filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.1))",
              mt: 1.5,
              "&::before": {
                content: '""',
                display: "block",
                position: "absolute",
                top: 0,
                left: 15,
                width: 10,
                height: 10,
                bgcolor: "background.paper",
                transform: "translateY(-50%) rotate(45deg)",
                zIndex: 0,
              },
            },
          },
        }}
      >
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 500 }}>
          Select by Quarters
        </Typography>

        <Stack spacing={2}>
          <TextField
            variant="outlined"
            id="outlined-select-year"
            select
            label="Financial Year"
            value={financialYear}
            onChange={(e) => {
              const value = e.target.value;
              setFinancialYear(value);
              handleFromQuarterChange("Q1", value);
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
                return handleToQuarterChange("Q4", value);
              }
              if (startYear === currentYear) {
                return handleToQuarterChange(currentQuarter, value);
              }
              handleToQuarterChange(currentQuarter, value);
            }}
            fullWidth
            size="small"
            sx={{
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
            onChange={(e) => {
              handleFromQuarterChange(e.target.value, financialYear);
            }}
            fullWidth
            size="small"
            sx={{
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
            onChange={(e) =>
              handleToQuarterChange(e.target.value, financialYear)
            }
            fullWidth
            size="small"
            sx={{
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
        </Stack>

        <Divider sx={{ mb: 1, mt: 1.5 }} />

        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 500 }}>
          Custom Range
        </Typography>

        <Stack spacing={2}>
          <StyledDatePicker
            label="From Date"
            format="dd-MM-yyyy"
            value={tempFromDate}
            maxDate={tempToDate || new Date()}
            onChange={(val: Date | null) => val && setTempFromDate(val)}
          />
          <StyledDatePicker
            label="To Date"
            format="dd-MM-yyyy"
            value={tempToDate}
            minDate={tempFromDate}
            maxDate={new Date()}
            onChange={(val: Date | null) => val && setTempToDate(val)}
          />
        </Stack>

        <ButtonBase
          onClick={handleApply}
          sx={{
            mt: 2,
            width: "100%",
            height: 40,
            borderRadius: 1,
            backgroundColor: "#3AA29F",
            color: "#fff",
            textAlign: "center",
            fontWeight: 500,
            "&:hover": { backgroundColor: "#329688" },
          }}
        >
          Apply
        </ButtonBase>
      </Menu>
    </Box>
  );
}
