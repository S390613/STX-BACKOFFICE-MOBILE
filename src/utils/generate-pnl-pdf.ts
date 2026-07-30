import autoTable from "jspdf-autotable";
import jsPDF from "jspdf";
import {
  buyValue,
  calcEquityUnrealizedPercent,
  calcPnlEquityRealizedPercent,
  calcPnlEquityUnrealizedPercent,
  calcRealizedPercent,
  calcUnrealizedPercent,
  getFinalQty,
  getFinalQtyDownload,
  getPurchaseAmt,
  getPurchaseQuantity,
  getSellAmt,
  getSellQuantity,
  sellValue,
} from "./helperFunctions";

export const generatePnLPDF = (
  segment: string,
  data: any,
  fromDate: string,
  toDate: string,
  party: string,
  isCombined: boolean = false,
  combinedDoc: jsPDF | null = null,
) => {
  const doc = isCombined && combinedDoc ? combinedDoc : new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  if (isCombined && combinedDoc) {
    doc.addPage("a4", "landscape");
  }

  doc.addImage("/stoxkart.png", "PNG", 5, 5, 30, 10);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Stoxkart", doc.internal.pageSize.getWidth() / 2, 12, {
    align: "center",
  });
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text(
    "11/6B, Shanti Chamber, Pusa Road, New Delhi - 110005",
    doc.internal.pageSize.getWidth() / 2,
    16,
    { align: "center" },
  );
  doc.text(
    "Tel: 1800113331, 011-40820400",
    doc.internal.pageSize.getWidth() / 2,
    20,
    { align: "center" },
  );
  doc.text(
    "Email: contact@stoxkart.com  Website: www.stoxkart.com",
    doc.internal.pageSize.getWidth() / 2,
    24,
    { align: "center" },
  );
  doc.text(
    "SEBI Reg. No. INZ000196835, CIN: U67100DL2009FLC397463",
    doc.internal.pageSize.getWidth() / 2,
    28,
    { align: "center" },
  );

  // 👇 Add report title
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.text("P&L Report", 4, 36);

  const realized = Number(
    data?.total_pnl?.total_realized_pnl ?? 0,
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const unrealized = Number(
    data?.total_pnl?.total_unrealized_pnl ?? 0,
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const brokrage = Number(data?.total_pnl?.total_brokerage || 0).toLocaleString(
    "en-IN",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    },
  );

  const total_exch_txn_tax = Number(
    data?.total_pnl?.total_exch_txn_tax || 0,
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const total_stt = Number(data?.total_pnl?.total_stt || 0).toLocaleString(
    "en-IN",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    },
  );
  const total_sebi_tax = Number(
    data?.total_pnl?.total_sebi_tax || 0,
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const total_stamp_duty = Number(
    data?.total_pnl?.total_stamp_duty || 0,
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const total_service_tax = Number(
    data?.total_pnl?.total_service_tax || 0,
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const total_other_charges = Number(
    data?.total_pnl?.total_other_charges || 0,
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const total_charges = Number(
    (data?.total_pnl?.total_charges || 0) + (data?.total_pnl?.total_stt || 0),
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  // 👇 Client details
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text(`Client ID: ${party}`, 4, 44);

  doc.setFont("helvetica", "bold");
  doc.text(`P&L Statement for ${segment} from ${fromDate} to ${toDate}`, 4, 52);

  doc.setFont("helvetica", "bold");
  doc.text("Summary", 4, 60);

  doc.setFont("helvetica", "normal");
  doc.text(`Other Credit & Debit: 0`, 4, 68);
  doc.text(`Realized P&L: ${realized}`, 4, 72);
  doc.text(`Unrealized P&L: ${unrealized}`, 4, 76);

  doc.setFont("helvetica", "bold");
  doc.text(`Charges & Taxes`, 4, 84);

  doc.setFont("helvetica", "normal");
  doc.text(`Brokerage :    ${brokrage}`, 4, 92);
  doc.text(`Exchange Transaction Charges :    ${total_exch_txn_tax}`, 4, 96);
  doc.text(`Securities Transaction Tax (STT) :    ${total_stt}`, 4, 100);
  doc.text(`SEBI Turnover Fees :    ${total_sebi_tax}`, 4, 104);
  doc.text(`Stamp Duty :    ${total_stamp_duty}`, 4, 108);
  doc.text(`GST :    ${total_service_tax}`, 4, 112);
  doc.text(`Other Charges :    ${total_other_charges}`, 4, 116);
  doc.setFont("helvetica", "bold");
  doc.text(`Total :    ${total_charges}`, 4, 120);

  const records = data?.data || [];

  const columns = [
    { header: "S.No", key: "sno" },
    { header: "Symbol", key: "symbol" },
    { header: "ISIN", key: "isin" },
    { header: "B/F Qty", key: "bf_qty" },
    { header: "B/F Value", key: "bf_amt" },
    { header: "Quantity", key: "qty" },
    { header: "Buy Value", key: "buy_value" },
    { header: "Sell Value", key: "sell_value" },
    { header: "Realised P&L", key: "realized_pnl" },
    { header: "Realised P&L (%)", key: "realized_pct" },
    { header: "Previous Close", key: "cl_rate" },
    { header: "Open Qty", key: "open_qty" },
    // { header: "Open Qty Type", key: "open_qty_type" },
    { header: "Open Value", key: "open_value" },
    { header: "Unrealised P&L", key: "unrealized_pnl" },
    { header: "Unrealised P&L (%)", key: "unrealized_pct" },
  ];

  const tableBody = records.map((rec: any, index: number) => {
    const qty = getFinalQtyDownload(rec);
    return {
      sno: index + 1,
      symbol: rec?.contractname ?? "-",
      isin: rec?.isin ?? "-",
      bf_qty: rec?.bf_qty ?? "-",
      bf_amt: rec?.bf_amt ?? "-",
      qty,
      buy_value: buyValue(
        getPurchaseAmt(rec.purchase_amt, rec.bf_amt, rec.ex_amt),
        getPurchaseQuantity(rec.purchase_qty, rec.bf_qty, rec.ex_qty),
        Number(getFinalQtyDownload(rec)),
      )?.toFixed(2),
      sell_value: sellValue(
        getSellAmt(rec.sell_amt, rec.bf_amt, rec.ass_amt),
        getSellQuantity(rec.sell_qty, rec.bf_qty, rec.ass_qty),
        Number(getFinalQtyDownload(rec)),
      )?.toFixed(2),
      realized_pnl: Number(rec.realized_pnl ?? 0).toFixed(2),
      realized_pct: calcRealizedPercent(rec).toFixed(2),
      cl_rate: Number(rec.cl_rate ?? 0).toFixed(2),
      open_qty: rec.net_qty,
      // open_qty_type: rec.open_qty_type ?? "0",
      open_value: rec.open_value ?? "0",
      unrealized_pnl: Number(rec.unrealized_pnl ?? 0).toFixed(2),
      unrealized_pct: calcUnrealizedPercent(rec).toFixed(2),
    };
  });

  autoTable(doc, {
    startY: 128,
    margin: { left: 4 },
    head: [columns.map((col) => col.header)],
    body: tableBody.map((row: any) => columns.map((col) => row[col.key])),
    styles: { fontSize: 7 },
    headStyles: { fillColor: [58, 162, 159], textColor: [255, 255, 255] },
    theme: "grid",
    tableWidth: doc.internal.pageSize.getWidth() * 0.95,
    bodyStyles: {
      textColor: [0, 0, 0], // black text
    },
  });

  if (!isCombined) {
    const fileName = `P&LReport_${party}_${fromDate}_to_${toDate}.pdf`;
    doc.save(fileName);
  }

  return doc;
};

export const generatePnLEquityPDF = (
  segment: string,
  data: any,
  fromDate: string,
  toDate: string,
  party: string,
  isCombined: boolean = false,
  combinedDoc: jsPDF | null = null,
) => {
  const doc = isCombined && combinedDoc ? combinedDoc : new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  if (isCombined && combinedDoc) {
    doc.addPage("a4", "landscape");
  }

  doc.addImage("/stoxkart.png", "PNG", 5, 5, 30, 10);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Stoxkart", doc.internal.pageSize.getWidth() / 2, 12, {
    align: "center",
  });
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text(
    "11/6B, Shanti Chamber, Pusa Road, New Delhi - 110005",
    doc.internal.pageSize.getWidth() / 2,
    16,
    { align: "center" },
  );
  doc.text(
    "Tel: 1800113331, 011-40820400",
    doc.internal.pageSize.getWidth() / 2,
    20,
    { align: "center" },
  );
  doc.text(
    "Email: contact@stoxkart.com  Website: www.stoxkart.com",
    doc.internal.pageSize.getWidth() / 2,
    24,
    { align: "center" },
  );
  doc.text(
    "SEBI Reg. No. INZ000196835, CIN: U67100DL2009FLC397463",
    doc.internal.pageSize.getWidth() / 2,
    28,
    { align: "center" },
  );

  // 👇 Add report title
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.text("P&L Report", 4, 36);

  const charges = Number(data?.data?.Charges ?? 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const stt = Number(data?.data?.STT ?? 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const total_charges = Number(
    (data?.data?.Charges ?? 0) + (data?.data?.STT ?? 0),
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const realized = Number(data?.data?.Realise ?? 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const unrealized = Number(data?.data?.Unrealise ?? 0).toLocaleString(
    "en-IN",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    },
  );

  // 👇 Client details
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text(`Client ID: ${party}`, 4, 44);

  doc.setFont("helvetica", "bold");
  doc.text(`P&L Statement for ${segment} from ${fromDate} to ${toDate}`, 4, 52);

  doc.setFont("helvetica", "bold");
  doc.text("Summary", 4, 60);

  doc.setFont("helvetica", "normal");
  doc.text(`Other Credit & Debit: 0`, 4, 68);
  doc.text(`Realized P&L: ${realized}`, 4, 72);
  doc.text(`Unrealized P&L: ${unrealized}`, 4, 76);

  doc.setFont("helvetica", "bold");
  doc.text("Charges & Taxes", 4, 84);

  doc.setFont("helvetica", "normal");
  doc.text(`Charges: ${charges}`, 4, 92);
  doc.text(`STT: ${stt}`, 4, 96);
  doc.text(`Total: ${total_charges}`, 4, 100);

  const records = data?.data?.AgeingEntries || [];

  const columns = [
    { header: "S.No", key: "sno" },
    { header: "Name", key: "Name" },
    { header: "ISIN", key: "Isin" },
    { header: "Quantity", key: "qty" },
    { header: "Buy Value", key: "buy_value" },
    { header: "Sell Value", key: "sell_value" },
    { header: "Realised P&L", key: "realized_pnl" },
    { header: "Realised P&L (%)", key: "realized_pct" },
    { header: "Previous Close", key: "cl_rate" },
    { header: "Open Qty", key: "open_qty" },
    // { header: "Open Qty Type", key: "open_qty_type" },
    { header: "Open Value", key: "open_value" },
    { header: "Unrealised P&L", key: "unrealized_pnl" },
    { header: "Unrealised P&L (%)", key: "unrealized_pct" },
  ];

  const tableBody = records.map((rec: any, index: number) => {
    return {
      sno: index + 1,
      Name: rec?.Name ?? "",
      Isin: rec?.Isin ?? "",
      qty: Number(rec?.BuyQTY + rec?.OPQTY) ?? 0,
      buy_value: (rec?.BuyValue + rec?.OPValue)?.toFixed(2),
      sell_value: rec?.SellVal?.toFixed(2),
      realized_pnl: Number(rec?.Realise ?? 0).toFixed(2),
      realized_pct: calcPnlEquityRealizedPercent(
        rec?.Realise,
        rec?.BuyValue + rec?.OPValue,
      ).toFixed(2),
      cl_rate: Number(rec?.MKTRate ?? 0).toFixed(2),
      open_qty: Number(rec?.Holding ?? 0),
      // open_qty_type: Number(rec?.open_qty_type ?? 0),
      open_value: Number(rec?.HoldVal ?? 0)?.toFixed(2),
      unrealized_pnl: Number(rec.Unrealise ?? 0).toFixed(2),
      unrealized_pct: calcEquityUnrealizedPercent(rec).toFixed(2),
    };
  });

  autoTable(doc, {
    startY: 108,
    margin: { left: 4 },
    head: [columns.map((col) => col.header)],
    body: tableBody.map((row: any) => columns.map((col) => row[col.key])),
    styles: { fontSize: 7 },
    headStyles: { fillColor: [58, 162, 159], textColor: [255, 255, 255] },
    theme: "grid",
    tableWidth: doc.internal.pageSize.getWidth() * 0.95,
    bodyStyles: {
      textColor: [0, 0, 0], // black text
    },
  });

  if (!isCombined) {
    const fileName = `P&LReport_${party}_${fromDate}_to_${toDate}.pdf`;
    doc.save(fileName);
  }

  return doc;
};

export const downloadPnLAllSegmentsPDF = (
  segmentsData: any,
  fromDate: string,
  toDate: string,
  party: string,
) => {
  const segmentOrder = ["equity", "fo", "mcx_commodity", "currency"];
  const segmentLabelMap: Record<string, string> = {
    equity: "Equity",
    fo: "F&O",
    mcx_commodity: "Commodity",
    currency: "Currency",
  };

  let doc: jsPDF | undefined;

  for (const key of segmentOrder) {
    const segment = segmentsData[key];
    if (!segment) continue;

    const label = segmentLabelMap[key];

    if (key === "equity") {
      doc = generatePnLEquityPDF(
        label,
        segment,
        fromDate,
        toDate,
        party,
        true,
        doc ?? null,
      );
    } else {
      doc = generatePnLPDF(
        label,
        segment,
        fromDate,
        toDate,
        party,
        true,
        doc ?? null,
      );
    }
  }

  if (!doc) return;

  const fileName = `P&L_${party}_${fromDate}_to_${toDate}.pdf`;
  doc.save(fileName);
};

// export const generateTaxPDF = (
//   data: any,
//   fromDate: string,
//   toDate: string,
//   party: string
// ) => {
//   const doc = new jsPDF({
//     orientation: "landscape",
//     unit: "mm",
//     format: "a4",
//   });

//   doc.addImage("/stoxkart.png", "PNG", 5, 5, 40, 15);

//   doc.setFontSize(11);
//   doc.setFont("helvetica", "bold");
//   doc.text("STOXKART", doc.internal.pageSize.getWidth() / 2, 12, {
//     align: "center",
//   });
//   doc.setFontSize(9);
//   doc.setFont("helvetica", "normal");
//   doc.text(
//     "11/6B, Shanti Chamber, Pusa Road, New Delhi - 110005",
//     doc.internal.pageSize.getWidth() / 2,
//     16,
//     { align: "center" }
//   );
//   doc.text(
//     "Tel: 1800113331, 011-40820400",
//     doc.internal.pageSize.getWidth() / 2,
//     20,
//     { align: "center" }
//   );
//   doc.text(
//     "Email: contact@stoxkart.com  Website: www.stoxkart.com",
//     doc.internal.pageSize.getWidth() / 2,
//     24,
//     { align: "center" }
//   );
//   doc.text(
//     "SEBI Reg. No. INZ000196835, CIN: U67100DL2009FLC397463",
//     doc.internal.pageSize.getWidth() / 2,
//     28,
//     { align: "center" }
//   );

//   // 👇 Add report title
//   doc.setFontSize(9);
//   doc.setFont("helvetica", "bold");
//   doc.text("Tax Report", 4, 36);

//   const realized = Number(
//     data?.total_pnl?.total_realized_pnl || 0
//   ).toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   });
//   const unrealized = Number(
//     data?.total_pnl?.total_unrealized_pnl || 0
//   ).toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   });

//   // 👇 Client details
//   doc.setFontSize(9);
//   doc.setFont("helvetica", "normal");
//   doc.text(`Client ID: ${party}`, 4, 40);
//   doc.text(`Period: ${fromDate} to ${toDate}`, 4, 44);
//   doc.text(`Realized P&L: ${realized}`, 4, 48);
//   doc.text(`Unrealized P&L: ${unrealized}`, 4, 52);

//   const records = data?.data || [];

//   if (!records.length) {
//     alert("No records available to export.");
//     return;
//   } else {
//     const columns = [
//       { header: "S.No", dataKey: "sno" },
//       { header: "Symbol", dataKey: "symbol" },
//       { header: "Expiry", dataKey: "expiry_date" },
//       { header: "Ins Type", dataKey: "inst_type" },
//       { header: "Strike", dataKey: "strike_price" },
//       { header: "Option Type", dataKey: "option_type" },
//       { header: "Net Qty", dataKey: "net_qty" },
//       { header: "Avg Rate", dataKey: "avg_rate" },
//       { header: "BF Qty", dataKey: "bf_qty" },
//       { header: "BF Rate", dataKey: "bf_rate" },
//       { header: "BF Amt", dataKey: "bf_amt" },
//       { header: "Purchase Qty", dataKey: "purchase_qty" },
//       { header: "Purchase Rate", dataKey: "purchase_rate" },
//       { header: "Purchase Amt", dataKey: "purchase_amt" },
//       { header: "Sell Qty", dataKey: "sell_qty" },
//       { header: "Sell Rate", dataKey: "sell_rate" },
//       { header: "Sell Amt", dataKey: "sell_amt" },
//       { header: "Ass/Ex Qty", dataKey: "exc_ass_qty" },
//       { header: "Ass/Ex Amount", dataKey: "exc_ass_amt" },
//       { header: "STT", dataKey: "stt" },
//       { header: "Charges", dataKey: "charges" },
//       { header: "Realised P&L", dataKey: "realized_pnl" },
//       { header: "Unrealised P&L", dataKey: "unrealized_pnl" },
//     ];

//     const tableBody = records.map((rec: any, index: number) => ({
//       sno: index + 1,
//       symbol: rec.symbol || "",
//       expiry_date: rec.expiry_date || "",
//       inst_type: rec.inst_type || "",
//       strike_price: Number(rec.strike_price || 0).toFixed(2),
//       option_type: rec.option_type || "",
//       net_qty: Number(rec.net_qty || 0).toFixed(0),
//       avg_rate: Number(rec.avg_rate || 0).toFixed(2),
//       bf_qty: Number(rec.bf_qty || 0).toFixed(0),
//       bf_rate: Number(rec.bf_rate || 0).toFixed(2),
//       bf_amt: Number(rec.bf_amt || 0).toFixed(2),
//       purchase_qty: Number(rec.purchase_qty || 0).toFixed(0),
//       purchase_rate: Number(rec.purchase_rate || 0).toFixed(2),
//       purchase_amt: Number(rec.purchase_amt || 0).toFixed(2),
//       sell_qty: Number(rec.sell_qty || 0).toFixed(0),
//       sell_rate: Number(rec.sell_rate || 0).toFixed(2),
//       sell_amt: Number(rec.sell_amt || 0).toFixed(2),
//       exc_ass_qty: Number(rec.exc_ass_qty || 0).toFixed(0),
//       exc_ass_amt: Number(rec.exc_ass_amt || 0).toFixed(2),
//       stt: Number(rec.stt || 0).toFixed(2),
//       charges: Number(rec.charges || 0).toFixed(2),
//       realized_pnl: Number(rec.realized_pnl || 0).toFixed(2),
//       unrealized_pnl: Number(rec.unrealized_pnl || 0).toFixed(2),
//     }));

//     autoTable(doc, {
//       startY: 60,
//       margin: { left: 4 },
//       head: [columns.map((col) => col.header)],
//       body: tableBody.map((row: any) => columns.map((col) => row[col.dataKey])),
//       styles: { fontSize: 6 },
//       headStyles: { fillColor: [58, 162, 159], textColor: [255, 255, 255] },
//       theme: "grid",
//       tableWidth: doc.internal.pageSize.getWidth() * 0.97,
//     });
//   }

//   const fileName = `TaxReport_${party}_${fromDate}_to_${toDate}.pdf`;
//   doc.save(fileName);
// };
