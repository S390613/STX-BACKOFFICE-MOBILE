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

export default function DateRangePickerNew({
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

  const open = Boolean(anchorEl);

  const quickSelectButtonStyles = {
    textDecoration: "none !important",
    color:
      theme.palette.mode === "dark" ? "#fff !important" : "#000 !important",
  };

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
    setAnchorEl(null);
  };

  const last30Days = () => {
    const today = new Date();
    const start = new Date();
    start.setDate(today.getDate() - 30);
    setFromDate(start);
    setToDate(today);
    setAnchorEl(null);
  };

  const currentFY = () => {
    const now = new Date();
    const year = now.getMonth() < 3 ? now.getFullYear() - 1 : now.getFullYear();
    setFromDate(new Date(year, 3, 1));
    // setToDate(new Date(year + 1, 2, 31));
    setToDate(now);
    setAnchorEl(null);
  };

  const previousFY = () => {
    const now = new Date();
    const year =
      now.getMonth() < 3 ? now.getFullYear() - 2 : now.getFullYear() - 1;
    setFromDate(new Date(year, 3, 1));
    setToDate(new Date(year + 1, 2, 31));
    setAnchorEl(null);
  };

  const formattedLabel =
    fromDate && toDate
      ? `${fromDate.toLocaleDateString()} - ${toDate.toLocaleDateString()}`
      : "";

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
              overflow: "auto",
              filter:
                theme.palette.mode === "dark"
                  ? "drop-shadow(0px 2px 8px rgba(255, 255, 255, 0.1))"
                  : "drop-shadow(0px 2px 8px rgba(255, 255, 255, 0.1))",
              mt: 1.5,
              "&::before": {
                content: '""',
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
              sx={quickSelectButtonStyles}
              onClick={last7Days}
            >
              Last 7 Days
            </Button>{" "}
            <span style={quickSelectSeprator}>|</span>
            <Button
              size="small"
              variant="text"
              sx={quickSelectButtonStyles}
              onClick={last30Days}
            >
              Last 30 Days
            </Button>{" "}
            <span style={quickSelectSeprator}>|</span>
            <Button
              size="small"
              variant="text"
              sx={quickSelectButtonStyles}
              onClick={previousFY}
            >
              Prev FY
            </Button>{" "}
            <span style={quickSelectSeprator}>|</span>
            <Button
              size="small"
              variant="text"
              sx={quickSelectButtonStyles}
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
