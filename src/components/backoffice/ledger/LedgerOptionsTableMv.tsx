import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  IconButton,
  List,
  ListItem,
  Divider,
  useTheme,
  InputAdornment,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DropdownWithRadioOptionsMv from "./DropdownWithRadioOptionsMv";
import { ledgerService } from "services/ledger";
import { store, useSelector } from "store";
import { LedgerInfo, Summary } from "types/ledger";
import { makeDateNew, makeStringNew } from "utils/date";
import { add, sub } from "date-fns";
import { downloadReport } from "../clientLedger/utils";
import { useSegment } from "contexts/GlobalState";
import { Loading } from "components/states/Loading";
import toast from "react-hot-toast";

const options = [
  { key: "1", label: "Normal Ledger" },
  { key: "2", label: "MTF Ledger" },
];

const LedgerOptionsTableMv = ({ Selected }: { Selected: any }) => {
  const [selected, setSelected] = useState(Selected);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [searchText, setSearchText] = React.useState("");
  const authToken = useSelector((state) => state.auth.AuthToken);
  const secureToken = useSelector((state) => state.auth.SecureToken);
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
  const { party } = useSelector((state) => state.auth);
  const source = store.getState().auth.Source;
  const { hideEmailPdf } = useSegment();
  const theme = useTheme();

  const body = {
    clientCode: party,
    fromDate: dateRange.fromDate,
    toDate: makeStringNew(
      add(makeDateNew(dateRange.toDate, "yyyy-MM-dd"), { days: 0 }),
      "yyyy-MM-dd"
    ),
    shortDescription: dateRange.shortDescription,
    segment: dateRange.segment,
  };

  const selectedLabel =
    options.find((opt) => opt.key === selected.Selected)?.label ||
    options[0].label;

  const { data: normalLedgerData, error: normalLedgerError } =
    selectedLabel === "Normal Ledger"
      ? ledgerService.useWithoutMarginReportQuery(body)
      : { data: undefined, error: undefined };

  const { data: mtfLedgerData, error: mtfLedgerError } =
    selectedLabel === "MTF Ledger"
      ? ledgerService.useMtfLedgerReportQuery(body)
      : { data: undefined, error: undefined };

  let apiResponse = null;
  let error: any = null;

  if (selectedLabel === "Normal Ledger") {
    apiResponse = normalLedgerData;
    error = normalLedgerError;
  }
  if (selectedLabel === "MTF Ledger") {
    apiResponse = mtfLedgerData;
    error = mtfLedgerError;
  }

  const ledger_info = (apiResponse?.ledger_info || []) as LedgerInfo[];
  const summary = (apiResponse?.summary || {}) as Summary;

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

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

  React.useEffect(() => {
    setLoading(false);
  }, [ledger_info]);

  const displayData = React.useMemo(() => {
    if (!searchText.trim()) return ledger_info;

    return ledger_info?.filter((item) =>
      Object.values(item).some((value) =>
        value?.toString().toLowerCase().includes(searchText?.toLowerCase())
      )
    );
  }, [searchText, ledger_info]);

  // ✅ Highlight function
  const highlightMatch = (text: string, searchText: string) => {
    const trimmedSearch = searchText.trim();
    if (!trimmedSearch) return text;

    // Escape special regex characters
    const escapedSearch = trimmedSearch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const regex = new RegExp(`(${escapedSearch})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index} style={{ backgroundColor: "yellow", padding: 0 }}>
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  const handleDownloadReport = (format: "pdf" | "xls") => {
    if (!selectedLabel) {
      toast.error("Please select a report");
      return;
    }

    downloadReport({
      format,
      party,
      authToken,
      secureToken,
      setLoading,
      selectedReport: {
        type: selectedLabel.replace(/\s+/g, "_").toLowerCase(),
      },
      filters: {
        fromDate: dateRange.fromDate,
        toDate: dateRange.toDate,
        shortDescription: dateRange?.shortDescription,
        segment: dateRange?.segment,
      },
    });
  };

  const [popup, setPopup] = useState({
    open: false,
    message: "",
    color: "#3F4599",
  });
  const [emailResponse, setEmailResponse] = useState(null);

  const handleEmailSent = async () => {
    const AuthToken = store.getState().auth.AuthToken;
    const platform = store.getState().auth.Platform;
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_STX_SENT_EMAIL_MOBILE_SERVICE_URL}/NotificationCenterFinled`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "client-version": "android_11.20",
          "api-version": "V2",
          "x-api-secret": "8LPeva3XiipdSTolMZcTPv",
          "x-api-key": "Fuhsd2aDllb2vkjD",
          "device-id": "gyuguyg7uihiuh",
          platform: platform,
          AuthToken: AuthToken,
          Source: source,
        },
        body: JSON.stringify({
          party,
          fromDate: dateRange.fromDate.replaceAll("-", ""),
          // toDate: dateRange.toDate.replaceAll("-", ""),
          toDate: makeStringNew(
            add(makeDateNew(dateRange.toDate, "yyyy-MM-dd"), { days: 0 }),
            "yyyyMMdd"
          ),
        }),
      }
    );
    if (response.ok) {
      const result = await response.json();
      setEmailResponse(result);
      if (result?.reqFlags?.flagMsg?.toLowerCase() === "success") {
        setPopup({
          open: true,
          message: "Email sent successfully!",
          color: "#4caf50",
        });
      } else {
        setPopup({
          open: true,
          message: result?.reqFlags?.flagMsg || "Unknown response",
          color: "#ff9800",
        });
      }
    } else {
      const error = await response.json();
      setPopup({
        open: true,
        message: error?.Resp?.flagMsg || "API Error",
        color: "#f44336",
      });
      setEmailResponse(error);
    }

    setTimeout(() => setPopup({ ...popup, open: false }), 3000);
  };

  return (
    <Box
      sx={{
        fontFamily: "Roboto",
        maxWidth: 580,
        mx: "auto",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          // background: `${theme.palette.mode == "dark" ? "#232337" : "#fff"}`,
        }}
      >
        {/* Dropdown */}
        <Box sx={{ mb: 1.5, px: 0 }}>
          <DropdownWithRadioOptionsMv
            selected={selected}
            setSelected={setSelected}
            dateRange={dateRange}
            setDateRange={setDateRange}
          />
        </Box>

        {/* Closing Balance */}
        <Card
          sx={{
            mb: 1.5,
            mx: 0,
            border:
              theme.palette.mode == "dark"
                ? "1px solid #494958"
                : "1px solid #70707033",
            borderRadius: "8px",
            boxShadow: "none",
            background: `${
              theme.palette.mode == "dark" ? "#232337" : "#ffffff"
            }`,
          }}
        >
          <CardContent
            sx={{
              display: "flex",
              alignItems: "center",
              p: 1,
              pb: "8px !important",
              gap: 1,
              background: `${
                theme.palette.mode == "dark" ? "#232337" : "#ffffff"
              }`,
            }}
          >
            <Box
              sx={{
                borderRadius: "8px",
                padding: "2px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Box
                component="img"
                src="/ledger/closingBal_UnbilledCharges.svg"
                alt="Closing Balance with Unbilled Charges"
                sx={{ width: 36, height: 36 }}
              />
            </Box>
            <Typography
              sx={{
                color: `${
                  theme.palette.mode == "dark" ? "#ABABAB" : "#707070"
                }`,
                fontFamily: "Roboto",
                fontSize: "14px",
                fontStyle: "normal",
                fontWeight: 400,
                lineHeight: "20px",
              }}
            >
              Closing Balance with Unbilled Charges:{" "}
              <span
                style={{
                  color: `${theme.palette.mode == "dark" ? "#FFF" : "#424242"}`,
                  fontWeight: 500,
                }}
              >
                {(() => {
                  const closing = parseFloat(summary.closing_balance || "0");
                  const unbilled =
                    selectedLabel === "MTF Ledger"
                      ? 0
                      : parseFloat(summary.unbilled_charged || "0");
                  const total = closing - unbilled;
                  const isCredit = total > 0;
                  return `₹${total.toFixed(2)} ${isCredit ? "Cr" : "Dr"}`;
                })()}
              </span>
            </Typography>
          </CardContent>
        </Card>

        {/* Search and Export Buttons */}
        <Box
          display="flex"
          gap={1}
          mb={1.5}
          sx={{
            backgroundColor: `${
              theme.palette.mode == "dark" ? "#232337" : "#F4F8FD"
            }`,
            alignItems: "center",
            px: 1,
            py: 1,
            width: "100%",
            justifyContent: "space-between",
          }}
        >
          <TextField
            fullWidth
            size="small"
            placeholder="Search"
            sx={{
              color: "#707070",
              borderRadius: "8px",
              fontFamily: "Roboto",
              fontSize: "12px",
              fontStyle: "normal",
              fontWeight: 400,
              border: `1px solid ${
                theme.palette.mode == "dark" ? "#494958" : "#E3E5EB"
              }`,
              background: `${
                theme.palette.mode == "dark" ? "#1B1B2A" : "#fff"
              }`,
              // display: "none",
              maxWidth: "220px",
            }}
            InputProps={{
              startAdornment: (
                <Box
                  component="img"
                  src={
                    theme.palette.mode == "dark"
                      ? "/ledger/Search-dark.svg"
                      : "/ledger/Search.svg"
                  }
                  alt="Search"
                  sx={{
                    width: 16,
                    height: 16,
                    mr: 1,
                    fill: `${
                      theme.palette.mode == "dark" ? "#91919B" : "#00000080"
                    }`,
                  }}
                />
              ),
              endAdornment: searchText ? (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() => setSearchText("")}
                    aria-label="clear search"
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ) : null,
            }}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          {hideEmailPdf && displayData?.length > 0 && (
            <Box gap={1} display="flex">
              <IconButton
                sx={{
                  border: `1px solid ${
                    theme.palette.mode == "dark" ? "#494958" : "#E3E5EB"
                  }`,
                  background: `${
                    theme.palette.mode == "dark" ? "#1B1B2A" : "#FFF"
                  }`,
                  borderRadius: "8px",
                  padding: "6px",
                  // display: "none",
                }}
                onClick={handleEmailSent}
              >
                <img src="/ledger/mail.svg" alt="Mail" width={20} height={20} />
              </IconButton>
              <IconButton
                sx={{
                  border: `1px solid ${
                    theme.palette.mode == "dark" ? "#494958" : "#E3E5EB"
                  }`,
                  background: `${
                    theme.palette.mode == "dark" ? "#1B1B2A" : "#FFF"
                  }`,
                  borderRadius: "8px",
                  padding: "6px",
                  // display: "none",
                }}
                onClick={() => handleDownloadReport("pdf")}
              >
                <img src="/ledger/pdf.svg" alt="PDF" width={20} height={20} />
              </IconButton>
              <IconButton
                sx={{
                  border: `1px solid ${
                    theme.palette.mode == "dark" ? "#494958" : "#E3E5EB"
                  }`,
                  background: `${
                    theme.palette.mode == "dark" ? "#1B1B2A" : "#FFF"
                  }`,
                  borderRadius: "8px",
                  padding: "6px",
                  // display: "none",
                }}
                onClick={() => handleDownloadReport("xls")}
              >
                <img src="/ledger/xl.svg" alt="Excel" width={20} height={20} />
              </IconButton>
            </Box>
          )}
        </Box>
      </Box>
      {/* Transactions Table */}
      <Box sx={{ flex: 1, overflow: "auto", minHeight: 0 }}>
        <List disablePadding sx={{ px: 1 }}>
          {error ? (
            <Typography sx={{ p: 1, textAlign: "center", color: "#A4A4A4" }}>
              Unknown Error Occured!
            </Typography>
          ) : loading ? (
            <Loading />
          ) : displayData?.length === 0 ? (
            <Typography sx={{ px: 1, py: 4, textAlign: "center" }}>
              No data found
            </Typography>
          ) : (
            displayData?.map((item, index) => {
              const isCredit = item.Credit !== "0.00";
              const isDebit = item.Debit !== "0.00";
              const arrowIcon = isCredit
                ? "/ledger/icon-line-arrow-going-up.svg"
                : "/ledger/icon-line-arrow-going-down.svg";
              const amountLabel = isCredit
                ? `${item.Credit}`
                : isDebit
                ? `${item.Debit}`
                : "";

              return (
                <React.Fragment key={index}>
                  <ListItem
                    alignItems="flex-start"
                    sx={{
                      flexDirection: "column",
                      alignItems: "stretch",
                      pb: 0.5,
                      pt: 1,
                      listStyleType: "none",
                    }}
                  >
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Box display="flex" gap={1}>
                        <Typography
                          sx={{
                            color: `${
                              theme.palette.mode == "dark"
                                ? "#EEEEEE"
                                : "#424242"
                            }`,
                            fontFamily: "Roboto",
                            fontSize: "12px",
                            fontStyle: "normal",
                            fontWeight: 400,
                            lineHeight: "20px",
                            borderRadius: "4px",
                            background:
                              item?.Segment === ""
                                ? "#fff"
                                : `${
                                    theme.palette.mode == "dark"
                                      ? "#232337"
                                      : "#F4F4F4"
                                  }`,
                            padding: "2px 12px",
                            display: item?.Segment === "" ? "none" : "block",
                          }}
                        >
                          {/* {item.Segment} */}
                          {highlightMatch(item?.Segment, searchText)}
                        </Typography>
                        <Typography
                          sx={{
                            color: `${
                              theme.palette.mode == "dark"
                                ? "#ABABAB"
                                : "#707070"
                            }`,
                            fontFamily: "Roboto",
                            fontSize: "12px",
                            fontStyle: "normal",
                            fontWeight: 400,
                            lineHeight: "20px",
                          }}
                        >
                          {/* {item.EDT} */}
                          {highlightMatch(item?.EDT, searchText)}
                        </Typography>
                      </Box>
                      <Box display="flex" alignItems="center" gap={0.5}>
                        <Box
                          component="img"
                          src={arrowIcon}
                          alt="Arrow Icon"
                          sx={{ width: 14, height: 14 }}
                        />
                        <Typography
                          sx={{
                            color: `${
                              theme.palette.mode == "dark" ? "#fff" : "#424242"
                            }`,
                            fontFamily: "Roboto",
                            fontSize: "12px",
                            fontStyle: "normal",
                            fontWeight: 400,
                          }}
                        >
                          {/* {amountLabel} */}
                          {highlightMatch(amountLabel, searchText)}
                        </Typography>
                      </Box>
                    </Box>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="flex-start"
                      mt={0.5}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          flex: 1,
                          pr: 2,
                          overflow: "hidden",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          textOverflow: "ellipsis",
                          cursor: "pointer",
                          color: `${
                            theme.palette.mode == "dark" ? "#ffffff" : "#424242"
                          }`,
                          fontFamily: "Roboto",
                          fontSize: "12px",
                          fontStyle: "normal",
                          fontWeight: 400,
                        }}
                      >
                        {/* {item.NARRATION} */}
                        {highlightMatch(item?.NARRATION, searchText)}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: `${
                            theme.palette.mode == "dark" ? "#ABABAB" : "#707070"
                          }`,
                          fontFamily: "Roboto",
                          fontSize: "12px",
                          fontStyle: "normal",
                          fontWeight: 400,
                        }}
                      >
                        Balance:{" "}
                        <Typography
                          component="span"
                          sx={{
                            color:
                              parseFloat(item?.RunningBal) > 0
                                ? "#0CA750"
                                : "#E11A1E",
                            fontWeight: 500,
                            fontSize: "12px", // match or adjust as needed
                            display: "inline",
                          }}
                        >
                          ₹{" "}
                          {highlightMatch(
                            item?.RunningBal || "0.00",
                            searchText
                          )}{" "}
                          {parseFloat(item?.RunningBal || "0") > 0
                            ? "Cr"
                            : "Dr"}
                        </Typography>
                      </Typography>
                    </Box>
                  </ListItem>
                  {index !== ledger_info.length - 1 && <Divider />}
                </React.Fragment>
              );
            })
          )}
        </List>

        <Divider />
        <Box mt={1}>
          {/* Unbilled Charges */}
          <Box display="flex" alignItems="center" mb={1}>
            <Box
              sx={{
                padding: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 2,
              }}
            >
              <Box
                component="img"
                src="/ledger/closing_balance.svg"
                alt="Closing Balance"
                sx={{ width: "40px", height: "40px" }}
              />
            </Box>
            <Box flex={1}>
              <Typography
                sx={{
                  color: `${
                    theme.palette.mode == "dark" ? "#ABABAB" : "#707070"
                  }`,
                  fontFamily: "Roboto",
                  fontSize: "14px",
                  fontStyle: "normal",
                  fontWeight: 400,
                }}
              >
                Closing Balance
              </Typography>
              <Typography
                fontWeight="500"
                fontSize="14px"
                fontFamily="Roboto"
                sx={{
                  color: `${
                    theme.palette.mode == "dark" ? "#FFFFFF" : "#424242"
                  }`,
                }}
              >
                ₹ {summary.closing_balance || "0.00"}{" "}
                <Typography
                  component="span"
                  fontSize="14px"
                  fontWeight="500"
                  sx={{
                    display: "inline",
                    color: `${
                      theme.palette.mode == "dark" ? "#FFFFFF" : "#424242"
                    }`,
                  }}
                >
                  {parseFloat(summary.closing_balance || "0") > 0 ? "Cr" : "Dr"}
                </Typography>
              </Typography>
            </Box>
          </Box>
          <Divider />
          <Box display="flex" alignItems="center" mb={1}>
            <Box
              sx={{
                padding: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 2,
              }}
            >
              <Box
                component="img"
                src="/ledger/unbilled_charges.svg"
                alt="Unbilled Charges"
                sx={{ width: "40px", height: "40px" }}
              />
            </Box>
            <Box flex={1}>
              <Typography
                sx={{
                  color: `${
                    theme.palette.mode == "dark" ? "#ABABAB" : "#707070"
                  }`,
                  fontFamily: "Roboto",
                  fontSize: "14px",
                  fontStyle: "normal",
                  fontWeight: 400,
                }}
              >
                Unbilled Charges
              </Typography>
              <Typography
                fontWeight="500"
                fontSize="14px"
                fontFamily="Roboto"
                sx={{
                  color: `${
                    theme.palette.mode == "dark" ? "#FFFFFF" : "#424242"
                  }`,
                }}
              >
                ₹ {summary.unbilled_charged || "0.00"}{" "}
                <Typography
                  component="span"
                  fontSize="14px"
                  fontWeight="500"
                  sx={{
                    display: "inline",
                    color: `${
                      theme.palette.mode == "dark" ? "#FFFFFF" : "#424242"
                    }`,
                  }}
                >
                  {parseFloat(summary.unbilled_charged || "0") > 0
                    ? "Cr"
                    : "Dr"}
                </Typography>
              </Typography>
            </Box>
          </Box>

          <Divider />

          {/* Closing Balance with Unbilled Charges */}
          <Box display="flex" alignItems="center" mb={1}>
            <Box
              sx={{
                padding: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 2,
              }}
            >
              <Box
                component="img"
                src="/ledger/closingBal_UnbilledCharges.svg"
                alt="Closing Balance with Unbilled Charges"
                sx={{ width: "40px", height: "40px" }}
              />
            </Box>
            <Box flex={1}>
              <Typography
                sx={{
                  color: `${
                    theme.palette.mode == "dark" ? "#ABABAB" : "#707070"
                  }`,
                  fontFamily: "Roboto",
                  fontSize: "14px",
                  fontStyle: "normal",
                  fontWeight: 400,
                }}
              >
                Closing Balance with Unbilled Charges
              </Typography>

              <Typography
                fontWeight="500"
                fontSize="14px"
                fontFamily="Roboto"
                sx={{
                  color: `${
                    theme.palette.mode == "dark" ? "#FFFFFF" : "#424242"
                  }`,
                }}
              >
                {(() => {
                  const closing = parseFloat(summary.closing_balance || "0");
                  const unbilled =
                    selectedLabel === "MTF Ledger"
                      ? 0
                      : parseFloat(summary.unbilled_charged || "0");
                  const total = closing - unbilled;
                  const isCredit = total > 0;
                  return (
                    <>
                      ₹ {total.toFixed(2)}{" "}
                      <Typography
                        component="span"
                        fontSize="14px"
                        fontWeight="500"
                        color="#"
                        sx={{
                          display: "inline",
                          color: `${
                            theme.palette.mode == "dark" ? "#FFFFFF" : "#424242"
                          }`,
                        }}
                      >
                        {isCredit ? "Cr" : "Dr"}
                      </Typography>
                    </>
                  );
                })()}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
      {popup.open && (
        <div
          style={{
            position: "fixed",
            top: 20,
            left: "50%",
            transform: "translateX(-50%)",
            background: popup.color,
            color: "#fff",
            padding: "12px 24px",
            borderRadius: 8,
            zIndex: 2000,
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            fontSize: 16,
          }}
        >
          {popup.message}
        </div>
      )}
    </Box>
  );
};

export default LedgerOptionsTableMv;
