import React, { useEffect } from "react";
import {
  Stack,
  Typography,
  FormControl,
  Divider,
  Radio,
  RadioGroup,
  FormControlLabel,
  Grid,
  useTheme,
} from "@mui/material";
import { Error } from "components/states/Error";
import { Loading } from "components/states/Loading";
import { NoData } from "components/states/NoData";
import { ledgerService } from "services/ledger";
import { store, useSelector } from "store";
import { makeDateNew, makeStringNew } from "utils/date";
import { sub, add } from "date-fns";
import { ReportTypes, getColumns } from "../clientLedger/utils";
import { InfoButton } from "../clientLedger/infoButton";
import Dropdown from "components/StyledDropdown";
import DatePicker from "components/StyledDateRangePicker";
import { DataGrid } from "components/backoffice/clientLedger/DataGrids/DataGrid";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { Summary, LedgerReportData } from "types/ledger";
import { useSegment } from "contexts/GlobalState";

const reportOptions: { label: string; value: string }[] =
  Object.values(ReportTypes);
type selectedReportProps = {
  type: string;
  category: string;
};

type apiResponse = {
  data?: LedgerReportData | undefined | null;
  isLoading?: boolean;
  isError?: boolean;
};

export const LedgerListWeb = () => {
  const { setShowSegment } = useSegment();
  const theme = useTheme();

  const [selectedReport, setSelectedReport] =
    React.useState<selectedReportProps>({
      type: "normal_ledger",
      category: "normal_ledger",
    });

  const [loading, setLoading] = React.useState<boolean>(false);
  const [openFilter, setOpenFilter] = React.useState(false);

  const { party } = useSelector((state) => state.auth);

  const authToken = useSelector((state) => state.auth.AuthToken);
  const secureToken = useSelector((state) => state.auth.SecureToken);
  const source = useSelector((state) => state.auth.Source);

  const [dateRange, setDateRange] = React.useState<{
    fromDate: string;
    toDate: string;
    filterType: string;
    shortDescription?: string;
    segment?: string;
  }>({
    fromDate: makeStringNew(sub(new Date(), { months: 1 }), "yyyy-MM-dd"),
    toDate: makeStringNew(add(new Date(), { days: 5 }), "yyyy-MM-dd"),
    filterType: "1 Month",
  });
  const prevDateRangeRef = React.useRef(dateRange);

  const [filters, setFilters] = React.useState({
    clientCode: party,
    fromDate: dateRange.fromDate,
    toDate: makeStringNew(
      add(makeDateNew(dateRange.toDate, "yyyy-MM-dd"), { days: 0 }),
      "yyyy-MM-dd"
    ),

    shortDescription: dateRange.shortDescription,
    segment: dateRange.segment,
  });

  React.useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      fromDate: dateRange.fromDate,
      toDate: makeStringNew(
        add(makeDateNew(dateRange.toDate, "yyyy-MM-dd"), { days: 0 }),
        "yyyy-MM-dd"
      ),
      shortDescription: dateRange.shortDescription,
      segment: dateRange.segment,
    }));
  }, [dateRange]);

  useEffect(() => {
    const prev = prevDateRangeRef.current;
    const curr = dateRange;

    const isSame =
      prev.fromDate === curr.fromDate &&
      prev.toDate === curr.toDate &&
      prev.filterType === curr.filterType &&
      prev.shortDescription === curr.shortDescription &&
      prev.segment === curr.segment;

    if (!isSame) {
      setLoading(true);
      prevDateRangeRef.current = curr;
    }
  }, [dateRange]);

  // React.useEffect(() => {
  //   setFilters((prev) => ({
  //     ...prev,
  //     fromDate: makeString(sub(new Date(), { months: 1 }), "yyyy-MM-dd"),
  //     toDate: makeString(add(new Date(), { days: 5 }), "yyyy-MM-dd"),
  //   }));
  //   setDateRange((prev) => ({
  //     filterType: "1 Month",
  //     fromDate: makeString(sub(new Date(), { months: 1 }), "yyyy-MM-dd"),
  //     toDate: makeString(new Date(), "yyyy-MM-dd"),
  //   }));
  // }, [selectedReport]);

  // Handle opening and closing of the popup/modal
  const handleOpenFilter = () => setOpenFilter(true);
  const handleCloseFilter = () => setOpenFilter(false);

  const useLedgerReport = (selectedCategory: string, filters: any) => {
    const normal = ledgerService.useWithoutMarginReportQuery(filters, {
      skip: selectedCategory !== "normal_ledger",
    });

    const mtf = ledgerService.useMtfLedgerReportQuery(filters, {
      skip: selectedCategory !== "mtf_ledger",
    });

    const mtfFunded = ledgerService.useMtfFundedDetailsReportQuery(filters, {
      skip: selectedCategory !== "mtf_funded_details",
    });

    switch (selectedCategory) {
      case "normal_ledger":
        return normal;
      case "mtf_ledger":
        return mtf;
      case "mtf_funded_details":
        return mtfFunded;
      default:
        return {} as apiResponse;
    }
  };

  const response = useLedgerReport(selectedReport.category, filters);

  const { data, isLoading, isError } = response;

  const summary: Summary | undefined = data?.summary;

  const ledger_info = React.useMemo(() => {
    return data?.ledger_info?.map((o, indx) => ({ ...o, id: indx })) || [];
  }, [data?.ledger_info]);

  React.useEffect(() => {
    setLoading(false);
  }, [data, isError]);

  const handleDownloadReport = () => {
    downloadReport();
  };

  const downloadReport = () => {
    setLoading(true);
    const url = `${process.env.NEXT_PUBLIC_STX_DOWNLOAD_SERVICE_URL}/StxKartBackOffice/BoApi/LedgerReport`;
    const platform = store.getState().auth.Platform;
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(authToken
          ? { authtoken: authToken }
          : { securetoken: secureToken }),
        Platform: platform,
        source,
      },
      body: JSON.stringify({
        ClientCode: party,
        ReportType: selectedReport.type,
        fromDate: filters.fromDate,
        toDate: filters.toDate,
        shortDescription: filters.shortDescription,
        segment: filters.segment,
      }),
    };
    fetch(url, options)
      .then((response) => {
        setLoading(false);
        if (!response.ok) {
          throw new (Error as any)("Network response was not ok");
        }
        const contentType = response.headers.get("content-type");
        if (
          contentType &&
          contentType.toLowerCase().includes("application/octet-stream")
        ) {
          return response.blob();
        } else {
          throw new (Error as any)("The response does not contain a pdf file");
        }
      })
      .then((blob) => {
        const fileName = `${selectedReport.type}_${party}_${filters.fromDate}_to_${filters.toDate}.pdf`;
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", fileName);
        document.body.appendChild(link);
        link.click();
        link.remove();
        setLoading(false);
      })
      .catch((): void => {
        console.error("An error occurred while downloading the pdf file");
        setLoading(false);
      });
  };

  return (
    <>
      <Stack gap={2}>
        {/* <Typography sx={{ fontWeight: 500, mb: '5px' }}>Ledger Report</Typography> */}
        <Stack direction={"row"} gap={2}>
          <Dropdown
            labelKey="label"
            valueKey="value"
            value={selectedReport.type}
            options={reportOptions}
            defaultValue=""
            prefix="Report Type"
            onChange={(type: string) => {
              setSelectedReport({
                type: type,
                category: ReportTypes[type]?.defaultCategory ?? "",
              });
              if (type === "mtf_ledger") {
                setShowSegment(false);
              } else {
                setShowSegment(true);
              }
            }}
          />
          {ReportTypes[selectedReport.type]?.category?.[selectedReport.category]
            ?.dateFilter && (
            <DatePicker
              prefix="Report Type"
              dateRange={dateRange}
              setDateRange={setDateRange}
            />
          )}
        </Stack>
        {ReportTypes[selectedReport.type]?.category?.[selectedReport.category]
          ?.dateFilter && (
          <Stack
            direction={"row"}
            sx={{
              justifyContent: "space-around",
              display: "flex",
              padding: "10px 125px 10px 20px",
              alignItems: "flex-start",
              alignSelf: "stretch",
              borderRadius: "8px",
              border: `1px solid ${
                theme.palette.mode == "dark" ? "#494958" : "#70707033"
              }`,
              background: `${
                theme.palette.mode == "dark" ? "#232337" : "#FFF"
              }`,
              boxShadow: "6px 6px 20px 2px rgba(146, 136, 255, 0.06)",
            }}
          >
            <Stack direction={"row"} alignItems={"center"} gap={"30px"}>
              <img
                src="/ledger/opening_balance.svg"
                style={{
                  width: "55px",
                  height: "55px",
                }}
              />
              <Stack direction={"column"} gap={"6px"}>
                <Typography
                  sx={{
                    color: `${
                      theme.palette.mode == "dark" ? "#ABABAB" : "#707070"
                    }`,
                    fontFamily: "Roboto",
                    fontSize: "14px",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "normal",
                  }}
                >
                  Opening Balance
                </Typography>
                <Typography
                  sx={{
                    color: `${
                      theme.palette.mode == "dark" ? "#FFF" : "#424242"
                    }`,
                    fontFamily: "Roboto",
                    fontSize: "24px",
                    fontStyle: "normal",
                    fontWeight: 500,
                    lineHeight: "normal",
                  }}
                >
                  {summary?.opening_balance
                    ? `${summary.opening_balance} ${
                        parseFloat(summary.opening_balance) > 0 ? "Cr" : "Dr"
                      }`
                    : "0.00"}
                </Typography>
              </Stack>
            </Stack>
            <Divider
              orientation="vertical"
              flexItem
              sx={{
                ml: "0.5rem",
                mt: "0.1rem",
                mr: "0.2rem",
                borderColor: `${
                  theme.palette.mode == "dark" ? "#494958" : "#70707033"
                }`,
                height: "55px",
              }}
            />
            <Stack direction={"row"} alignItems={"center"} gap={"30px"}>
              <img
                src="/ledger/closing_balance.svg"
                style={{
                  width: "55px",
                  height: "55px",
                }}
              />
              <Stack direction={"column"} gap={"6px"}>
                <Typography
                  sx={{
                    color: `${
                      theme.palette.mode == "dark" ? "#ABABAB" : "#707070"
                    }`,
                    fontFamily: "Roboto",
                    fontSize: "14px",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "normal",
                  }}
                >
                  Closing Balance
                </Typography>
                <Typography
                  sx={{
                    color: `${
                      theme.palette.mode == "dark" ? "#FFF" : "#424242"
                    }`,
                    fontFamily: "Roboto",
                    fontSize: "24px",
                    fontStyle: "normal",
                    fontWeight: 500,
                    lineHeight: "normal",
                  }}
                >
                  {summary?.closing_balance
                    ? `${summary.closing_balance} ${
                        parseFloat(summary.closing_balance) > 0 ? "Cr" : "Dr"
                      }`
                    : "0.00"}
                </Typography>
              </Stack>
            </Stack>
            <Divider
              orientation="vertical"
              flexItem
              sx={{
                ml: "0.5rem",
                mt: "0.1rem",
                mr: "0.2rem",
                borderColor: `${
                  theme.palette.mode == "dark" ? "#494958" : "#70707033"
                }`,
                height: "55px",
              }}
            />
            <Stack direction={"row"} alignItems={"center"} gap={"30px"}>
              <img
                src="/ledger/unbilled_charges.svg"
                style={{
                  width: "55px",
                  height: "55px",
                }}
              />
              <Stack direction={"column"} gap={"3px"}>
                <Stack direction={"row"} gap={1}>
                  <Typography
                    sx={{
                      color: `${
                        theme.palette.mode == "dark" ? "#ABABAB" : "#707070"
                      }`,
                      fontFamily: "Roboto",
                      fontSize: "14px",
                      fontStyle: "normal",
                      fontWeight: 400,
                      lineHeight: "normal",
                    }}
                  >
                    Unbilled Charges
                  </Typography>
                  {summary?.unbilled_breakup &&
                    summary.unbilled_breakup.length > 0 && (
                      <InfoButton summaryData={summary} />
                    )}
                </Stack>
                <Typography
                  sx={{
                    color: `${
                      theme.palette.mode == "dark" ? "#FFF" : "#424242"
                    }`,
                    fontFamily: "Roboto",
                    fontSize: "24px",
                    fontStyle: "normal",
                    fontWeight: 500,
                    lineHeight: "normal",
                  }}
                >
                  {" "}
                  {summary?.unbilled_charged || "0.00"} Dr
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        )}
        <Grid>
          <Grid
            sx={{
              p: "0.7rem",
              minWidth: "8.33rem",
              borderRadius: "12px 12px 0px 0px",
              border: `1px solid ${
                theme.palette.mode == "dark" ? "#494958" : "#DFDFDF"
              }`,
              background: `${
                theme.palette.mode == "dark" ? "#232337" : "#FFF"
              }`,
              boxShadow: "0px 4px 12px 0px rgba(0, 0, 0, 0.08)",
            }}
          >
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              sx={{
                height: "35px",
              }}
            >
              <FormControl
                sx={{
                  justifyContent: "center",
                }}
              >
                <RadioGroup
                  row
                  aria-labelledby="demo-row-radio-buttons-group-label"
                  name="row-radio-buttons-group"
                  onChange={(e: any) => {
                    setSelectedReport((prev: selectedReportProps) => ({
                      ...prev,
                      category: e.target.value,
                    }));
                  }}
                  value={selectedReport.category}
                >
                  {Object.keys(
                    ReportTypes[selectedReport.type]?.category || {}
                  )?.map((cat: string) => (
                    <FormControlLabel
                      key={cat}
                      value={cat}
                      control={<Radio />}
                      label={
                        ReportTypes[selectedReport.type]?.category[cat].label
                      }
                    />
                  ))}
                </RadioGroup>
              </FormControl>
              {ledger_info?.length > 0 && (
                <Stack direction={"row"} gap={"6px"}>
                  <FilterAltIcon
                    onClick={handleOpenFilter}
                    sx={{
                      width: "35px",
                      padding: "5px",
                      height: "35px",
                      color: theme.palette.mode == "dark" ? "#EEE" : "#707070",
                      borderRadius: "8px",
                      border: `1px solid ${
                        theme.palette.mode == "light" ? "#E3E5EB" : "#494958"
                      }`,
                      background: `${
                        theme.palette.mode == "light" ? "#FFF" : "#1B1B2A"
                      }`,
                    }}
                  />
                  {ReportTypes[selectedReport.type]?.category[
                    selectedReport.category
                  ].downloadOption && (
                    <img
                      src={`/ledger/pdf_icon_${theme.palette.mode}.svg`}
                      style={{
                        width: "35px",
                        height: "35px",
                        cursor: "pointer",
                      }}
                      onClick={handleDownloadReport}
                    />
                  )}
                  <Stack />
                </Stack>
              )}
            </Stack>
          </Grid>
          {isLoading || loading ? (
            <Loading />
          ) : isError ? (
            <Error />
          ) : ledger_info.length === 0 ? (
            <NoData />
          ) : (
            <Grid
              item
              xs={6}
              sx={{
                borderRadius: "0px 0px 4px 4px",
                borderRight: `1px solid ${
                  theme.palette.mode == "dark" ? "#494958" : "#DFDFDF"
                }`,
                borderBottom: `1px solid ${
                  theme.palette.mode == "dark" ? "#494958" : "#DFDFDF"
                }`,
                borderLeft: `1px solid ${
                  theme.palette.mode == "dark" ? "#494958" : "#DFDFDF"
                }`,
                background: `${
                  theme.palette.mode == "dark" ? "#232337" : "#FFF"
                }`,
              }}
            >
              <DataGrid
                rows={ledger_info}
                columnConfig={getColumns(
                  selectedReport.type,
                  selectedReport.category
                )}
                reportCategory={selectedReport.category}
                handleOpenFilter={handleOpenFilter}
                handleCloseFilter={handleCloseFilter}
                openFilter={openFilter}
              />
            </Grid>
          )}
        </Grid>
      </Stack>
    </>
  );
};
