import {
  Box,
  Menu,
  Stack,
  TextField,
  Button,
  Typography,
  InputAdornment,
  Divider,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { useState } from "react";
import { DatePicker, StaticDatePicker } from "@mui/x-date-pickers";
import { dateFilterConfig } from "components/StyledDateRangePicker/utils";
import { makeDateNew } from "utils/date";
import { CalendarToday } from "@mui/icons-material";

interface DateRangeDropdownProps {
  fromDate: Date;
  toDate: Date;
  setFromDate: (date: Date) => void;
  setToDate: (date: Date) => void;
}

type QuickRange = "LAST_7" | "LAST_30" | "PREV_FY" | "CURR_FY" | null;

export default function PnLDatePickerNew({
  fromDate,
  toDate,
  setFromDate,
  setToDate,
}: DateRangeDropdownProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [currentView, setCurrentView] = useState<"year" | "month" | "day">(
    "day"
  );

  const [activeQuickRange, setActiveQuickRange] = useState<QuickRange>(null);

  const open = Boolean(anchorEl);

  const financialYearArray = dateFilterConfig["Financial Year"];

  const minDateFY = financialYearArray[0]?.[1]?.dateRange?.fromDate;
  //   const maxDateFY = financialYearArray[0]?.[0]?.dateRange?.toDate;

  const quickSelectSeprator = {
    marginLeft: isMobile ? "4px" : "8px",
    marginRight: isMobile ? "4px" : "8px",
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  // ---------- Quick Actions ----------
  const last7Days = () => {
    const today = new Date();
    const start = new Date();
    start.setDate(today.getDate() - 7);
    setFromDate(start);
    setToDate(today);
    setActiveQuickRange("LAST_7");
    setAnchorEl(null);
  };

  const last30Days = () => {
    const today = new Date();
    const start = new Date();
    start.setDate(today.getDate() - 30);
    setFromDate(start);
    setToDate(today);
    setActiveQuickRange("LAST_30");
    setAnchorEl(null);
  };

  const currentFY = () => {
    const now = new Date();
    const year = now.getMonth() < 3 ? now.getFullYear() - 1 : now.getFullYear();
    setFromDate(new Date(year, 3, 1));
    // setToDate(new Date(year + 1, 2, 31));
    setToDate(now);
    setActiveQuickRange("CURR_FY");

    setAnchorEl(null);
  };

  const previousFY = () => {
    const now = new Date();
    const year =
      now.getMonth() < 3 ? now.getFullYear() - 2 : now.getFullYear() - 1;
    setFromDate(new Date(year, 3, 1));
    setToDate(new Date(year + 1, 2, 31));
    setActiveQuickRange("PREV_FY");

    setAnchorEl(null);
  };

  const getQuickButtonStyles = (key: QuickRange) => ({
    textDecoration: "none !important",
    color:
      activeQuickRange === key
        ? "#3AA29F"
        : theme.palette.mode === "dark"
        ? "#fff"
        : "#000",
    fontWeight: activeQuickRange === key ? 600 : 400,
  });

  const formatDate = (date: Date) => {
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yyyy = date.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  };

  const formattedLabel =
    fromDate && toDate ? `${formatDate(fromDate)} - ${formatDate(toDate)}` : "";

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
        <Stack spacing={2}>
          <Stack
            direction="row"
            spacing={0}
            flexWrap="wrap"
            sx={{ alignItems: "center" }}
          >
            <Button
              size="small"
              variant="text"
              sx={getQuickButtonStyles("LAST_7")}
              onClick={last7Days}
            >
              Last 7 Days
            </Button>{" "}
            <span style={quickSelectSeprator}>|</span>
            <Button
              size="small"
              variant="text"
              sx={getQuickButtonStyles("LAST_30")}
              onClick={last30Days}
            >
              Last 30 Days
            </Button>{" "}
            <span style={quickSelectSeprator}>|</span>
            <Button
              size="small"
              variant="text"
              sx={getQuickButtonStyles("PREV_FY")}
              onClick={previousFY}
            >
              Prev FY
            </Button>{" "}
            <span style={quickSelectSeprator}>|</span>
            <Button
              size="small"
              variant="text"
              sx={getQuickButtonStyles("CURR_FY")}
              onClick={currentFY}
            >
              Current FY
            </Button>
          </Stack>
          <Divider sx={{ mt: "8px !important" }} />

          {/* DATE PICKERS */}
          <Stack
            direction={isMobile ? "column" : "row"}
            spacing={0}
            sx={{
              mt: "0px !important",
            }}
          >
            {isMobile ? (
              <Stack>
                <DatePicker
                  label="From Date"
                  format="dd-MM-yyyy"
                  value={fromDate}
                  onChange={(newValue: any) => setFromDate(newValue)}
                  minDate={makeDateNew(minDateFY, "yyyy-MM-dd")}
                  maxDate={toDate}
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
                                    : "#6B6F8C",
                              }}
                            />
                          </InputAdornment>
                        ),
                      },
                    },
                    mobilePaper: {
                      sx: {
                        "& .MuiButtonBase-root.MuiButton-root": {
                          backgroundColor:
                            theme.palette.mode === "dark"
                              ? "transparent"
                              : "#fff",
                          color:
                            theme.palette.mode === "dark" ? "#fff" : "#000",
                          textDecoration: "none",
                        },
                        /* DAY */
                        "& .MuiPickersDay-root.Mui-selected": {
                          backgroundColor: "#3AA29F",
                          color: "#fff",
                        },
                        "& .MuiPickersDay-root.Mui-selected:hover": {
                          backgroundColor: "#3AA29F",
                        },

                        /* MONTH */
                        "& .MuiPickersMonth-monthButton.Mui-selected": {
                          backgroundColor: "#3AA29F",
                          color: "#fff",
                        },

                        /* YEAR */
                        "& .MuiPickersYear-yearButton.Mui-selected": {
                          backgroundColor: "#3AA29F",
                          color: "#fff",
                        },
                      },
                    },
                  }}
                />
                <DatePicker
                  label="To Date"
                  format="dd-MM-yyyy"
                  value={toDate}
                  onChange={(newValue: any) => setToDate(newValue)}
                  onAccept={() => setAnchorEl(null)}
                  minDate={fromDate || undefined}
                  maxDate={new Date()}
                  views={["year", "month", "day"]}
                  sx={{
                    mt: 2,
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
                                    : "#6B6F8C",
                              }}
                            />
                          </InputAdornment>
                        ),
                      },
                    },
                    mobilePaper: {
                      sx: {
                        "& .MuiButtonBase-root.MuiButton-root": {
                          backgroundColor:
                            theme.palette.mode === "dark"
                              ? "transparent"
                              : "#fff",
                          color:
                            theme.palette.mode === "dark" ? "#fff" : "#000",
                          textDecoration: "none",
                        },
                        /* DAY */
                        "& .MuiPickersDay-root.Mui-selected": {
                          backgroundColor: "#3AA29F",
                          color: "#fff",
                        },
                        "& .MuiPickersDay-root.Mui-selected:hover": {
                          backgroundColor: "#3AA29F",
                        },

                        /* MONTH */
                        "& .MuiPickersMonth-monthButton.Mui-selected": {
                          backgroundColor: "#3AA29F",
                          color: "#fff",
                        },

                        /* YEAR */
                        "& .MuiPickersYear-yearButton.Mui-selected": {
                          backgroundColor: "#3AA29F",
                          color: "#fff",
                        },
                      },
                    },
                  }}
                />
              </Stack>
            ) : (
              <>
                <Box sx={{ display: "block" }}>
                  {/* <Typography
                    sx={{
                      textAlign: "center",
                      background: "#3AA29F",
                      py: 0.5,
                      color: "#fff",
                      mx: 2,
                    }}
                  >
                    From
                  </Typography> */}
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
                  {/* <Typography
                    sx={{
                      textAlign: "center",
                      background: "#3AA29F",
                      py: 0.5,
                      color: "#fff",
                      mx: 2,
                    }}
                  >
                    To
                  </Typography> */}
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
          {/* <Box sx={{ textAlign: "end" }}>
            <Button
              variant="contained"
              disabled={!fromDate || !toDate}
              onClick={handleClose}
              sx={{
                width: "7rem",
                background: "#3AA29F",
                color: "#fff",
                "&:hover": {
                  background: "#3AA29F",
                  color: "#fff",
                },
                mt: "2px",
              }}
            >
              Apply
            </Button>
          </Box> */}
        </Stack>
      </Menu>
    </Box>
  );
}
