import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

async function fetchImageBuffer(url: any) {
  const response = await fetch(url);
  return await response.arrayBuffer();
}

export const generatePnLExcelWithExcelJS = async (
  data: any,
  fromDate: string,
  toDate: string,
  party: string
) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("P&L Report");

  const logoUrl = "/stoxkart.png";
  const imageBuffer = await fetchImageBuffer(logoUrl);

  // Add image to workbook
  const imageId = workbook.addImage({
    buffer: imageBuffer,
    extension: "png",
  });

  worksheet.addImage(imageId, {
    tl: { col: 0, row: 0 },
    ext: { width: 150, height: 70 },
  });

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

  // Header text (merged cells with styles)
  worksheet.mergeCells("A1:W1");
  const headerCell = worksheet.getCell("A1");
  headerCell.value = "SMC GLOBAL SECURITIES LTD";
  headerCell.font = { size: 16, bold: true };
  headerCell.alignment = { horizontal: "center", vertical: "middle" };

  worksheet.mergeCells("A2:W2");
  worksheet.getCell("A2").value =
    "11/6B, Shanti Chamber, Pusa Road, New Delhi - 110005";
  worksheet.getCell("A2").alignment = { horizontal: "center" };

  worksheet.mergeCells("A3:W3");
  worksheet.getCell("A3").value =
    "Tel: 91-11-30111000, 40753333 Fax: 91-11-25754365";
  worksheet.getCell("A3").alignment = { horizontal: "center" };

  worksheet.mergeCells("A4:W4");
  worksheet.getCell("A4").value =
    "Email: smc@smcindiaonline.com  Website: www.smcindiaonline.com";
  worksheet.getCell("A4").alignment = { horizontal: "center" };

  worksheet.mergeCells("A5:W5");
  worksheet.getCell("A5").value =
    "SEBI Reg. No. INZ000199438, CIN: L74899DL1994PLC063609";
  worksheet.getCell("A5").alignment = { horizontal: "center" };

  worksheet.getCell("A7").value = "P&L Report";
  worksheet.getCell("A7").font = { size: 14, bold: true };

  worksheet.getCell("A8").value = `Period: ${fromDate} to ${toDate}`;

  worksheet.getCell("A9").value = `Client ID: ${party}`;
  worksheet.getCell("A10").value = `Realized P&L: ${realized}`;
  worksheet.getCell("A11").value = `Unrealized P&L: ${unrealized}`;
  worksheet.addRow([]);
  // Define columns headers
  const columns = [
    "S.No",
    "Symbol",
    "Expiry",
    "Ins Type",
    "Strike",
    "Option Type",
    "Net Qty",
    "Avg Rate",
    "BF Qty",
    "BF Rate",
    "BF Amt",
    "Purchase Qty",
    "Purchase Rate",
    "Purchase Amt",
    "Sell Qty",
    "Sell Rate",
    "Sell Amt",
    "Ass/Ex Qty",
    "Ass/Ex Amount",
    "STT",
    "Charges",
    "Realised P&L",
    "Unrealised P&L",
  ];

  const headerRow = worksheet.addRow(columns);

  headerRow.height = 30;

  // Style headers - background, font color, bold, center align, border
  headerRow.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "3AA29F" },
    };
    cell.alignment = { horizontal: "center", vertical: "middle" };
    cell.border = {
      top: { style: "thin" },
      left: { style: "thin" },
      bottom: { style: "thin" },
      right: { style: "thin" },
    };
  });

  // Add data rows, start from row 12
  (data.data || []).forEach((rec: any, index: number) => {
    const rowData = [
      index + 1,
      rec.symbol || "",
      rec.expiry_date || "",
      rec.inst_type || "",
      parseFloat(rec.strike_price || 0).toFixed(2),
      rec.option_type || "",
      parseInt(rec.net_qty || 0),
      parseFloat(rec.avg_rate || 0).toFixed(2),
      parseInt(rec.bf_qty || 0),
      parseFloat(rec.bf_rate || 0).toFixed(2),
      parseFloat(rec.bf_amt || 0).toFixed(2),
      parseInt(rec.purchase_qty || 0),
      parseFloat(rec.purchase_rate || 0).toFixed(2),
      parseFloat(rec.purchase_amt || 0).toFixed(2),
      parseInt(rec.sell_qty || 0),
      parseFloat(rec.sell_rate || 0).toFixed(2),
      parseFloat(rec.sell_amt || 0).toFixed(2),
      parseInt(rec.exc_ass_qty || 0),
      parseFloat(rec.exc_ass_amt || 0).toFixed(2),
      parseFloat(rec.stt || 0).toFixed(2),
      parseFloat(rec.charges || 0).toFixed(2),
      parseFloat(rec.realized_pnl || 0).toFixed(2),
      parseFloat(rec.unrealized_pnl || 0).toFixed(2),
    ];
    const row = worksheet.addRow(rowData);

    // Style each cell of the row: center align and border
    row.eachCell((cell) => {
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });
  });

  // Set column widths to fit content roughly
  worksheet.columns.forEach((col, i) => {
    col.width = 12;
  });

  // Generate Excel file buffer
  const buffer = await workbook.xlsx.writeBuffer();

  // Create Blob and trigger download
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
  });

  saveAs(blob, `P&L_${party}_${fromDate}_to_${toDate}.xlsx`);
};

export const generateTaxExcelWithExcelJS = async (
  data: any,
  fromDate: string,
  toDate: string,
  party: string
) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Tax Report");

  const logoUrl = "/stoxkart.png";
  const imageBuffer = await fetchImageBuffer(logoUrl);

  // Add image to workbook
  const imageId = workbook.addImage({
    buffer: imageBuffer,
    extension: "png",
  });

  worksheet.addImage(imageId, {
    tl: { col: 0, row: 0 },
    ext: { width: 150, height: 70 },
  });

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

  // Header text (merged cells with styles)
  worksheet.mergeCells("A1:W1");
  const headerCell = worksheet.getCell("A1");
  headerCell.value = "Stoxkart";
  headerCell.font = { size: 16, bold: true };
  headerCell.alignment = { horizontal: "center", vertical: "middle" };

  worksheet.mergeCells("A2:W2");
  worksheet.getCell("A2").value =
    "11/6B, Shanti Chamber, Pusa Road, New Delhi - 110005";
  worksheet.getCell("A2").alignment = { horizontal: "center" };

  worksheet.mergeCells("A3:W3");
  worksheet.getCell("A3").value = "Tel: 1800113331, 011-40820400";
  worksheet.getCell("A3").alignment = { horizontal: "center" };

  worksheet.mergeCells("A4:W4");
  worksheet.getCell("A4").value =
    "Email: contact@stoxkart.com  Website: www.stoxkart.com";
  worksheet.getCell("A4").alignment = { horizontal: "center" };

  worksheet.mergeCells("A5:W5");
  worksheet.getCell("A5").value =
    "SEBI Reg. No. INZ000196835, CIN: U67100DL2009FLC397463";
  worksheet.getCell("A5").alignment = { horizontal: "center" };

  worksheet.getCell("A7").value = "Tax Report";
  worksheet.getCell("A7").font = { size: 14, bold: true };

  worksheet.getCell("A8").value = `Period: ${fromDate} to ${toDate}`;

  worksheet.getCell("A9").value = `Client ID: ${party}`;
  worksheet.getCell("A10").value = `Realized P&L: ${realized}`;
  worksheet.getCell("A11").value = `Unrealized P&L: ${unrealized}`;
  worksheet.addRow([]);
  // Define columns headers
  const columns = [
    "S.No",
    "Symbol",
    "Expiry",
    "Ins Type",
    "Strike",
    "Option Type",
    "Net Qty",
    "Avg Rate",
    "BF Qty",
    "BF Rate",
    "BF Amt",
    "Purchase Qty",
    "Purchase Rate",
    "Purchase Amt",
    "Sell Qty",
    "Sell Rate",
    "Sell Amt",
    "Ass/Ex Qty",
    "Ass/Ex Amount",
    "STT",
    "Charges",
    "Realised P&L",
    "Unrealised P&L",
  ];

  const headerRow = worksheet.addRow(columns);

  headerRow.height = 30;

  // Style headers - background, font color, bold, center align, border
  headerRow.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "3AA29F" },
    };
    cell.alignment = { horizontal: "center", vertical: "middle" };
    cell.border = {
      top: { style: "thin" },
      left: { style: "thin" },
      bottom: { style: "thin" },
      right: { style: "thin" },
    };
  });

  // Add data rows, start from row 12
  (data.data || []).forEach((rec: any, index: number) => {
    const rowData = [
      index + 1,
      rec.symbol || "",
      rec.expiry_date || "",
      rec.inst_type || "",
      parseFloat(rec.strike_price || 0).toFixed(2),
      rec.option_type || "",
      parseInt(rec.net_qty || 0),
      parseFloat(rec.avg_rate || 0).toFixed(2),
      parseInt(rec.bf_qty || 0),
      parseFloat(rec.bf_rate || 0).toFixed(2),
      parseFloat(rec.bf_amt || 0).toFixed(2),
      parseInt(rec.purchase_qty || 0),
      parseFloat(rec.purchase_rate || 0).toFixed(2),
      parseFloat(rec.purchase_amt || 0).toFixed(2),
      parseInt(rec.sell_qty || 0),
      parseFloat(rec.sell_rate || 0).toFixed(2),
      parseFloat(rec.sell_amt || 0).toFixed(2),
      parseInt(rec.exc_ass_qty || 0),
      parseFloat(rec.exc_ass_amt || 0).toFixed(2),
      parseFloat(rec.stt || 0).toFixed(2),
      parseFloat(rec.charges || 0).toFixed(2),
      parseFloat(rec.realized_pnl || 0).toFixed(2),
      parseFloat(rec.unrealized_pnl || 0).toFixed(2),
    ];
    const row = worksheet.addRow(rowData);

    // Style each cell of the row: center align and border
    row.eachCell((cell) => {
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });
  });

  // Set column widths to fit content roughly
  worksheet.columns.forEach((col, i) => {
    col.width = 12;
  });

  // Generate Excel file buffer
  const buffer = await workbook.xlsx.writeBuffer();

  // Create Blob and trigger download
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
  });

  saveAs(blob, `TaxReport_${party}_${fromDate}_to_${toDate}.xlsx`);
};
