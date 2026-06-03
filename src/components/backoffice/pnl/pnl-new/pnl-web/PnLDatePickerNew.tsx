import {
  Box,
  Menu,
  Stack,
  TextField,
  Button,
  InputAdornment,
  Divider,
  useTheme,
  useMediaQuery,
  Dialog,
  DialogContent,
  Typography,
  IconButton,
} from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import React, { useState } from "react";
import { DatePicker, StaticDatePicker } from "@mui/x-date-pickers";
import { dateFilterConfig } from "components/StyledDateRangePicker/utils";
import { makeDateNew } from "utils/date";
import { CalendarToday } from "@mui/icons-material";
import CloseIcon from "@mui/icons-material/Close";
import WatchLaterOutlinedIcon from "@mui/icons-material/WatchLaterOutlined";
import { sub } from "date-fns";

interface DateRangeDropdownProps {
  fromDate: Date;
  toDate: Date;
  setFromDate: (date: Date) => void;
  setToDate: (date: Date) => void;
}

export default function PnLDatePickerNew({
  fromDate,
  toDate,
  setFromDate,
  setToDate,
}: DateRangeDropdownProps) {
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [tempFromDate, setTempFromDate] = useState<Date>(new Date());
  const [tempToDate, setTempToDate] = useState<Date>(new Date());
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [activeQuickRange, setActiveQuickRange] = useState<string>("");
  const [currentView, setCurrentView] = useState<"year" | "month" | "day">(
    "day",
  );
  const open = Boolean(anchorEl);

  const financialYearArray = dateFilterConfig["Financial Year"];
  const minDateFY = financialYearArray[0]?.[1]?.dateRange?.fromDate;

  const quickSelectSeprator = {
    marginLeft: isMobile ? "4px" : "4px",
    marginRight: isMobile ? "4px" : "4px",
  };

  const getQuickButtonStyles = (key: string) => ({
    textDecoration: "none !important",
    fontSize: isMobile ? "12px" : "13px",
    color:
      activeQuickRange === key
        ? isMobile
          ? "#0CA750"
          : "#3AA29F"
        : theme.palette.mode === "dark"
          ? "#fff"
          : isMobile
            ? "#71797E"
            : "#000",
    border: isMobile
      ? activeQuickRange === key
        ? "1px solid #0CA750 !important"
        : "1px solid #EDF1FE"
      : "none",
    fontWeight: activeQuickRange === key ? 600 : 400,
    mr: isMobile ? 1 : "0px",
    mb: isMobile ? 1 : "0px",
  });

  const formatDate = (date: Date) => {
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yyyy = date.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  };

  const formattedLabel =
    fromDate && toDate ? `${formatDate(fromDate)} - ${formatDate(toDate)}` : "";

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleApplyMobile = () => {
    setFromDate(tempFromDate);
    setToDate(tempToDate);
    handleClose();
  };

  const handleFinancialYear = (fy: any) => () => {
    const today = new Date();
    const from = new Date(fy.dateRange.fromDate);
    let to = new Date(fy.dateRange.toDate);

    if (to > today) {
      to = today;
    }

    if (isMobile) {
      setTempFromDate(from);
      setTempToDate(to);
    } else {
      setFromDate(from);
      setToDate(to);
      handleClose();
    }
    setActiveQuickRange(fy);
  };

  const applyDateRange = (start: Date, end: Date, key: string) => {
    if (isMobile) {
      setTempFromDate(start);
      setTempToDate(end);
    } else {
      setFromDate(start);
      setToDate(end);
      handleClose();
    }

    setActiveQuickRange(key);
  };

  const getLastDays = (days: number) => {
    const today = new Date();
    const start = new Date();
    start.setDate(today.getDate() - days);
    return { start, end: today };
  };

  const getCurrentFY = () => {
    const now = new Date();
    const year = now.getMonth() < 3 ? now.getFullYear() - 1 : now.getFullYear();
    return {
      start: new Date(year, 3, 1),
      end: now,
    };
  };

  const getPreviousFY = () => {
    const now = new Date();
    const year =
      now.getMonth() < 3 ? now.getFullYear() - 2 : now.getFullYear() - 1;

    return {
      start: new Date(year, 3, 1),
      end: new Date(year + 1, 2, 31),
    };
  };

  const quickDaysOptions = [
    {
      key: "LAST_7",
      label: "Week",
      onClick: () => {
        const { start, end } = getLastDays(7);
        applyDateRange(start, end, "LAST_7");
      },
    },
    {
      key: "LAST_15",
      label: "15 Days",
      onClick: () => {
        const { start, end } = getLastDays(15);
        applyDateRange(start, end, "LAST_15");
      },
    },
    {
      key: "LAST_30",
      label: "1 Month",
      onClick: () => {
        const { start, end } = getLastDays(30);
        applyDateRange(start, end, "LAST_30");
      },
    },
    {
      key: "PREV_90",
      label: "3 Month",
      onClick: () => {
        const { start, end } = getLastDays(90);
        applyDateRange(start, end, "PREV_90");
      },
    },
    {
      key: "PREV_180",
      label: "6 Month",
      onClick: () => {
        const { start, end } = getLastDays(180);
        applyDateRange(start, end, "PREV_180");
      },
    },
    {
      key: "PREV_FY",
      label: "Year",
      onClick: () => {
        const { start, end } = getPreviousFY();
        applyDateRange(start, end, "PREV_FY");
      },
    },
    {
      key: "CURR_FY",
      label: "Year Till Date",
      onClick: () => {
        const { start, end } = getCurrentFY();
        applyDateRange(start, end, "CURR_FY");
      },
    },
  ];

  const getFinancialYear = (date = new Date()) => {
    return date.getMonth() < 3 ? date.getFullYear() - 1 : date.getFullYear();
  };

  const getQuarterRanges = () => {
    const fy = getFinancialYear();
    const today = new Date();

    const currentYear = String(fy % 100).padStart(2, "0");
    const nextYear = String((fy % 100) + 1).padStart(2, "0");

    const quarters = [
      {
        key: "Q1",
        label: `Q1 FY${currentYear}`,
        start: new Date(fy, 3, 1),
        end: new Date(fy, 5, 30),
      },
      {
        key: "Q2",
        label: `Q2 FY${currentYear}`,
        start: new Date(fy, 6, 1),
        end: new Date(fy, 8, 30),
      },
      {
        key: "Q3",
        label: `Q3 FY${currentYear}`,
        start: new Date(fy, 9, 1),
        end: new Date(fy, 11, 31),
      },
      {
        key: "Q4",
        label: `Q4 FY${nextYear}`,
        start: new Date(fy + 1, 0, 1),
        end: new Date(fy + 1, 2, 31),
      },
    ];

    return quarters.filter((q) => q.start <= today);
  };

  const createQuarterHandlers = () => {
    return getQuarterRanges().map((q) => ({
      key: q.key,
      label: q.label,
      onClick: () => {
        const today = new Date();
        const end = q.end > today ? today : q.end;

        applyDateRange(q.start, end, q.key);
      },
    }));
  };

  const quickQuarterOptions = createQuarterHandlers();

  /* ----------- SHARED CONTENT ----------- */

  const pickerContent = (
    <Stack spacing={isMobile ? 1 : 2}>
      {isMobile && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "start",
            alignItems: "center",
          }}
        >
          <WatchLaterOutlinedIcon sx={{ fontSize: "18px" }} /> &nbsp;
          <Typography
            sx={{
              fontWeight: 500,
              color: dark ? "#fff" : "#000",
            }}
          >
            Financial Year
          </Typography>
        </Box>
      )}
      {isMobile && (
        <Stack direction="row" spacing={0} flexWrap="wrap" alignItems="center">
          {dateFilterConfig?.["Financial Year"][0]?.map(
            (fy: any, i: number) => (
              <Button
                key={i}
                size="small"
                variant={"outlined"}
                sx={getQuickButtonStyles(fy)}
                onClick={handleFinancialYear(fy)}
              >
                {fy.label}
              </Button>
            ),
          )}
        </Stack>
      )}

      {isMobile && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "start",
            alignItems: "center",
          }}
        >
          <WatchLaterOutlinedIcon sx={{ fontSize: "18px" }} /> &nbsp;
          <Typography
            sx={{
              fontWeight: 500,
              color: dark ? "#fff" : "#000",
            }}
          >
            Frequently Used Time Period
          </Typography>
        </Box>
      )}
      <Stack direction="row" spacing={0} flexWrap="wrap" alignItems="center">
        {quickDaysOptions.map((item, index) => (
          <React.Fragment key={item.key}>
            <Button
              size="small"
              variant={isMobile ? "outlined" : "text"}
              sx={getQuickButtonStyles(item.key)}
              onClick={item.onClick}
            >
              {item.label}
            </Button>

            {/* Separator */}
            {!isMobile && index !== quickDaysOptions.length - 1 && (
              <span style={quickSelectSeprator}>|</span>
            )}
          </React.Fragment>
        ))}
      </Stack>

      {!isMobile && <Divider sx={{ marginTop: "8px !important" }} />}

      {isMobile && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "start",
            alignItems: "center",
          }}
        >
          <WatchLaterOutlinedIcon sx={{ fontSize: "18px" }} /> &nbsp;
          <Typography
            sx={{
              fontWeight: 500,
              color: dark ? "#fff" : "#000",
            }}
          >
            Recent Quarter
          </Typography>
        </Box>
      )}
      {isMobile && (
        <Stack direction="row" flexWrap="wrap" alignItems="center">
          {quickQuarterOptions.map((item, index) => (
            <React.Fragment key={item.key}>
              <Button
                size="small"
                variant={isMobile ? "outlined" : "text"}
                sx={getQuickButtonStyles(item.key)}
                onClick={item.onClick}
              >
                {item.label}
              </Button>

              {!isMobile && index < quickQuarterOptions.length - 1 && (
                <Box component="span" sx={quickSelectSeprator}>
                  |
                </Box>
              )}
            </React.Fragment>
          ))}
        </Stack>
      )}

      {isMobile && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "start",
            alignItems: "center",
          }}
        >
          <WatchLaterOutlinedIcon sx={{ fontSize: "18px" }} /> &nbsp;
          <Typography
            sx={{
              fontWeight: 500,
              color: dark ? "#fff" : "#191919",
            }}
          >
            Custom
          </Typography>
        </Box>
      )}
      <Stack
        direction={isMobile ? "column" : "row"}
        sx={{ marginTop: "8px !important" }}
      >
        {isMobile ? (
          <>
            <Box
              // direction={"row"}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <DatePicker
                label="From Date"
                format="dd-MM-yyyy"
                value={tempFromDate}
                onChange={(newValue: any) => setTempFromDate(newValue)}
                minDate={makeDateNew(minDateFY, "yyyy-MM-dd")}
                maxDate={tempToDate}
                views={["year", "month", "day"]}
                sx={{
                  mt: 1.5,
                }}
                slotProps={{
                  dialog: {
                    sx: {
                      zIndex: "1501 !important",
                    },
                  },
                  field: {
                    InputProps: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <CalendarToday
                            fontSize="small"
                            sx={{
                              color:
                                theme.palette.mode === "dark"
                                  ? "#fff"
                                  : isMobile
                                    ? "#71797E"
                                    : "#6B6F8C",
                            }}
                          />
                        </InputAdornment>
                      ),
                    },
                  },
                  mobilePaper: {
                    sx: {
                      /* Remove ripple / transitions (prevents blue flash) */
                      "& .MuiButtonBase-root": {
                        transition: "none",
                      },

                      /* DAY */
                      "& .MuiPickersDay-root": {
                        "&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible":
                          {
                            backgroundColor: "#0CA750 !important",
                            color: "#fff !important",
                          },
                        "&:focus, &:active": {
                          backgroundColor: "#0CA750 !important",
                        },
                      },

                      /* MONTH */
                      "& .MuiPickersMonth-monthButton": {
                        "&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible":
                          {
                            backgroundColor: "#0CA750 !important",
                            color: "#fff !important",
                          },
                      },

                      /* YEAR */
                      "& .MuiPickersYear-yearButton": {
                        "&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible":
                          {
                            backgroundColor: "#0CA750 !important",
                            color: "#fff !important",
                          },
                      },

                      /* Buttons (Apply / Cancel etc.) */
                      "& .MuiButtonBase-root.MuiButton-root": {
                        backgroundColor:
                          theme.palette.mode === "dark"
                            ? "transparent"
                            : "#fff",
                        color: theme.palette.mode === "dark" ? "#fff" : "#000",
                        textDecoration: "none",
                        boxShadow: "none",
                      },
                    },
                  },
                }}
              />
              &nbsp; &nbsp;
              <DatePicker
                label="To Date"
                format="dd-MM-yyyy"
                value={tempToDate}
                onChange={(newValue: any) => setTempToDate(newValue)}
                // onAccept={() => (isMobile ? "" : setAnchorEl(null))}
                minDate={tempFromDate || undefined}
                maxDate={new Date()}
                views={["year", "month", "day"]}
                sx={{
                  mt: 1.5,
                }}
                slotProps={{
                  dialog: {
                    sx: {
                      zIndex: "1501 !important",
                    },
                  },
                  field: {
                    InputProps: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <CalendarToday
                            fontSize="small"
                            sx={{
                              color:
                                theme.palette.mode === "dark"
                                  ? "#fff"
                                  : isMobile
                                    ? "#71797E"
                                    : "#6B6F8C",
                            }}
                          />
                        </InputAdornment>
                      ),
                    },
                  },
                  mobilePaper: {
                    sx: {
                      /* Remove ripple / transitions (prevents blue flash) */
                      "& .MuiButtonBase-root": {
                        transition: "none",
                      },

                      /* DAY */
                      "& .MuiPickersDay-root": {
                        "&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible":
                          {
                            backgroundColor: "#0CA750 !important",
                            color: "#fff !important",
                          },
                        "&:focus, &:active": {
                          backgroundColor: "#0CA750 !important",
                        },
                      },

                      /* MONTH */
                      "& .MuiPickersMonth-monthButton": {
                        "&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible":
                          {
                            backgroundColor: "#0CA750 !important",
                            color: "#fff !important",
                          },
                      },

                      /* YEAR */
                      "& .MuiPickersYear-yearButton": {
                        "&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible":
                          {
                            backgroundColor: "#0CA750 !important",
                            color: "#fff !important",
                          },
                      },

                      /* Buttons (Apply / Cancel etc.) */
                      "& .MuiButtonBase-root.MuiButton-root": {
                        backgroundColor:
                          theme.palette.mode === "dark"
                            ? "transparent"
                            : "#fff",
                        color: theme.palette.mode === "dark" ? "#fff" : "#000",
                        textDecoration: "none",
                        boxShadow: "none",
                      },
                    },
                  },
                }}
              />
            </Box>
            <Stack>
              {isMobile && (
                <Button
                  variant="contained"
                  sx={{
                    mt: 2,
                    background: "#0CA750",
                    padding: 1,
                    "&:hover": {
                      backgroundColor: "#0CA750",
                    },

                    "&:active": {
                      backgroundColor: "#0CA750",
                    },

                    "&:focus": {
                      backgroundColor: "#0CA750",
                    },
                  }}
                  onClick={handleApplyMobile}
                >
                  Apply
                </Button>
              )}

              {isMobile && (
                <Button
                  variant="text"
                  sx={{
                    padding: 1,
                    color: "#0CA750",
                    textDecoration: "none",
                    outline: "none",
                    border: "none",
                    "&:focus": {
                      outline: "none",
                      textDecoration: "none",
                    },
                    "&:active": {
                      boxShadow: "none",
                      textDecoration: "none",
                    },
                    "&:focus-visible": {
                      outline: "none",
                      textDecoration: "none",
                    },
                  }}
                  onClick={() => {
                    setFromDate(sub(new Date(), { months: 1 }));
                    setToDate(new Date());
                    setTempFromDate(sub(new Date(), { months: 1 }));
                    setTempToDate(new Date());
                    setActiveQuickRange("");
                    handleClose();
                  }}
                >
                  Reset
                </Button>
              )}
            </Stack>
          </>
        ) : (
          <>
            <Box sx={{ display: "block" }}>
              <StaticDatePicker
                displayStaticWrapperAs="desktop"
                value={fromDate}
                onChange={(newValue: any) => setFromDate(newValue)}
                minDate={makeDateNew(minDateFY, "yyyy-MM-dd")}
                maxDate={toDate}
                slotProps={{
                  actionBar: { actions: [] },
                }}
                views={["year", "month", "day"]}
                sx={{
                  maxHeight: "325px",

                  /* DAY */
                  "& .MuiPickersDay-root.Mui-selected": {
                    backgroundColor: "#3AA29F !important",
                    color: "#fff !important",
                  },

                  "& .MuiPickersDay-root.Mui-selected:hover": {
                    backgroundColor: "#3AA29F !important",
                  },

                  /* MONTH */
                  "& .MuiPickersMonth-monthButton.Mui-selected": {
                    backgroundColor: "#3AA29F !important",
                    color: "#fff !important",
                  },

                  /* YEAR */
                  "& .MuiPickersYear-yearButton.Mui-selected": {
                    backgroundColor: "#3AA29F !important",
                    color: "#fff !important",
                  },
                }}
              />
            </Box>
            <Box sx={{ display: "block" }}>
              <StaticDatePicker
                displayStaticWrapperAs="desktop"
                value={toDate}
                onViewChange={(view) => setCurrentView(view)}
                onChange={(newValue: any) => {
                  setToDate(newValue);
                  if (currentView === "day") {
                    setAnchorEl(null);
                  }
                }}
                minDate={fromDate || undefined}
                maxDate={new Date()}
                views={["year", "month", "day"]}
                slotProps={{
                  actionBar: { actions: [] },
                }}
                sx={{
                  maxHeight: "325px",
                  /* DAY */
                  "& .MuiPickersDay-root.Mui-selected": {
                    backgroundColor: "#3AA29F !important",
                    color: "#fff !important",
                  },

                  "& .MuiPickersDay-root.Mui-selected:hover": {
                    backgroundColor: "#3AA29F !important",
                  },

                  /* MONTH */
                  "& .MuiPickersMonth-monthButton.Mui-selected": {
                    backgroundColor: "#3AA29F !important",
                    color: "#fff !important",
                  },

                  /* YEAR */
                  "& .MuiPickersYear-yearButton.Mui-selected": {
                    backgroundColor: "#3AA29F !important",
                    color: "#fff !important",
                  },
                }}
              />
            </Box>
          </>
        )}
      </Stack>
    </Stack>
  );

  return (
    <Box>
      {isMobile ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: dark ? "#191927" : "#F7F7F7",
            border: "1px solid #EDEFF2",
            p: 1.5,
            borderRadius: 2,
          }}
          onClick={handleClick}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "left",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                background: dark ? "#191927" : "#FFFFFF",
                padding: "4px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 2,
              }}
            >
              <CalendarMonthIcon
                sx={{
                  color: "#0CA750",
                }}
              />
            </Box>
            <Box
              sx={{
                ml: 1.5,
              }}
            >
              <Typography
                sx={{
                  color: dark ? "#fff" : "#616161",
                  fontSize: "12px",
                  fontWeight: 400,
                }}
              >
                Profit & Loss Summary for
              </Typography>
              <Typography
                sx={{ color: "#0CA750", fontSize: "14px", fontWeight: 500 }}
              >
                {formattedLabel}
              </Typography>
            </Box>
          </Box>
          <Box>
            <ArrowForwardIosIcon
              sx={{
                color: dark ? "#fff" : "#616161",
                fontSize: "14px",
              }}
            />
          </Box>
        </Box>
      ) : (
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
                <CalendarMonthIcon
                  sx={{
                    color: theme.palette.mode === "dark" ? "#fff" : "#6B6F8C",
                  }}
                />
              </InputAdornment>
            ),
          }}
          InputLabelProps={{ shrink: true }}
          sx={{
            "& .MuiInputBase-root": {
              cursor: "pointer",
              height: "48px",
              minWidth: "228px",
            },
          }}
        />
      )}

      {isMobile ? (
        <Dialog
          open={open}
          onClose={handleClose}
          fullWidth
          maxWidth="sm"
          sx={{
            "& .MuiPaper-root": {
              border: "none",
              // boxShadow: "none",
            },
          }}
        >
          <Box
            sx={{
              backgroundColor: "#484848",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              py: 1.5,
              px: 2,
            }}
          >
            <Box sx={{ color: "#fff" }}>
              <Typography sx={{ fontSize: "16px", fontWeight: "600" }}>
                Select Date Range
              </Typography>
              <Typography sx={{ fontSize: "12px", fontWeight: "400" }}>
                Choose a period for your P&L report
              </Typography>
            </Box>
            <IconButton onClick={handleClose}>
              <CloseIcon sx={{ color: "#fff" }} />
            </IconButton>
          </Box>
          <DialogContent sx={{ padding: "16px" }}>
            {pickerContent}
          </DialogContent>
        </Dialog>
      ) : (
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
                p: isMobile ? 1 : 1.5,
                overflow: "visible",
                filter:
                  theme.palette.mode === "dark"
                    ? "drop-shadow(0px 2px 8px rgba(255, 255, 255, 0.2))"
                    : "drop-shadow(0px 2px 8px rgba(0,0,0,0.15))",
                mt: 1.5,
                "&::before": {
                  content: '""',
                  display: "block",
                  position: "absolute",
                  top: 0,
                  left: 20,
                  width: 10,
                  height: 10,
                  bgcolor: "background.paper",
                  transform: "translateY(-50%) rotate(45deg)",
                },
              },
            },
          }}
        >
          {pickerContent}
        </Menu>
      )}
    </Box>
  );
}
