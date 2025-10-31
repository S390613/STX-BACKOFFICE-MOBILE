import React, { useState } from "react";
import {
  Box,
  Menu,
  Typography,
  Stack,
  Divider,
  ButtonBase,
  TextField,
  InputAdornment,
} from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { subDays, subMonths, subQuarters, subYears, format } from "date-fns";
import { StyledDatePicker } from "components/StyledDatePicker";

interface DateRangeDropdownProps {
  fromDate: Date;
  toDate: Date;
  setFromDate: (date: Date) => void;
  setToDate: (date: Date) => void;
}

export default function PnLDatePicker({
  fromDate,
  toDate,
  setFromDate,
  setToDate,
}: DateRangeDropdownProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [tempFromDate, setTempFromDate] = useState<Date>(fromDate);
  const [tempToDate, setTempToDate] = useState<Date>(toDate);
  const [selectedRange, setSelectedRange] = useState<string | null>(null);

  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setTempFromDate(fromDate);
    setTempToDate(toDate);
    setAnchorEl(event.currentTarget);
    setSelectedRange(null);
  };

  const handleClose = () => setAnchorEl(null);

  const handleQuickRange = (range: string) => {
    const today = new Date();
    let start: Date;

    switch (range) {
      case "week":
        start = subDays(today, 6);
        break;
      case "15 days":
        start = subDays(today, 14);
        break;
      case "1 month":
        start = subMonths(today, 1);
        break;
      case "3 months":
        start = subMonths(today, 3);
        break;
      case "6 months":
        start = subMonths(today, 6);
        break;
      case "quarter":
        start = subQuarters(today, 1);
        break;
      case "year":
        start = subYears(today, 1);
        break;
      default:
        start = today;
    }

    setTempFromDate(start);
    setTempToDate(today);
    setSelectedRange(range);
  };

  const handleApply = () => {
    setFromDate(tempFromDate);
    setToDate(tempToDate);
    handleClose();
  };

  const formattedLabel = `${format(fromDate, "dd-MM-yyyy")} ~ ${format(
    toDate,
    "dd-MM-yyyy"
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
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 500 }}>
          Frequently Used Time Periods
        </Typography>

        <Box display="grid" gridTemplateColumns="repeat(3, 1fr)" gap={1} mb={1}>
          {["week", "15 days", "1 month", "3 months", "6 months", "year"].map(
            (range) => (
              <ButtonBase
                key={range}
                onClick={() => handleQuickRange(range)}
                sx={{
                  width: "100%",
                  height: 32,
                  borderRadius: 1,
                  border:
                    selectedRange === range
                      ? "2px solid #3AA29F"
                      : "1px solid #EBEBEB",
                  backgroundColor: selectedRange === range ? "#E6F4F1" : "#fff",
                  fontSize: "12px",
                  textTransform: "capitalize",
                  color: "#6B6F8C",
                  "&:hover": { backgroundColor: "#F3F7FD" },
                }}
              >
                {range}
              </ButtonBase>
            )
          )}
        </Box>

        <Divider sx={{ my: 1 }} />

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
