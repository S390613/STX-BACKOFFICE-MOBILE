import { useState, useRef, useEffect } from "react";
import {
  Backdrop,
  FormControl,
  MenuItem,
  Select,
  SelectChangeEvent,
  styled,
  useTheme,
  Box,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { StyledDatePicker } from "./StyledDatePicker";
import { makeDate, makeDateNew, makeString, makeStringNew } from "utils/date";
import { sub, add } from "date-fns";
import { dateFilterConfig, SEGMENTS, TRANSACTION_TYPES } from "./utils";
import useMediaQuery from "@mui/material/useMediaQuery";
import { styled as styled2 } from "@mui/material/styles";
import { useSegment } from "contexts/GlobalState";
import Image from "next/image";

const StyledFormControl = styled(FormControl)(({ theme }) => ({
  minWidth: 210,
  borderRadius: 8,
  backgroundColor: theme.palette.mode === "light" ? "white" : "#232337",
  border: `1px solid ${theme.palette.mode === "light" ? "#E2E6EE" : "#606978"}`,
  borderWidth: "1px",
  padding: "12px 16px",
  display: "flex",
  alignItems: "flex-start",
  width: "353px",
  height: "56px",
}));

const StyledDateFilterOptions = styled(Typography)(({ theme }) => ({
  // color: theme.palette.mode === "light" ? "#767D87" : "#ABABAB",
  fontFamily: "Roboto",
  fontSize: "14px",
  fontStyle: "normal",
  fontWeight: 400,
  lineHeight: "normal",
  textAlign: "center",
  borderRadius: "4px",
  width: "90px",
  height: "36px",
  alignContent: "center",
  cursor: "pointer",
}));

const StyledDateFilter = styled(Typography)(({ theme }) => ({
  color: theme.palette.mode === "light" ? "#000" : "#FFFFFF",
  fontFamily: "Roboto",
  fontSize: "14px",
  fontStyle: "normal",
  fontWeight: 500,
  lineHeight: "normal",
}));

export const Pointy = styled("div")(({ theme }) => ({
  position: "absolute",
  top: "-10px",
  right: "15px",
  height: "20px",
  width: "20px",
  backgroundColor: theme.palette.mode === "light" ? "white" : "#20222C",
  borderTop: `${
    theme.palette.mode === "light" ? "#E2E6EE" : "#606978"
  } solid 1px`,
  borderLeft: `${
    theme.palette.mode === "light" ? "#E2E6EE" : "#606978"
  } solid 1px`,
  transform: "rotate(45deg)",
}));

export type DateRange = {
  fromDate: string;
  toDate: string;
  filterType: string;
  shortDescription?: string;
  segment?: string;
};

interface Props<T> {
  prefix?: string;
  pillLabel?: string;
  dateRange: DateRange;
  setDateRange: React.Dispatch<React.SetStateAction<DateRange>>;
}

const CustomBackdrop = styled(Backdrop)(({ theme }) => ({
  zIndex: 1300, // Ensure it appears above everything else
  background: "none",
}));

const PopupWeb = styled2("div")(({ theme }) => ({
  backgroundColor: theme.palette.mode === "light" ? "white" : "#20222C",
  border: `${theme.palette.mode === "light" ? "#E2E6EE" : "#606978"} solid 1px`,
  borderRadius: "8px",
  marginTop: "70px",
  position: "absolute",
  height: "auto",
  width: "353px",
  zIndex: 1300,
}));

const PopupMobile = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.mode === "light" ? "white" : "#20222C",
  border: `${theme.palette.mode === "light" ? "#E2E6EE" : "#606978"} solid 1px`,
  borderRadius: "12px",
  marginTop: "73px",
  position: "absolute",
  width: "100vw",
  height: "100dvh",
  boxShadow: "0px 8px 24px 0px #00000014",
  zIndex: 1300,
  padding: 0,

  "@media (max-width: 400px)": {
    width: "92vw",
    left: "0vw",
    marginTop: "68px",
  },
  "@media (min-width: 401px) and (max-width: 600px)": {
    width: "93vw",
    left: "0vw",
    marginTop: "68px",
  },
  "@media (min-width: 601px) and (max-width: 900px)": {
    width: "70vw",
    left: "15vw",
    marginTop: "70px",
  },
}));

const DEFAULT_FILTER = {
  fromDate: makeStringNew(sub(new Date(), { months: 1 }), "yyyy-MM-dd"),
  // toDate: makeString(add(new Date(), { days: 5 }), "yyyy-MM-dd"),
  toDate: makeStringNew(new Date(), "yyyy-MM-dd"),
  filterType: "1 Month",
  shortDescription: "",
  segment: "",
};

const DatePicker = <T,>({
  prefix = "",
  pillLabel,
  dateRange,
  setDateRange,
}: Props<T>) => {
  const theme = useTheme();
  const tooltipRef = useRef<HTMLDivElement>(null);
  const { showSegment } = useSegment();

  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState(false);
  const [dateFilter, setDateFilter] = useState({
    ...dateRange,
  });
  const [wasReset, setWasReset] = useState(false);
  const isLightTheme = theme.palette.mode === "light";
  const isMobile = useMediaQuery("(max-width:600px)");

  const financialYearArray = dateFilterConfig["Financial Year"];

  const minDateFY = financialYearArray[0]?.[1]?.dateRange?.fromDate;
  const maxDateFY = financialYearArray[0]?.[0]?.dateRange?.toDate;

  const toggleTooltip = () => {
    if (!isVisible) {
      if (wasReset) {
        setDateFilter({ ...DEFAULT_FILTER });
      } else {
        setDateFilter({ ...dateRange });
      }
      setWasReset(false);
    }
    setIsVisible(!isVisible);
  };

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      const datePickerPopper = document.querySelector(
        '[role="dialog"], .MuiPickersPopper-root',
      );

      const clickedOutsideOuter = tooltipRef.current?.contains(event.target);
      const clickedOutsideInner = datePickerPopper?.contains(event.target);

      if (!clickedOutsideOuter && !clickedOutsideInner) {
        setIsVisible(false);
        setDateFilter({ ...dateRange });
      }
    };

    if (isVisible) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    //  else {
    //     document.removeEventListener("mousedown", handleClickOutside);
    // }

    if (isVisible) {
      setMenuOpen(true);
    } else {
      setMenuOpen(false);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isVisible]);

  return (
    <>
      {/* Backdrop for overlay effect */}
      <CustomBackdrop
        open={menuOpen}
        onClick={() => {
          setMenuOpen(false);
        }}
      />
      <Stack direction={"column"} ref={tooltipRef}>
        {!isMobile ? (
          <StyledFormControl
            sx={{
              cursor: "pointer",
              zIndex: menuOpen ? 1500 : 0,
              justifyContent: "center",
            }}
            onClick={toggleTooltip}
          >
            <Stack sx={{ width: "100%" }}>
              <Stack
                alignItems="center"
                direction="row"
                justifyContent="space-between"
              >
                <Typography
                  sx={{
                    leadingTrim: "both",
                    textEdge: "cap",
                    fontFeatureSettings: `'liga' off, 'clig' off`,
                    fontFamily: "Roboto",
                    fontSize: "14px",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "31px",
                    letterSpacing: "0.24px",
                  }}
                >
                  {`${dateRange.filterType} ( ${makeStringNew(
                    new Date(dateRange.fromDate),
                    "dd MMM yyyy",
                  )} - ${makeStringNew(
                    new Date(dateRange.toDate),
                    "dd MMM yyyy",
                  )})`}
                </Typography>
                <img
                  src="/ledger/calender.svg"
                  alt="calendar"
                  style={{
                    width: "24",
                    height: "24",
                    cursor: "pointer",
                    marginRight: "10px",
                  }}
                />
              </Stack>
            </Stack>
          </StyledFormControl>
        ) : pillLabel ? (
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{
              cursor: "pointer",
              width: "100%",
              background:
                theme.palette.mode === "light" ? "#F7F7F7" : "#191927",
              border: `1px solid ${
                theme.palette.mode === "light" ? "#EDEFF2" : "#494958"
              }`,
              borderRadius: "8px",
              p: 1.5,
            }}
            onClick={toggleTooltip}
          >
            <Stack direction="row" alignItems="center">
              <Box
                sx={{
                  background:
                    theme.palette.mode === "light" ? "#FFFFFF" : "#191927",
                  padding: "8px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 2,
                }}
              >
                <Image
                  src="/ledger/calender-green.svg"
                  alt="calendar"
                  style={{ width: "20px", height: "20px" }}
                  width={24}
                  height={24}
                />
              </Box>
              <Box sx={{ ml: 1.5 }}>
                <Typography
                  sx={{
                    color:
                      theme.palette.mode === "dark" ? "#707070" : "#616161",
                    fontFamily: "Roboto",
                    fontSize: "12px",
                    fontWeight: 400,
                  }}
                >
                  {pillLabel}
                </Typography>
                <Typography
                  sx={{
                    color: "#0CA750",
                    fontFamily: "Roboto",
                    fontSize: "14px",
                    fontWeight: 500,
                  }}
                >
                  {`${makeStringNew(
                    new Date(dateRange.fromDate),
                    "dd MMM yyyy",
                  )} - ${makeStringNew(
                    new Date(dateRange.toDate),
                    "dd MMM yyyy",
                  )}`}
                </Typography>
              </Box>
            </Stack>
            <ArrowForwardIosIcon
              sx={{
                color: theme.palette.mode === "light" ? "#616161" : "#fff",
                fontSize: "16px",
              }}
            />
          </Stack>
        ) : (
          <Stack
            direction="row"
            alignItems="center"
            sx={{
              cursor: "pointer",
              width: "56px",
              height: "56px",
              justifyContent: "center",
              borderRadius: "8px",
              border: `1px solid ${
                theme.palette.mode === "light" ? "#E2E6EE" : "#232337"
              }`,
              backgroundColor:
                theme.palette.mode === "light" ? "#fff" : "#232337",
            }}
            onClick={toggleTooltip}
          >
            <img
              src="/ledger/calender.svg"
              alt="calendar"
              style={{ width: "24", height: "24", cursor: "pointer" }}
            />
          </Stack>
        )}
        {isVisible &&
          (isMobile ? (
            <PopupMobile>
              <Stack
                sx={{
                  padding: "13px",
                  // paddingTop: '200px',
                  gap: 1,
                }}
              >
                {Object.keys(dateFilterConfig).map((type, index) => {
                  return (
                    <Stack gap={1.5} key={index}>
                      <Stack direction={"row"} gap={2} alignItems={"center"}>
                        <img
                          src={`/ledger/clock_${theme.palette.mode}.svg`}
                          style={{
                            width: "14px",
                            height: "14px",
                          }}
                        />
                        <StyledDateFilter>{type}</StyledDateFilter>
                      </Stack>
                      <Stack direction={"column"} gap={1}>
                        {dateFilterConfig[type]?.map(
                          (filters: any, index: number) => {
                            return (
                              <Stack direction={"row"} gap={2} key={index}>
                                {filters?.map((filter: any, index: number) => {
                                  return (
                                    <StyledDateFilterOptions
                                      key={index}
                                      sx={{
                                        border: `1px solid ${
                                          filter.label == dateFilter.filterType
                                            ? theme.palette.mode === "light"
                                              ? "#3F4599"
                                              : "#FFFFFF"
                                            : theme.palette.mode === "light"
                                              ? "#D9D9D9"
                                              : "#494958"
                                        } `,
                                        color:
                                          filter.label == dateFilter.filterType
                                            ? theme.palette.mode === "light"
                                              ? "#3F4599"
                                              : "#FFFFFF"
                                            : theme.palette.mode === "light"
                                              ? "#767D87"
                                              : "#ABABAB",
                                      }}
                                      onClick={() => {
                                        setDateFilter((prev) => ({
                                          ...prev,
                                          ...filter.dateRange,
                                          filterType: filter.label,
                                        }));
                                      }}
                                    >
                                      {filter.label}
                                    </StyledDateFilterOptions>
                                  );
                                })}
                              </Stack>
                            );
                          },
                        )}
                      </Stack>
                    </Stack>
                  );
                })}
                <Stack gap={2}>
                  <Stack direction={"row"} gap={2} alignItems={"center"}>
                    <img
                      src={`/ledger/clock_${theme.palette.mode}.svg`}
                      style={{
                        width: "14px",
                        height: "14px",
                      }}
                    />
                    <StyledDateFilter>Custom</StyledDateFilter>
                  </Stack>
                  <Stack direction={"column"} gap={2}>
                    <Stack direction={"row"} gap={2}>
                      <Stack direction={"column"} gap={1} alignItems={"left"}>
                        <StyledDateFilter>From</StyledDateFilter>
                        <StyledDatePicker
                          format="dd MMM yyyy"
                          placement="top-start"
                          desktopModeMediaQuery="@media (min-width:0px)"
                          minDate={makeDateNew(minDateFY, "yyyy-MM-dd")}
                          maxDate={makeDateNew(dateFilter.toDate, "yyyy-MM-dd")}
                          value={makeDateNew(dateFilter.fromDate, "yyyy-MM-dd")}
                          onChange={(value: Date | null) => {
                            const newFromDate = value
                              ? makeStringNew(value, "yyyy-MM-dd")
                              : makeStringNew(new Date(), "yyyy-MM-dd");
                            setDateFilter((prev) => ({
                              ...prev,
                              filterType: "Custom",
                              fromDate: newFromDate,
                            }));
                          }}
                          onError={() => {
                            setDateFilter((prev) => ({
                              ...dateRange,
                              filterType: "Custom",
                            }));
                          }}
                        />
                      </Stack>
                      <Stack direction={"column"} gap={1} alignItems={"left"}>
                        <StyledDateFilter>To</StyledDateFilter>
                        <StyledDatePicker
                          format="dd MMM yyyy"
                          // label={'To'}
                          placement="top-end"
                          desktopModeMediaQuery="@media (min-width:0px)"
                          value={makeDateNew(dateFilter.toDate, "yyyy-MM-dd")}
                          minDate={makeDateNew(
                            dateFilter.fromDate,
                            "yyyy-MM-dd",
                          )}
                          maxDate={makeDateNew(maxDateFY, "yyyy-MM-dd")}
                          onChange={(value: Date | null) => {
                            let newToDate = value
                              ? makeStringNew(value, "yyyy-MM-dd")
                              : makeStringNew(
                                  add(new Date(), { days: 5 }),
                                  "yyyy-MM-dd",
                                );
                            if ((value as any) == "Invalid Date") {
                              newToDate = makeStringNew(
                                new Date(),
                                "yyyy-MM-dd",
                              );
                            }
                            setDateFilter((prev) => ({
                              ...prev,
                              filterType: "Custom",
                              toDate: newToDate,
                            }));
                          }}
                          onError={() => {
                            setDateFilter((prev) => ({
                              ...dateRange,
                              filterType: "Custom",
                            }));
                          }}
                        />
                      </Stack>
                    </Stack>
                  </Stack>
                </Stack>

                <Stack gap={1.5}>
                  <Stack direction="row" gap={1} alignItems="center">
                    <img
                      src={`/ledger/clock_${theme.palette.mode}.svg`}
                      style={{ width: "14px", height: "14px" }}
                    />
                    <StyledDateFilter>Transaction Type</StyledDateFilter>
                  </Stack>
                  <Stack direction="row" gap={2}>
                    {TRANSACTION_TYPES.map((type) => (
                      <StyledDateFilterOptions
                        key={type.value}
                        sx={{
                          border: `1px solid ${
                            dateFilter.shortDescription === type.value
                              ? theme.palette.mode === "light"
                                ? "#3F4599"
                                : "#FFFFFF"
                              : theme.palette.mode === "light"
                                ? "#D9D9D9"
                                : "#494958"
                          }`,
                          color:
                            dateFilter.shortDescription === type.value
                              ? theme.palette.mode === "light"
                                ? "#3F4599"
                                : "#FFFFFF"
                              : theme.palette.mode === "light"
                                ? "#767D87"
                                : "#ABABAB",
                          background:
                            dateFilter.shortDescription === type.value
                              ? theme.palette.mode === "light"
                                ? "#EEF2FF"
                                : "#232337"
                              : "transparent",
                        }}
                        onClick={() => {
                          setDateFilter({
                            ...dateFilter,
                            shortDescription: type.value,
                          });
                        }}
                      >
                        {type.label}
                      </StyledDateFilterOptions>
                    ))}
                  </Stack>
                </Stack>

                {showSegment && (
                  <Stack gap={1.5}>
                    <Stack direction="row" gap={1} alignItems="center">
                      <img
                        src={`/ledger/clock_${theme.palette.mode}.svg`}
                        style={{ width: "14px", height: "14px" }}
                      />
                      <StyledDateFilter>Segment</StyledDateFilter>
                    </Stack>
                    <Stack direction="row" gap={1} flexWrap="wrap">
                      {SEGMENTS.map((segment) => (
                        <StyledDateFilterOptions
                          key={segment.value}
                          sx={{
                            border: `1px solid ${
                              dateFilter.segment === segment.value
                                ? theme.palette.mode === "light"
                                  ? "#3F4599"
                                  : "#FFFFFF"
                                : theme.palette.mode === "light"
                                  ? "#D9D9D9"
                                  : "#494958"
                            }`,
                            color:
                              dateFilter.segment === segment.value
                                ? theme.palette.mode === "light"
                                  ? "#3F4599"
                                  : "#FFFFFF"
                                : theme.palette.mode === "light"
                                  ? "#767D87"
                                  : "#ABABAB",
                            background:
                              dateFilter.segment === segment.value
                                ? theme.palette.mode === "light"
                                  ? "#EEF2FF"
                                  : "#232337"
                                : "transparent",
                            minWidth: 100,
                            mb: 1,
                          }}
                          onClick={() => {
                            setDateFilter({
                              ...dateFilter,
                              segment: segment.value,
                            });
                          }}
                        >
                          {segment.label}
                        </StyledDateFilterOptions>
                      ))}
                    </Stack>
                  </Stack>
                )}

                <Stack>
                  <Typography
                    sx={{
                      color: "#FFF",
                      fontFamily: "Roboto",
                      fontSize: "14px",
                      fontStyle: "normal",
                      fontWeight: 400,
                      lineHeight: "normal",
                      textAlign: "center",
                      borderRadius: "4px",
                      // border: "1px solid #F2F2F2",
                      height: "36px",
                      alignContent: "center",
                      background: "#3F4599",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      setDateRange({
                        ...dateFilter,
                        segment: dateFilter.segment,
                      });
                      setIsVisible(false);
                    }}
                  >
                    Apply
                  </Typography>
                  <Typography
                    sx={{
                      color:
                        theme.palette.mode === "light" ? "#3F4599" : "#FFFFFF",
                      fontFamily: "Roboto",
                      fontSize: "14px",
                      fontStyle: "normal",
                      fontWeight: 400,
                      lineHeight: "normal",
                      textAlign: "center",
                      height: "36px",
                      alignContent: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      setDateFilter({ ...DEFAULT_FILTER });
                      setDateRange(DEFAULT_FILTER);
                      setIsVisible(false);
                      setWasReset(true);
                    }}
                  >
                    Reset
                  </Typography>
                </Stack>
                {/* <img src={`/ledger/tooltip_${theme.palette.mode}.svg`} alt='tooltip' /> */}
              </Stack>
              <Pointy />
            </PopupMobile>
          ) : (
            <PopupWeb>
              <Stack
                sx={{
                  padding: "20px",
                  // paddingTop: '200px',
                  gap: 2,
                }}
              >
                {Object.keys(dateFilterConfig).map((type, index) => {
                  return (
                    // <>
                    <Stack gap={2} key={index}>
                      <Stack direction={"row"} gap={2} alignItems={"center"}>
                        <img
                          src={`/ledger/clock_${theme.palette.mode}.svg`}
                          style={{
                            width: "14px",
                            height: "14px",
                          }}
                        />
                        <StyledDateFilter>{type}</StyledDateFilter>
                      </Stack>
                      <Stack direction={"column"} gap={1}>
                        {dateFilterConfig[type]?.map(
                          (filters: any, index: number) => {
                            return (
                              <Stack direction={"row"} gap={2} key={index}>
                                {filters?.map((filter: any, index: number) => {
                                  return (
                                    <StyledDateFilterOptions
                                      key={index}
                                      sx={{
                                        border: `1px solid ${
                                          filter.label == dateFilter.filterType
                                            ? theme.palette.mode === "light"
                                              ? "#3F4599"
                                              : "#FFFFFF"
                                            : theme.palette.mode === "light"
                                              ? "#D9D9D9"
                                              : "#494958"
                                        } `,
                                        color:
                                          filter.label == dateFilter.filterType
                                            ? theme.palette.mode === "light"
                                              ? "#3F4599"
                                              : "#FFFFFF"
                                            : theme.palette.mode === "light"
                                              ? "#767D87"
                                              : "#ABABAB",
                                      }}
                                      onClick={() => {
                                        setDateFilter((prev) => ({
                                          ...prev,
                                          ...filter.dateRange,
                                          filterType: filter.label,
                                        }));
                                      }}
                                    >
                                      {filter.label}
                                    </StyledDateFilterOptions>
                                  );
                                })}
                              </Stack>
                            );
                          },
                        )}
                      </Stack>
                    </Stack>
                    // </>
                  );
                })}
                <Stack gap={2}>
                  <Stack direction={"row"} gap={2} alignItems={"center"}>
                    <img
                      src={`/ledger/clock_${theme.palette.mode}.svg`}
                      style={{
                        width: "14px",
                        height: "14px",
                      }}
                    />
                    <StyledDateFilter>Custom</StyledDateFilter>
                  </Stack>
                  <Stack direction={"column"} gap={3}>
                    <Stack direction={"row"} gap={3}>
                      <Stack direction={"column"} gap={1} alignItems={"left"}>
                        <StyledDateFilter>From</StyledDateFilter>
                        <StyledDatePicker
                          format="dd MMM yyyy"
                          placement="top-start"
                          desktopModeMediaQuery="@media (min-width:0px)" // <-- Add this line
                          minDate={makeDateNew(minDateFY, "yyyy-MM-dd")}
                          maxDate={makeDateNew(dateFilter.toDate, "yyyy-MM-dd")}
                          value={makeDateNew(dateFilter.fromDate, "yyyy-MM-dd")}
                          onChange={(value: Date | null) => {
                            const newFromDate = value
                              ? makeStringNew(value, "yyyy-MM-dd")
                              : makeStringNew(new Date(), "yyyy-MM-dd");
                            setDateFilter((prev) => ({
                              ...prev,
                              filterType: "Custom",
                              fromDate: newFromDate,
                            }));
                          }}
                          onError={() => {
                            setDateFilter((prev) => ({
                              ...dateRange,
                              filterType: "Custom",
                            }));
                          }}
                        />
                      </Stack>
                      <Stack direction={"column"} gap={1} alignItems={"left"}>
                        <StyledDateFilter>To</StyledDateFilter>
                        <StyledDatePicker
                          format="dd MMM yyyy"
                          // label={'To'}
                          placement="top-end"
                          desktopModeMediaQuery="@media (min-width:0px)" // <-- Add this line
                          value={makeDateNew(dateFilter.toDate, "yyyy-MM-dd")}
                          minDate={makeDateNew(
                            dateFilter.fromDate,
                            "yyyy-MM-dd",
                          )}
                          maxDate={makeDateNew(maxDateFY, "yyyy-MM-dd")}
                          onChange={(value: Date | null) => {
                            let newToDate = value
                              ? makeStringNew(value, "yyyy-MM-dd")
                              : makeStringNew(
                                  add(new Date(), { days: 5 }),
                                  "yyyy-MM-dd",
                                );
                            if ((value as any) == "Invalid Date") {
                              newToDate = makeStringNew(
                                new Date(),
                                "yyyy-MM-dd",
                              );
                            }
                            setDateFilter((prev) => ({
                              ...prev,
                              filterType: "Custom",
                              toDate: newToDate,
                            }));
                          }}
                          onError={() => {
                            setDateFilter((prev) => ({
                              ...dateRange,
                              filterType: "Custom",
                            }));
                          }}
                        />
                      </Stack>
                    </Stack>
                  </Stack>
                </Stack>

                {showSegment && (
                  <Stack gap={2}>
                    <Stack direction="row" gap={1} alignItems="center">
                      <img
                        src={`/ledger/clock_${theme.palette.mode}.svg`}
                        style={{ width: "14px", height: "14px" }}
                      />
                      <StyledDateFilter>Segment</StyledDateFilter>
                    </Stack>
                    <Stack direction="row" gap={1} flexWrap="wrap">
                      {SEGMENTS.map((segment) => (
                        <StyledDateFilterOptions
                          key={segment.value}
                          sx={{
                            border: `1px solid ${
                              dateFilter.segment === segment.value
                                ? theme.palette.mode === "light"
                                  ? "#3F4599"
                                  : "#FFFFFF"
                                : theme.palette.mode === "light"
                                  ? "#D9D9D9"
                                  : "#494958"
                            }`,
                            color:
                              dateFilter.segment === segment.value
                                ? theme.palette.mode === "light"
                                  ? "#3F4599"
                                  : "#FFFFFF"
                                : theme.palette.mode === "light"
                                  ? "#767D87"
                                  : "#ABABAB",
                            background:
                              dateFilter.segment === segment.value
                                ? theme.palette.mode === "light"
                                  ? "#EEF2FF"
                                  : "#232337"
                                : "transparent",
                            minWidth: 100,
                            mb: 1,
                          }}
                          onClick={() => {
                            setDateFilter({
                              ...dateFilter,
                              segment: segment.value,
                            });
                          }}
                        >
                          {segment.label}
                        </StyledDateFilterOptions>
                      ))}
                    </Stack>
                  </Stack>
                )}

                <Stack>
                  <Typography
                    sx={{
                      color: "#FFF",
                      fontFamily: "Roboto",
                      fontSize: "14px",
                      fontStyle: "normal",
                      fontWeight: 400,
                      lineHeight: "normal",
                      textAlign: "center",
                      borderRadius: "4px",
                      // border: "1px solid #F2F2F2",
                      height: "36px",
                      alignContent: "center",
                      background: "#3F4599",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      setDateRange({
                        ...dateFilter,
                        segment: dateFilter.segment,
                      });
                      setIsVisible(false);
                    }}
                  >
                    Apply
                  </Typography>
                  <Typography
                    sx={{
                      color:
                        theme.palette.mode === "light" ? "#3F4599" : "#FFFFFF",
                      fontFamily: "Roboto",
                      fontSize: "14px",
                      fontStyle: "normal",
                      fontWeight: 400,
                      lineHeight: "normal",
                      textAlign: "center",
                      height: "36px",
                      alignContent: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      setDateFilter({ ...DEFAULT_FILTER });
                      setDateRange({ ...DEFAULT_FILTER });
                      setIsVisible(false);
                      setWasReset(true);
                    }}
                  >
                    Reset
                  </Typography>
                </Stack>
                {/* <img src={`/ledger/tooltip_${theme.palette.mode}.svg`} alt='tooltip' /> */}
              </Stack>
              <Pointy />
            </PopupWeb>
          ))}
      </Stack>
    </>
  );
};

export default DatePicker;
