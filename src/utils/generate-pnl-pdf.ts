import autoTable from "jspdf-autotable";
import jsPDF from "jspdf";

export const generatePnLPDF = (
  data: any,
  fromDate: string,
  toDate: string,
  party: string
  // clientName: string,
  // pan: string
) => {
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  // 👇 Add logo image at top-left
  doc.addImage("/stoxkart.png", "PNG", 5, 5, 30, 10);

  // 👇 Add company address info in center top
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text(
    "SMC GLOBAL SECURITIES LTD",
    doc.internal.pageSize.getWidth() / 2,
    12,
    {
      align: "center",
    }
  );
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text(
    "11/6B, Shanti Chamber, Pusa Road, New Delhi - 110005",
    doc.internal.pageSize.getWidth() / 2,
    16,
    { align: "center" }
  );
  doc.text(
    "Tel: 91-11-30111000, 40753333 Fax: 91-11-25754365",
    doc.internal.pageSize.getWidth() / 2,
    20,
    { align: "center" }
  );
  doc.text(
    "Email: smc@smcindiaonline.com  Website: www.smcindiaonline.com",
    doc.internal.pageSize.getWidth() / 2,
    24,
    { align: "center" }
  );
  doc.text(
    "SEBI Reg. No. INZ000199438, CIN: L74899DL1994PLC063609",
    doc.internal.pageSize.getWidth() / 2,
    28,
    { align: "center" }
  );

  // 👇 Add report title
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.text("P&L Report", 4, 36);

  const realized = Number(
    data?.total_pnl?.total_realized_pnl || 0
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const unrealized = Number(
    data?.total_pnl?.total_unrealized_pnl || 0
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  // 👇 Client details
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text(`Client ID: ${party}`, 4, 40);
  // doc.text(`Client Name: ${clientName}`, 14, 66);
  // doc.text(`PAN: ${pan}`, 14, 72);
  doc.text(`Period: ${fromDate} to ${toDate}`, 4, 44);
  doc.text(`Realized P&L: ${realized}`, 4, 48);
  doc.text(`Unrealized P&L: ${unrealized}`, 4, 52);

  const records = data?.data || [];

  if (!records.length) {
    alert("No records available to export.");
    return;
    // doc.setFontSize(12);
    // doc.text("No records available.", 120, 120);
  } else {
    const columns = [
      { header: "S.No", dataKey: "sno" },
      { header: "Symbol", dataKey: "symbol" },
      { header: "Expiry", dataKey: "expiry_date" },
      { header: "Ins Type", dataKey: "inst_type" },
      { header: "Strike", dataKey: "strike_price" },
      { header: "Option Type", dataKey: "option_type" },
      { header: "Net Qty", dataKey: "net_qty" },
      { header: "Avg Rate", dataKey: "avg_rate" },
      { header: "BF Qty", dataKey: "bf_qty" },
      { header: "BF Rate", dataKey: "bf_rate" },
      { header: "BF Amt", dataKey: "bf_amt" },
      { header: "Purchase Qty", dataKey: "purchase_qty" },
      { header: "Purchase Rate", dataKey: "purchase_rate" },
      { header: "Purchase Amt", dataKey: "purchase_amt" },
      { header: "Sell Qty", dataKey: "sell_qty" },
      { header: "Sell Rate", dataKey: "sell_rate" },
      { header: "Sell Amt", dataKey: "sell_amt" },
      { header: "Ass/Ex Qty", dataKey: "exc_ass_qty" },
      { header: "Ass/Ex Amount", dataKey: "exc_ass_amt" },
      { header: "STT", dataKey: "stt" },
      { header: "Charges", dataKey: "charges" },
      { header: "Realised P&L", dataKey: "realized_pnl" },
      { header: "Unrealised P&L", dataKey: "unrealized_pnl" },
    ];

    const tableBody = records.map((rec: any, index: number) => ({
      sno: index + 1,
      symbol: rec.symbol || "",
      expiry_date: rec.expiry_date || "",
      inst_type: rec.inst_type || "",
      strike_price: Number(rec.strike_price || 0).toFixed(2),
      option_type: rec.option_type || "",
      net_qty: Number(rec.net_qty || 0).toFixed(0),
      avg_rate: Number(rec.avg_rate || 0).toFixed(2),
      bf_qty: Number(rec.bf_qty || 0).toFixed(0),
      bf_rate: Number(rec.bf_rate || 0).toFixed(2),
      bf_amt: Number(rec.bf_amt || 0).toFixed(2),
      purchase_qty: Number(rec.purchase_qty || 0).toFixed(0),
      purchase_rate: Number(rec.purchase_rate || 0).toFixed(2),
      purchase_amt: Number(rec.purchase_amt || 0).toFixed(2),
      sell_qty: Number(rec.sell_qty || 0).toFixed(0),
      sell_rate: Number(rec.sell_rate || 0).toFixed(2),
      sell_amt: Number(rec.sell_amt || 0).toFixed(2),
      exc_ass_qty: Number(rec.exc_ass_qty || 0).toFixed(0),
      exc_ass_amt: Number(rec.exc_ass_amt || 0).toFixed(2),
      stt: Number(rec.stt || 0).toFixed(2),
      charges: Number(rec.charges || 0).toFixed(2),
      realized_pnl: Number(rec.realized_pnl || 0).toFixed(2),
      unrealized_pnl: Number(rec.unrealized_pnl || 0).toFixed(2),
    }));

    autoTable(doc, {
      startY: 60,
      margin: { left: 4 },
      head: [columns.map((col) => col.header)],
      body: tableBody.map((row: any) => columns.map((col) => row[col.dataKey])),
      styles: { fontSize: 6 },
      headStyles: { fillColor: [58, 162, 159], textColor: [255, 255, 255] },
      theme: "grid",
      tableWidth: doc.internal.pageSize.getWidth() * 0.97,
      bodyStyles: {
        textColor: [0, 0, 0], // black text
      },
    });
  }

  const fileName = `P&LReport_${party}_${fromDate}_to_${toDate}.pdf`;
  doc.save(fileName);
};

export const generateTaxPDF = (
  data: any,
  fromDate: string,
  toDate: string,
  party: string
  // clientName: string,
  // pan: string
) => {
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  // 👇 Add logo image at top-left
  doc.addImage("/stoxkart.png", "PNG", 5, 5, 40, 15);

  // 👇 Add company address info in center top
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("STOXKART", doc.internal.pageSize.getWidth() / 2, 12, {
    align: "center",
  });
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text(
    "11/6B, Shanti Chamber, Pusa Road, New Delhi - 110005",
    doc.internal.pageSize.getWidth() / 2,
    16,
    { align: "center" }
  );
  doc.text(
    "Tel: 1800113331, 011-40820400",
    doc.internal.pageSize.getWidth() / 2,
    20,
    { align: "center" }
  );
  doc.text(
    "Email: contact@stoxkart.com  Website: www.stoxkart.com",
    doc.internal.pageSize.getWidth() / 2,
    24,
    { align: "center" }
  );
  doc.text(
    "SEBI Reg. No. INZ000196835, CIN: U67100DL2009FLC397463",
    doc.internal.pageSize.getWidth() / 2,
    28,
    { align: "center" }
  );

  // 👇 Add report title
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.text("Tax Report", 4, 36);

  const realized = Number(
    data?.total_pnl?.total_realized_pnl || 0
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const unrealized = Number(
    data?.total_pnl?.total_unrealized_pnl || 0
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  // 👇 Client details
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text(`Client ID: ${party}`, 4, 40);
  // doc.text(`Client Name: ${clientName}`, 14, 66);
  // doc.text(`PAN: ${pan}`, 14, 72);
  doc.text(`Period: ${fromDate} to ${toDate}`, 4, 44);
  doc.text(`Realized P&L: ${realized}`, 4, 48);
  doc.text(`Unrealized P&L: ${unrealized}`, 4, 52);

  const records = data?.data || [];

  if (!records.length) {
    alert("No records available to export.");
    return;
    // doc.setFontSize(12);
    // doc.text("No records available.", 120, 120);
  } else {
    const columns = [
      { header: "S.No", dataKey: "sno" },
      { header: "Symbol", dataKey: "symbol" },
      { header: "Expiry", dataKey: "expiry_date" },
      { header: "Ins Type", dataKey: "inst_type" },
      { header: "Strike", dataKey: "strike_price" },
      { header: "Option Type", dataKey: "option_type" },
      { header: "Net Qty", dataKey: "net_qty" },
      { header: "Avg Rate", dataKey: "avg_rate" },
      { header: "BF Qty", dataKey: "bf_qty" },
      { header: "BF Rate", dataKey: "bf_rate" },
      { header: "BF Amt", dataKey: "bf_amt" },
      { header: "Purchase Qty", dataKey: "purchase_qty" },
      { header: "Purchase Rate", dataKey: "purchase_rate" },
      { header: "Purchase Amt", dataKey: "purchase_amt" },
      { header: "Sell Qty", dataKey: "sell_qty" },
      { header: "Sell Rate", dataKey: "sell_rate" },
      { header: "Sell Amt", dataKey: "sell_amt" },
      { header: "Ass/Ex Qty", dataKey: "exc_ass_qty" },
      { header: "Ass/Ex Amount", dataKey: "exc_ass_amt" },
      { header: "STT", dataKey: "stt" },
      { header: "Charges", dataKey: "charges" },
      { header: "Realised P&L", dataKey: "realized_pnl" },
      { header: "Unrealised P&L", dataKey: "unrealized_pnl" },
    ];

    const tableBody = records.map((rec: any, index: number) => ({
      sno: index + 1,
      symbol: rec.symbol || "",
      expiry_date: rec.expiry_date || "",
      inst_type: rec.inst_type || "",
      strike_price: Number(rec.strike_price || 0).toFixed(2),
      option_type: rec.option_type || "",
      net_qty: Number(rec.net_qty || 0).toFixed(0),
      avg_rate: Number(rec.avg_rate || 0).toFixed(2),
      bf_qty: Number(rec.bf_qty || 0).toFixed(0),
      bf_rate: Number(rec.bf_rate || 0).toFixed(2),
      bf_amt: Number(rec.bf_amt || 0).toFixed(2),
      purchase_qty: Number(rec.purchase_qty || 0).toFixed(0),
      purchase_rate: Number(rec.purchase_rate || 0).toFixed(2),
      purchase_amt: Number(rec.purchase_amt || 0).toFixed(2),
      sell_qty: Number(rec.sell_qty || 0).toFixed(0),
      sell_rate: Number(rec.sell_rate || 0).toFixed(2),
      sell_amt: Number(rec.sell_amt || 0).toFixed(2),
      exc_ass_qty: Number(rec.exc_ass_qty || 0).toFixed(0),
      exc_ass_amt: Number(rec.exc_ass_amt || 0).toFixed(2),
      stt: Number(rec.stt || 0).toFixed(2),
      charges: Number(rec.charges || 0).toFixed(2),
      realized_pnl: Number(rec.realized_pnl || 0).toFixed(2),
      unrealized_pnl: Number(rec.unrealized_pnl || 0).toFixed(2),
    }));

    autoTable(doc, {
      startY: 60,
      margin: { left: 4 },
      head: [columns.map((col) => col.header)],
      body: tableBody.map((row: any) => columns.map((col) => row[col.dataKey])),
      styles: { fontSize: 6 },
      headStyles: { fillColor: [58, 162, 159], textColor: [255, 255, 255] },
      theme: "grid",
      tableWidth: doc.internal.pageSize.getWidth() * 0.97,
    });
  }

  const fileName = `TaxReport_${party}_${fromDate}_to_${toDate}.pdf`;
  doc.save(fileName);
};
