// import { useState } from "react";
// import {
//   Box,
//   Button,
//   Divider,
//   Drawer,
//   List,
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   MenuItem,
//   TextField,
//   Typography,
//   useTheme,
// } from "@mui/material";
// import Image from "next/image";
// import { store, useSelector } from "store";
// import toast from "react-hot-toast";
// import styles from "../../../tax-report/tax-report-mobile/tax-report-mobile.module.css";
// import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
// import DescriptionIcon from "@mui/icons-material/Description";
// // import { pAndLService } from "services/p&l";
// // import { Loading } from "components/states/Loading";
// // import { Error as ErrorState } from "components/states/Error";
// import { PAndLApiResponse, TotalPAndL } from "types/backoffice";
// import { format, sub } from "date-fns";
// import {
//   generatePnLEquityExcelWithExcelJS,
//   generatePnLExcelWithExcelJS,
// } from "utils/generate-pnl-xls";
// import { generatePnLEquityPDF, generatePnLPDF } from "utils/generate-pnl-pdf";
// // import PnLDatePicker from "../pnl-web/PnLDatePicker";
// import { useLongLoadingToast } from "components/backoffice/tax-report/DynamicToast";
// import { pAndLService } from "services/p&l";
// import DateRangePickerNew from "../pnl-web/PnLDatePickerNew";

// const textFieldStyles = {
//   "& .MuiOutlinedInput-root": {
//     height: 48,
//     "& fieldset": {
//       borderRadius: 1,
//     },
//   },
//   "& .MuiOutlinedInput-input": {
//     height: 48,
//     padding: "0 14px",
//     boxSizing: "border-box",
//   },
// };

// const segments = [
//   "Equity",
//   "F&O",
//   "Currency",
//   "MCX Commodity",
//   // "NCDX Commodity",
// ];

// // const segmentSymbols: Record<string, string> = {
// //   Equity: "EQ",
// //   "F&O": "FO",
// //   Currency: "CUR",
// //   "MCX Commodity": "MCX",
// //   "NCDX Commodity": "NCDX",
// // };

// type SegmentData = {
//   data?: any[];
//   total_pnl?: TotalPAndL;
//   meta?: any;
//   error?: any;
// };

// export const PAndLMobile = () => {
//   const [loading, setLoading] = useState(false);
//   const [open, setOpen] = useState(false);
//   const [segment, setSegment] = useState("Equity");
//   // const [symbol, setSymbol] = useState("");
//   const [fromDate, setFromDate] = useState<Date>(
//     sub(new Date(), { months: 1 }),
//   );
//   const [toDate, setToDate] = useState<Date>(new Date());

//   const toggleDrawer = (newOpen: boolean) => () => {
//     setOpen(newOpen);
//   };
//   const { party } = useSelector((state) => state.auth);
//   const authToken = useSelector((state) => state.auth.AuthToken);
//   const secureToken = useSelector((state) => state.auth.SecureToken);
//   const Platform = useSelector((state) => state.auth.Platform);
//   const source = store.getState().auth.Source;
//   const theme = useTheme();

//   const formattedFromDate = format(new Date(fromDate), "yyyy-MM-dd");
//   const formattedToDate = format(new Date(toDate), "yyyy-MM-dd");

//   useLongLoadingToast(loading);

//   const { data: loginCredentials } = pAndLService.usePAndLLoginQuery({
//     appId: 111119,
//     envId: 6001,
//     apiKey: process.env.NEXT_PUBLIC_PANDL_LOGIN_KEY ?? "",
//   });

//   const handleSegmentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const selected = event.target.value;
//     setSegment(selected);
//     // setSymbol(segmentSymbols[selected] || "");
//   };

//   const SEGMENT_ENDPOINTS: Record<string, string> = {
//     Equity: "/StxKartBackOffice/BoApi/AgeingReport",
//     "F&O": "/api/portfolio/pnl-fo",
//     Currency: "/api/portfolio/curfo/pnl-fo",
//     "MCX Commodity": "/api/portfolio/mcx/pnl-fo",
//     "NCDX Commodity": "/api/portfolio/ncdx/pnl-fo",
//   };

//   async function fetchReportData(
//     segment: string,
//     party: string,
//     fromDate: string,
//     toDate: string,
//   ): Promise<SegmentData | PAndLApiResponse> {
//     const baseUrl = process.env.NEXT_PUBLIC_PANDL_REPORT_PRD_SERVICE_URL;
//     const baseUrlEquity = "https://backoffice.smcindiaonline.org/";

//     const endpoint = SEGMENT_ENDPOINTS[segment];

//     if (!endpoint) {
//       throw new Error(`Invalid segment: ${segment}`);
//     }
//     let url = "";

//     if (segment === "Equity") {
//       url = `${baseUrlEquity}${endpoint}`;
//     } else {
//       url = `${baseUrl}${endpoint}`;
//     }

//     const headers: Record<string, string> = {
//       "Content-Type": "application/json",
//     };
//     if (segment !== "Equity" && loginCredentials) {
//       headers["Authorization"] = `Bearer ${loginCredentials?.accessToken}`;
//     }
//     if (segment === "Equity" && authToken) headers.authtoken = authToken;
//     else if (secureToken) headers.securetoken = secureToken;
//     if (Platform) headers.platform = Platform;
//     if (source) headers.source = source;
//     let body;

//     if (segment === "Equity") {
//       body = JSON.stringify({
//         Party: party,
//         FromDate: format(new Date(fromDate), "yyyyMMdd"),
//         ToDate: format(new Date(toDate), "yyyyMMdd"),
//         WithSummary: true,
//       });
//     } else {
//       body = JSON.stringify({
//         party_code: party,
//         from_date: fromDate,
//         to_date: toDate,
//       });
//     }
//     const options = {
//       method: "POST",
//       headers,
//       body,
//     };

//     const res = await fetch(url, options);
//     let data;
//     try {
//       data = await res.json();
//     } catch {
//       data = null;
//     }
//     if (!res.ok) {
//       throw new Error(data?.error?.message || "Failed to fetch report");
//     }
//     return data;
//   }

//   const isInputValid = segment && fromDate && toDate;

//   const downloadReport = async (type: "pdf" | "xls") => {
//     if (!isInputValid) {
//       toast.error("Please select valid Segment and Date range.");
//       return;
//     }
//     setLoading(true);
//     try {
//       const data = await fetchReportData(
//         segment,
//         party,
//         formattedFromDate,
//         formattedToDate,
//       );
//       if (data?.error) {
//         toast.error(
//           data?.error?.message || "No data available for the selected period.",
//         );
//         setLoading(false);
//         return;
//       }
//       if (type === "pdf") {
//         if (segment === "Equity") {
//           await generatePnLEquityPDF(
//             segment,
//             data,
//             formattedFromDate,
//             formattedToDate,
//             party,
//           );
//         } else {
//           await generatePnLPDF(
//             segment,
//             data,
//             formattedFromDate,
//             formattedToDate,
//             party,
//           );
//         }
//       } else {
//         if (segment === "Equity") {
//           await generatePnLEquityExcelWithExcelJS(
//             segment,
//             data,
//             formattedFromDate,
//             formattedToDate,
//             party,
//             false,
//             null,
//           );
//         } else {
//           await generatePnLExcelWithExcelJS(
//             segment,
//             data,
//             formattedFromDate,
//             formattedToDate,
//             party,
//             false,
//             null,
//           );
//         }
//       }
//     } catch (error) {
//       toast.error(
//         type === "pdf"
//           ? "Failed to generate PDF report."
//           : "Failed to generate Excel report.",
//       );
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const DrawerList = (
//     <Box
//       sx={{ width: "100%" }}
//       role="presentation"
//       onClick={toggleDrawer(false)}
//     >
//       <List sx={{ listStyle: "none", padding: 0, margin: 0 }}>
//         <ListItem disablePadding sx={{ textDecoration: "none" }}>
//           <ListItemButton onClick={() => downloadReport("pdf")}>
//             <ListItemIcon sx={{ color: "red" }}>
//               <PictureAsPdfIcon />
//             </ListItemIcon>
//             <ListItemText primary="Download as PDF" />{" "}
//           </ListItemButton>
//         </ListItem>
//       </List>
//       <Divider />
//       <List sx={{ listStyle: "none", padding: 0, margin: 0 }}>
//         <ListItem disablePadding onClick={() => downloadReport("xls")}>
//           <ListItemButton>
//             <ListItemIcon sx={{ color: "green" }}>
//               <DescriptionIcon />
//             </ListItemIcon>
//             <ListItemText primary="Download as XLS" />{" "}
//           </ListItemButton>
//         </ListItem>
//       </List>
//     </Box>
//   );

//   return (
//     <Box sx={{ width: "100%", p: 0 }}>
//       <Typography
//         variant="body1"
//         sx={{
//           fontSize: "18px",
//           fontWeight: 600,
//           color: theme.palette.mode === "dark" ? "#fff" : "#282A36",
//         }}
//       >
//         Download P&L Report
//       </Typography>
//       <Box sx={{ mt: 2, mb: 4, display: "grid", gap: 2 }}>
//         <TextField
//           variant="outlined"
//           id="outlined-select-segment"
//           select
//           label="Segment"
//           value={segment}
//           onChange={handleSegmentChange}
//           fullWidth
//           size="medium"
//           sx={{
//             ...textFieldStyles,
//             "& .MuiSelect-select": {
//               display: "flex",
//               alignItems: "center",
//             },
//           }}
//         >
//           {segments?.map((segment: any) => (
//             <MenuItem key={segment} value={segment}>
//               {segment}
//             </MenuItem>
//           ))}
//         </TextField>
//         {/* <TextField
//           variant="outlined"
//           id="outlined-symbol"
//           label="Ex-Infy"
//           value={symbol}
//           disabled
//           fullWidth
//           size="medium"
//           InputProps={{
//             readOnly: true,
//           }}
//           sx={{
//             ...textFieldStyles,
//             display: "none",
//             "& .MuiInputBase-input.Mui-disabled": {
//               WebkitTextFillColor:
//                 theme.palette.mode === "dark" ? "#fff" : "#000",
//               color: theme.palette.mode === "dark" ? "#fff" : "#000",
//             },

//             "& .MuiOutlinedInput-root.Mui-disabled .MuiOutlinedInput-notchedOutline":
//               {
//                 borderColor: theme.palette.mode === "dark" ? "#555" : "#ccc",
//               },

//             "& .MuiInputLabel-root.Mui-disabled": {
//               color: theme.palette.mode === "dark" ? "#aaa" : "#666",
//             },
//             color: theme.palette.mode === "dark" ? "#fff" : "#000",
//             "& .MuiSelect-select": {
//               display: "flex",
//               alignItems: "center",
//             },
//           }}
//         /> */}
//         <Box sx={{ width: "100%", mt: 1 }}>
//           {/* <PnLDatePicker
//             fromDate={fromDate}
//             toDate={toDate}
//             setFromDate={setFromDate}
//             setToDate={setToDate}
//           /> */}
//           <DateRangePickerNew
//             fromDate={fromDate}
//             toDate={toDate}
//             setFromDate={setFromDate}
//             setToDate={setToDate}
//           />
//         </Box>
//       </Box>
//       <Box sx={{ display: "flex", justifyContent: "center", my: 10 }}>
//         <Image
//           src="/tax-report/tax-web-download.svg"
//           alt="Tax Report"
//           width={500}
//           height={500}
//           style={{ width: "200px", height: "auto" }}
//         />
//       </Box>

//       <Button
//         variant="contained"
//         fullWidth
//         onClick={toggleDrawer(true)}
//         disabled={!segment || !fromDate || !toDate || loading}
//         sx={{
//           position: "fixed",
//           bottom: 16,
//           left: 16,
//           right: 16,
//           width: "-webkit-fill-available",
//           height: 44,
//           background: "#3AA29F",
//           color: "#fff",
//           borderRadius: "8px",
//           fontSize: "16px",
//           fontWeight: 500,
//           textTransform: "none",
//           "&.Mui-disabled": {
//             backgroundColor:
//               theme.palette.mode === "dark" ? "#3AA29F" : "#bcbdbeff",
//             color: theme.palette.mode === "dark" ? "#fff" : "#5a5a5aff",
//           },
//           "&:hover": {
//             backgroundColor: "#3AA29F",
//           },
//           "&:active": {
//             backgroundColor: "#3AA29F",
//           },
//           "&:focus": {
//             backgroundColor: "#3AA29F",
//           },
//         }}
//       >
//         {loading ? (
//           <span style={{ display: "inline-flex", alignItems: "center" }}>
//             Generating
//             <span className={styles.dots} />
//           </span>
//         ) : (
//           "Download Report"
//         )}
//       </Button>
//       <Drawer
//         open={open}
//         onClose={toggleDrawer(false)}
//         anchor="bottom"
//         PaperProps={{
//           sx: { borderRadius: "8px 8px 0px 0px" },
//         }}
//       >
//         {DrawerList}
//       </Drawer>
//     </Box>
//   );
// };
