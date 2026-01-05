import toast from "react-hot-toast";
import { store } from "store";

export const columnMap: any = {
  normalLedgerColumns: [
    {
      field: "EDT",
      headerName: "Date",
      flex: 0.8,
      headerAlign: "left",
      type: "date",
      align: "left  ",
    },
    {
      field: "Segment",
      headerName: "Segment",
      filterable: true,
      flex: 0.7,
      headerAlign: "left",
      align: "left",
      type: "string",
    },
    {
      field: "NARRATION",
      headerName: "Description",
      headerAlign: "left",
      align: "left",
      type: "string",
      flex: 3.3,
      renderCell: ({ row }: any) => (
        <div
          style={{
            display: "flex",
            textAlign: "left",
            // justifyContent: 'center', // Center align text horizontally
            alignItems: "center", // Center align text vertically
            wordWrap: "break-word", // Wrap long text
            whiteSpace: "normal", // Allow text to break onto new lines
          }}
        >
          {row.NARRATION}
        </div>
      ),
    },
    {
      field: "Credit",
      headerName: "Credit",
      type: "numeric",
      headerAlign: "left",
      align: "left",
      flex: 1,
      renderCell: ({ row }: any) => {
        return parseFloat(row.Credit) > 0 ? (
          <>
            <div style={{ color: "#0CA750" }}>
              {"₹ "}
              {Math.abs(row.Credit || 0).toFixed(2)}
            </div>
          </>
        ) : (
          <>
            <div style={{ color: "#0CA750" }}>{"₹ 00.00"}</div>
          </>
        );
      },
    },
    {
      field: "Debit",
      headerName: "Debit",
      type: "numeric",
      headerAlign: "left",
      align: "left",
      flex: 1,
      renderCell: ({ row }: any) => {
        return parseFloat(row.Credit) > 0 ? (
          <>
            <div style={{ color: "#E11A1E" }}>{"₹ 00.00"}</div>
          </>
        ) : (
          <>
            <div style={{ color: "#E11A1E" }}>
              {"₹ "}
              {Math.abs(row.Debit || 0).toFixed(2)}
            </div>
          </>
        );
      },
    },
    {
      field: "RunningBal",
      headerName: "Closing Balance",
      type: "numeric",
      headerAlign: "left",
      align: "left",
      flex: 1,
      renderCell: ({ row }: any) => {
        return (
          <div
            style={{
              color: `${
                parseFloat(row.RunningBal) > 0 ? "#0CA750" : "#E11A1E"
              }`,
            }}
          >
            {`₹ ${row.RunningBal || "0.00"} ${
              parseFloat(row.RunningBal) > 0 ? "Cr" : "Dr"
            }`}
          </div>
        );
      },
    },
  ],

  marginSummaryColumns: [
    {
      field: "exchange",
      headerName: "Segment",
      type: "string",

      flex: 1,
      headerAlign: "left",
      align: "left",
    },
    {
      field: "actualMargin",
      headerName: "Actual Margin",

      type: "numeric",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      flex: 1,
      headerAlign: "left",
      align: "left",
    },
    {
      field: "peakMargin",
      headerName: "Peak Margin",

      type: "numeric",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "postedMargin",
      headerName: "Posted Margin",

      type: "numeric",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "rePledgeValue",
      headerName: (
        <>
          Repledge Value <br />
          (After SMC Haircut)
        </>
      ),

      type: "numeric",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      headerAlign: "left",
      align: "left",
      flex: 1.25,
    },
    {
      field: "cashEquivalent",
      headerName: "Cash Equivalent",

      type: "numeric",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "fixMargin",
      headerName: "Fix Margin",
      type: "numeric",

      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "pledgeValue",
      headerName: "Pledge Value",

      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      type: "numeric",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
  ],

  CollateralDetailsColumns: [
    {
      field: "scriptName",
      headerName: "Scrip Name",
      type: "string",

      flex: 2.5,
      headerAlign: "left",
      align: "left",
    },
    {
      field: "segment",
      headerName: "Segment",
      type: "string",

      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "exchgRate",
      headerName: (
        <>
          Closing
          <br /> Rate
        </>
      ),
      filterName: "Closing Rate",
      type: "numeric",
      headerAlign: "left",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      align: "left",
      flex: 1,
    },
    {
      field: "smcHairCut",
      headerName: (
        <>
          SMC
          <br /> Haircut
        </>
      ),

      type: "numeric",
      headerAlign: "left",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      align: "left",
      flex: 1,
    },
    {
      field: "pledgeQty",
      headerName: (
        <>
          Pledge
          <br /> Qty
        </>
      ),

      type: "numeric",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "pledgeValue",
      headerName: (
        <>
          Pledge
          <br /> Value
        </>
      ),
      type: "numeric",
      headerAlign: "left",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",

      align: "left",
      flex: 1.25,
    },
    {
      field: "rePledgeQty",
      headerName: (
        <>
          Repledge
          <br />
          Qty
        </>
      ),

      type: "numeric",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "rePledgeValue",
      headerName: (
        <>
          Repledge
          <br />
          Value
        </>
      ),

      type: "numeric",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      headerAlign: "left",
      align: "left",
      flex: 1.25,
    },
    {
      field: "cuspaQty",
      headerName: (
        <>
          CUSPA
          <br />
          Qty
        </>
      ),

      type: "numeric",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "cuspaValue",
      // headerName: 'CUSPA Value',
      headerName: (
        <>
          CUSPA
          <br />
          Value
        </>
      ),
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",

      type: "numeric",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
  ],

  mtfDetailsColumns: [
    {
      field: "name",
      headerName: "Scrip Name",
      type: "string",

      flex: 1,
      headerAlign: "left",
      align: "left",
    },
    {
      field: "exchange",
      headerName: "Segment",
      type: "string",

      flex: 1,
      headerAlign: "left",
      align: "left",
    },
    {
      field: "exchgRate",
      headerName: "Closing Rate",

      type: "numeric",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "mtfFundedQty",
      headerName: "MTF Funded Qty",

      type: "numeric",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "mtfFundedValue",
      headerName: (
        <>
          MTF Funded Value
          <br />
          (After SMC HC)
        </>
      ),

      type: "numeric",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "mtfCollQty",
      headerName: "MTF Collateral Qty",

      type: "numeric",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "mtfCollValue",
      headerName: (
        <>
          MTF Collateral Value
          <br />
          (After SMC HC)
        </>
      ),

      type: "numeric",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
  ],
  mtfFundedDetailsColumns: [
    {
      field: "symbol",
      headerName: "Scrip Name",
      type: "string",
      flex: 1,
      headerAlign: "left",
      align: "left",
    },
    {
      field: "exchange",
      headerName: "Segment",
      type: "string",
      flex: 1,
      headerAlign: "left",
      align: "left",
    },
    {
      field: "closingRate",
      headerName: "Closing Rate",

      type: "numeric",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "fundedQty",
      headerName: "MTF Funded Qty",
      type: "numeric",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "fundedValue",
      headerName: (
        <>
          MTF Funded Value
          <br />
          (After SMC HC)
        </>
      ),
      type: "numeric",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
  ],
  mtfCollateralDetailsColumns: [
    {
      field: "symbol",
      headerName: "Scrip Name",
      type: "string",

      flex: 1,
      headerAlign: "left",
      align: "left",
    },
    {
      field: "exchange",
      headerName: "Segment",
      type: "string",

      flex: 1,
      headerAlign: "left",
      align: "left",
    },
    {
      field: "closingRate",
      headerName: "Closing Rate",

      type: "numeric",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "collateralQty",
      headerName: "MTF Collateral Qty",

      type: "numeric",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
    {
      field: "collateralValue",
      headerName: (
        <>
          MTF Collateral Value
          <br />
          (After SMC HC)
        </>
      ),
      type: "numeric",
      valueFormatter: ({ value }: { value: number }) =>
        value?.toFixed(2) ?? "0.00",
      headerAlign: "left",
      align: "left",
      flex: 1,
    },
  ],
};

export const getColumns = (reportType: string, reportCategory: string) => {
  let columns = [];
  if (
    ReportTypes[reportType] &&
    ReportTypes[reportType].category &&
    ReportTypes[reportType].category[reportCategory]
  ) {
    columns =
      columnMap[ReportTypes[reportType].category[reportCategory].columns] || [];
  }
  return columns;
};

export const ReportTypes: any = {
  normal_ledger: {
    label: "Normal Ledger",
    value: "normal_ledger",
    defaultCategory: "normal_ledger",
    category: {
      normal_ledger: {
        label: "Normal Ledger",
        columns: "normalLedgerColumns",
        paginationMode: "server",
        dateFilter: true,
        downloadOption: true,
      },
      // margin_summary: {
      //   label: "Margin Summary",
      //   columns: "marginSummaryColumns",
      //   paginationMode: "client",
      // },
      // collateral_details: {
      //   label: "Collateral Details",
      //   columns: "CollateralDetailsColumns",
      //   paginationMode: "client",
      // },
    },
  },
  // ledger_with_margin: {
  //   label: "Ledger With Margin",
  //   value: "ledger_with_margin",
  //   defaultCategory: "ledger_with_margin",
  //   category: {
  //     ledger_with_margin: {
  //       label: "Ledger With Margin",
  //       columns: "normalLedgerColumns",
  //       paginationMode: "server",
  //       dateFilter: true,
  //       downloadOption: true,
  //     },
  //     margin_summary: {
  //       label: "Margin Summary",
  //       columns: "marginSummaryColumns",
  //       paginationMode: "client",
  //     },
  //     collateral_details: {
  //       label: "Collateral Details",
  //       columns: "CollateralDetailsColumns",
  //       paginationMode: "client",
  //     },
  //   },
  // },
  mtf_ledger: {
    label: "MTF Ledger",
    value: "mtf_ledger",
    defaultCategory: "mtf_ledger",
    category: {
      mtf_ledger: {
        label: "MTF Ledger",
        columns: "normalLedgerColumns",
        paginationMode: "server",
        dateFilter: true,
        downloadOption: true,
      },
      // mtf_details: {
      //   label: "MTF Combined Details",
      //   columns: "mtfDetailsColumns",
      //   paginationMode: "client",
      // },
      mtf_funded_details: {
        label: "MTF Funded Details",
        columns: "mtfFundedDetailsColumns",
        paginationMode: "client",
      },
      // mtf_collateral_details: {
      //   label: "MTF Collateral Details",
      //   columns: "mtfCollateralDetailsColumns",
      //   paginationMode: "client",
      // },
    },
  },
  // combined_ledger: {
  //   label: "Combined Ledger",
  //   value: "combined_ledger",
  //   defaultCategory: "combined_ledger",
  //   category: {
  //     combined_ledger: {
  //       label: "Combined Ledger",
  //       columns: "normalLedgerColumns",
  //       paginationMode: "server",
  //       dateFilter: true,
  //     },
  //   },
  // },
};

export const downloadReport = async ({
  format,
  party,
  authToken,
  secureToken,
  setLoading,
  selectedReport,
  filters,
}: {
  format: "pdf" | "xls";
  party: string;
  authToken?: string;
  secureToken?: string;
  setLoading?: (val: boolean) => void;
  selectedReport: { type: string };
  filters: {
    fromDate: string;
    toDate: string;
    shortDescription?: string;
    segment?: string;
  };
}) => {
  if (setLoading) setLoading(true);
  try {
    const url =
      format === "pdf"
        ? `${process.env.NEXT_PUBLIC_STX_DOWNLOAD_SERVICE_URL}/StxKartBackOffice/BoApi/LedgerReport`
        : `${process.env.NEXT_PUBLIC_STX_DOWNLOAD_SERVICE_URL}/StxKartBackOffice/BoApi/LedgerReportXLS`;

    const platform = store.getState().auth.Platform;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Platform: platform,
    };

    if (authToken) {
      headers["authtoken"] = authToken;
    } else if (secureToken) {
      headers["securetoken"] = secureToken;
    }

    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        ClientCode: party,
        ReportType: selectedReport.type,
        fromDate: filters.fromDate,
        toDate: filters.toDate,
        shortDescription: filters.shortDescription,
        segment: filters.segment,
      }),
    });

    if (!response.ok) {
      toast.error("Network response was not ok");
      return;
    }

    const contentType = response.headers.get("content-type");

    const isValidFile =
      format === "pdf"
        ? contentType?.includes("application/pdf") ||
          contentType?.includes("application/octet-stream")
        : contentType?.includes("application/octet-stream");

    if (!isValidFile) {
      toast.error(`The response does not contain a ${format} file`);
      return;
    }

    const blob = await response.blob();

    const extension = format === "pdf" ? "pdf" : "xlsx";
    const fileName = `${selectedReport.type}_${party}_${filters.fromDate}_to_${filters.toDate}.${extension}`;

    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(downloadUrl);
    toast.success(`${format.toUpperCase()} file downloaded successfully`);
  } catch (error) {
    console.error(`Error while downloading ${format} file:`, error);
    toast.error("Something went wrong while downloading the file");
  } finally {
    setLoading?.(false);
  }
};
