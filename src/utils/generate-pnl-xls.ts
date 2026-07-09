import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import {
  buyValue,
  calcEquityUnrealizedPercent,
  calcPnlEquityRealizedPercent,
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

async function fetchImageBuffer(url: any) {
  const response = await fetch(url);
  return await response.arrayBuffer();
}

export const generatePnLEquityExcelWithExcelJS = async (
  sheetName: string,
  data: any,
  fromDate: string,
  toDate: string,
  party: string,
  isCombined: boolean = false,
  combinedWorkbook: any,
) => {
  const workbook = isCombined ? combinedWorkbook : new ExcelJS.Workbook();

  const worksheet = workbook.addWorksheet(`${sheetName}` || "P&L");

  const logoUrl = "/stoxkart.png";
  const imageBuffer = await fetchImageBuffer(logoUrl);

  const imageId = workbook.addImage({
    buffer: imageBuffer,
    extension: "png",
  });

  worksheet.addImage(imageId, {
    tl: { col: 0, row: 0 },
    ext: { width: 150, height: 40 },
  });
  const charges = Number(data?.data?.Charges || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const stt = Number(data?.data?.STT || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const total_charges = Number(
    (data?.data?.Charges || 0) + (data?.data?.STT || 0),
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const realized = Number(data?.data?.Realise || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const unrealized = Number(data?.data?.Unrealise || 0).toLocaleString(
    "en-IN",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    },
  );

  // HEADER
  worksheet.mergeCells("A1:N1");
  worksheet.getCell("A1").value = "Stoxkart";
  worksheet.getCell("A1").font = { size: 16, bold: true };
  worksheet.getCell("A1").alignment = { horizontal: "center" };

  worksheet.mergeCells("A2:N2");
  worksheet.getCell("A2").value =
    "11/6B, Shanti Chamber, Pusa Road, New Delhi - 110005";
  worksheet.getCell("A2").alignment = { horizontal: "center" };

  worksheet.mergeCells("A3:N3");
  worksheet.getCell("A3").value = "Tel: 1800113331, 011-40820400";
  worksheet.getCell("A3").alignment = { horizontal: "center" };

  worksheet.mergeCells("A4:N4");
  worksheet.getCell("A4").value =
    "Email: contact@stoxkart.com  Website: www.stoxkart.com";
  worksheet.getCell("A4").alignment = { horizontal: "center" };

  worksheet.mergeCells("A5:N5");
  worksheet.getCell("A5").value =
    "SEBI Reg. No. INZ000196835, CIN: U67100DL2009FLC397463";
  worksheet.getCell("A5").alignment = { horizontal: "center" };

  worksheet.getCell("A7").value = "P&L Report";
  worksheet.getCell("A7").font = { bold: true };

  worksheet.getCell("A9").value = `Client ID: ${party}`;
  worksheet.getCell("A9").font = { bold: true };

  worksheet.getCell("A11").value =
    `P&L Statement for ${sheetName} from ${fromDate} to ${toDate}`;
  worksheet.getCell("A11").font = { bold: true };

  worksheet.getCell("A13").value = `Summary`;
  worksheet.getCell("A13").font = { bold: true };

  worksheet.getCell("A14").value = `Other Credit & Debit :    ${0.0}`;
  worksheet.getCell("A15").value = `Realized P&L :    ${realized}`;
  worksheet.getCell("A16").value = `Unrealized P&L :    ${unrealized}`;

  worksheet.getCell("A18").value = `Charges & Taxes`;
  worksheet.getCell("A18").font = { bold: true };

  worksheet.getCell("A19").value = `Charges :    ${charges}`;
  worksheet.getCell("A20").value = `STT :    ${stt}`;
  worksheet.getCell("A21").value = `Total :    ${total_charges}`;

  worksheet.addRow([]);

  const columns = [
    "S.No",
    "Name",
    "ISIN",
    "Quantity",
    "Buy Value",
    "Sell Value",
    "Realised P&L",
    "Realised P&L (%)",
    "Previous Closing Price",
    "Open Qty",
    // "Open Qty Type",
    "Open Value",
    "Unrealised P&L",
    "Unrealised P&L (%)",
  ];

  const headerRow = worksheet.addRow(columns);

  headerRow.height = 20;

  headerRow.eachCell((cell: any) => {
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

  (data?.data?.AgeingEntries || []).forEach((rec: any, index: number) => {
    const rowData = [
      index + 1,
      rec?.Name || "",
      rec?.Isin || "",
      rec?.BuyQTY + rec?.OPQTY || 0,
      (rec?.BuyValue + rec?.OPValue)?.toFixed(2),
      rec?.SellVal?.toFixed(2),
      rec?.Realise?.toFixed(2),
      calcPnlEquityRealizedPercent(
        rec?.Realise,
        rec?.BuyValue + rec?.OPValue,
      ).toFixed(2),
      Number(rec?.MKTRate || 0).toFixed(2),
      Number(rec?.Holding || 0),
      // Number(rec?.open_qty_type || 0),
      Number(rec?.HoldVal || 0)?.toFixed(2),
      Number(rec.Unrealise || 0).toFixed(2),
      calcEquityUnrealizedPercent(rec).toFixed(2),
    ];
    const row = worksheet.addRow(rowData);

    // Style each cell of the row: center align and border
    row.eachCell((cell: any) => {
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });
    row.getCell(2).alignment = { horizontal: "left" };
  });

  worksheet.columns.forEach((col: any, i: number) => {
    col.width = 15;
  });
  worksheet.getColumn(2).width = 30;

  if (!isCombined) {
    const buffer = await workbook.xlsx.writeBuffer();

    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
    });

    saveAs(blob, `P&L_${party}_${fromDate}_to_${toDate}.xlsx`);
  }
};

export const generatePnLExcelWithExcelJS = async (
  sheetName: string,
  data: any,
  fromDate: string,
  toDate: string,
  party: string,
  isCombined: boolean = false,
  combinedWorkbook: any,
) => {
  const workbook = isCombined ? combinedWorkbook : new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet(`${sheetName}` || "P&L");

  const logoUrl = "/stoxkart.png";
  const imageBuffer = await fetchImageBuffer(logoUrl);

  const imageId = workbook.addImage({
    buffer: imageBuffer,
    extension: "png",
  });

  worksheet.addImage(imageId, {
    tl: { col: 0, row: 0 },
    ext: { width: 150, height: 40 },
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

  const realized = Number(
    data?.total_pnl?.total_realized_pnl || 0,
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const unrealized = Number(
    data?.total_pnl?.total_unrealized_pnl || 0,
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  // HEADER
  worksheet.mergeCells("A1:N1");
  worksheet.getCell("A1").value = "Stoxkart";
  worksheet.getCell("A1").font = { size: 16, bold: true };
  worksheet.getCell("A1").alignment = { horizontal: "center" };

  worksheet.mergeCells("A2:N2");
  worksheet.getCell("A2").value =
    "11/6B, Shanti Chamber, Pusa Road, New Delhi - 110005";
  worksheet.getCell("A2").alignment = { horizontal: "center" };

  worksheet.mergeCells("A3:N3");
  worksheet.getCell("A3").value = "Tel: 1800113331, 011-40820400";
  worksheet.getCell("A3").alignment = { horizontal: "center" };

  worksheet.mergeCells("A4:N4");
  worksheet.getCell("A4").value =
    "Email: contact@stoxkart.com  Website: www.stoxkart.com";
  worksheet.getCell("A4").alignment = { horizontal: "center" };

  worksheet.mergeCells("A5:N5");
  worksheet.getCell("A5").value =
    "SEBI Reg. No. INZ000196835, CIN: U67100DL2009FLC397463";
  worksheet.getCell("A5").alignment = { horizontal: "center" };

  worksheet.getCell("A7").value = "P&L Report";
  worksheet.getCell("A7").font = { bold: true };

  worksheet.getCell("A9").value = `Client ID: ${party}`;
  worksheet.getCell("A9").font = { bold: true };

  worksheet.getCell("A11").value =
    `P&L Statement for ${sheetName} from ${fromDate} to ${toDate}`;
  worksheet.getCell("A11").font = { bold: true };

  worksheet.getCell("A13").value = `Summary`;
  worksheet.getCell("A13").font = { bold: true };

  worksheet.getCell("A14").value = `Other Credit & Debit :    ${0.0}`;
  worksheet.getCell("A15").value = `Realized P&L :    ${realized}`;
  worksheet.getCell("A16").value = `Unrealized P&L :    ${unrealized}`;

  worksheet.getCell("A18").value = `Charges & Taxes`;
  worksheet.getCell("A18").font = { bold: true };

  worksheet.getCell("A19").value = `Brokerage :    ${brokrage}`;
  worksheet.getCell("A20").value =
    `Exchange Transaction Charges :    ${total_exch_txn_tax}`;
  worksheet.getCell("A21").value =
    `Securities Transaction Tax (STT) :    ${total_stt}`;
  worksheet.getCell("A22").value = `SEBI Turnover Fees :    ${total_sebi_tax}`;
  worksheet.getCell("A23").value = `Stamp Duty :    ${total_stamp_duty}`;
  worksheet.getCell("A24").value = `GST :    ${total_service_tax}`;
  worksheet.getCell("A25").value = `Other Charges :    ${total_other_charges}`;
  worksheet.getCell("A26").value = `Total :    ${total_charges}`;
  worksheet.getCell("A26").font = { bold: true };

  worksheet.addRow([]);

  const columns = [
    "S.No",
    "Symbol",
    "ISIN",
    "B/F Qty",
    "B/F Value",
    "Quantity",
    "Buy Value",
    "Sell Value",
    "Realised P&L",
    "Realised P&L (%)",
    "Previous Closing Price",
    "Open Qty",
    // "Open Qty Type",
    "Open Value",
    "Unrealised P&L",
    "Unrealised P&L (%)",
  ];

  const headerRow = worksheet.addRow(columns);

  headerRow.height = 20;

  headerRow.eachCell((cell: any) => {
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

  (data.data || []).forEach((rec: any, index: number) => {
    const rowData = [
      index + 1,
      rec?.contractname ?? "",
      rec?.isin ?? "-",
      rec?.bf_qty ?? "-",
      rec?.bf_amt ?? "-",
      Number(getFinalQtyDownload(rec)),
      buyValue(
        getPurchaseAmt(rec.purchase_amt, rec.bf_amt, rec.ex_amt),
        getPurchaseQuantity(rec.purchase_qty, rec.bf_qty, rec.ex_qty),
        Number(getFinalQtyDownload(rec)),
      )?.toFixed(2),
      sellValue(
        getSellAmt(rec.sell_amt, rec.bf_amt, rec.ass_amt),
        getSellQuantity(rec.sell_qty, rec.bf_qty, rec.ass_qty),
        Number(getFinalQtyDownload(rec)),
      )?.toFixed(2),
      Number(rec?.realized_pnl ?? 0).toFixed(2),
      calcRealizedPercent(rec).toFixed(2),
      Number(rec?.cl_rate ?? 0).toFixed(2),
      Number(rec?.net_qty ?? 0),
      // Number(rec?.open_qty_type ?? 0),
      Number(rec?.open_value ?? 0)?.toFixed(2),
      Number(rec.unrealized_pnl ?? 0).toFixed(2),
      calcUnrealizedPercent(rec).toFixed(2),
    ];
    const row = worksheet.addRow(rowData);

    // Style each cell of the row: center align and border
    row.eachCell((cell: any) => {
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });
    row.getCell(2).alignment = { horizontal: "left" };
  });

  worksheet.columns.forEach((col: any, i: number) => {
    col.width = 15;
  });
  worksheet.getColumn(2).width = 30;

  if (!isCombined) {
    const buffer = await workbook.xlsx.writeBuffer();

    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
    });

    saveAs(blob, `P&L_${party}_${fromDate}_to_${toDate}.xlsx`);
  }
};

async function createDefaultTaxSheet(
  workbook: any,
  sheetName: string,
  data: any,
  imageId: any,
  fromDate: string,
  toDate: string,
  party: string,
) {
  const worksheet = workbook.addWorksheet(sheetName || "Sheet");

  worksheet.addImage(imageId, {
    tl: { col: 0, row: 0 },
    ext: { width: 120, height: 40 },
  });

  const option_profit = Number(
    data?.total_pnl?.option_profit || 0,
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const future_profit = Number(
    data?.total_pnl?.future_profit || 0,
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const option_turnover = Number(
    data?.total_pnl?.option_turnover || 0,
  ).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const future_turnover = Number(
    data?.total_pnl?.future_turnover || 0,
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

  // const filtered_qty_data = data?.data?.filter(
  //   (x: any) => x.purchase_qty !== 0 || x.sell_qty !== 0 || x.bf_qty !== 0,
  // );

  const option_data = data?.data?.filter((x: any) =>
    x.inst_type?.startsWith("OPT"),
  );
  const future_data = data?.data?.filter((x: any) =>
    x.inst_type?.startsWith("FUT"),
  );

  // HEADER
  worksheet.mergeCells("A1:F1");
  worksheet.getCell("A1").value = "Stoxkart";
  worksheet.getCell("A1").font = { size: 16, bold: true };
  worksheet.getCell("A1").alignment = { horizontal: "center" };

  worksheet.mergeCells("A2:F2");
  worksheet.getCell("A2").value =
    "11/6B, Shanti Chamber, Pusa Road, New Delhi - 110005";
  worksheet.getCell("A2").alignment = { horizontal: "center" };

  worksheet.mergeCells("A3:F3");
  worksheet.getCell("A3").value = "Tel: 1800113331, 011-40820400";
  worksheet.getCell("A3").alignment = { horizontal: "center" };

  worksheet.mergeCells("A4:F4");
  worksheet.getCell("A4").value =
    "Email: contact@stoxkart.com  Website: www.stoxkart.com";
  worksheet.getCell("A4").alignment = { horizontal: "center" };

  worksheet.mergeCells("A5:F5");
  worksheet.getCell("A5").value =
    "SEBI Reg. No. INZ000196835, CIN: U67100DL2009FLC397463";
  worksheet.getCell("A5").alignment = { horizontal: "center" };

  worksheet.getCell("A7").value = "Tax P&L Report";
  worksheet.getCell("A7").font = { bold: true };

  worksheet.getCell("A9").value = `Client ID: ${party}`;
  worksheet.getCell("A9").font = { bold: true };

  worksheet.getCell("A11").value =
    `Taxpnl Statement for ${sheetName} from ${fromDate} to ${toDate}`;
  worksheet.getCell("A11").font = { bold: true };

  worksheet.getCell("A13").value = `Realized Profit Breakdown`;
  worksheet.getCell("A13").font = { bold: true };

  worksheet.getCell("A14").value =
    `Options Realized Profit :    ${option_profit}`;
  worksheet.getCell("A15").value =
    `Futures Realized Profit :    ${future_profit}`;

  worksheet.getCell("A17").value = `Turnover Breakdown`;
  worksheet.getCell("A17").font = { bold: true };
  worksheet.getCell("A18").value = `Options Turnover :    ${option_turnover}`;
  worksheet.getCell("A19").value = `Futures Turnover :    ${future_turnover}`;

  worksheet.getCell("A21").value = `Charges & Taxes`;
  worksheet.getCell("A21").font = { bold: true };

  worksheet.getCell("A22").value = `Brokerage :    ${brokrage}`;
  worksheet.getCell("A23").value =
    `Exchange Transaction Charges :    ${total_exch_txn_tax}`;
  worksheet.getCell("A24").value =
    `Securities Transaction Tax (STT) :    ${total_stt}`;
  worksheet.getCell("A25").value = `SEBI Turnover Fees :    ${total_sebi_tax}`;
  worksheet.getCell("A26").value = `Stamp Duty :    ${total_stamp_duty}`;
  worksheet.getCell("A27").value = `GST :    ${total_service_tax}`;
  worksheet.getCell("A28").value = `Other Charges :    ${total_other_charges}`;
  worksheet.getCell("A29").value = `Total :    ${total_charges}`;
  worksheet.getCell("A29").font = { bold: true };

  worksheet.addRow([]);

  // HEADER COLUMNS
  const columns = [
    "S.No",
    "Symbol",
    "Quantity",
    "Buy Value",
    "Sell Value",
    "Realised P&L",
  ];

  const styleHeader = (row: any) => {
    row.height = 20;
    row.eachCell((cell: any) => {
      cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "3AA29F" },
      };
      cell.alignment = { horizontal: "center" };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });
  };

  const styleRow = (row: any) => {
    row.eachCell((cell: any) => {
      cell.alignment = { horizontal: "center" };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });
  };

  const addSection = (title: string, rows: any[]) => {
    const tRow = worksheet.addRow([title]);
    tRow.font = { bold: true };
    tRow.alignment = { vertical: "middle" };

    worksheet.addRow([]);

    const headerRow = worksheet.addRow(columns);
    styleHeader(headerRow);

    rows?.forEach((rec: any, index: number) => {
      const row = worksheet.addRow([
        index + 1,
        rec.contractname || "",
        Number(getFinalQty(rec)),
        buyValue(
          getPurchaseAmt(rec.purchase_amt, rec.bf_amt, rec.ex_amt),
          getPurchaseQuantity(rec.purchase_qty, rec.bf_qty, rec.ex_qty),
          Number(getFinalQty(rec)),
        )?.toFixed(2),
        sellValue(
          getSellAmt(rec.sell_amt, rec.bf_amt, rec.ass_amt),
          getSellQuantity(rec.sell_qty, rec.bf_qty, rec.ass_qty),
          Number(getFinalQty(rec)),
        )?.toFixed(2),
        Number(rec.realized_pnl || 0).toFixed(2),
      ]);
      styleRow(row);
      row.getCell(2).alignment = { horizontal: "left" };
    });

    worksheet.addRow([]);
  };

  addSection("Options", option_data);

  addSection("Futures", future_data);

  worksheet.columns.forEach((col: any, i: number) => {
    col.width = 18;
  });

  worksheet.getColumn(2).width = 30;
}

async function createTaxSheetEquity(
  workbook: any,
  sheetName: string,
  data: any,
  imageId: any,
  fromDate: string,
  toDate: string,
  party: string,
) {
  const worksheet = workbook.addWorksheet(sheetName || "Sheet");

  worksheet.addImage(imageId, {
    tl: { col: 0, row: 0 },
    ext: { width: 120, height: 40 },
  });

  const Intraday_data = data?.data?.GainEntries?.filter(
    (x: any) => x.Speculative !== 0,
  );
  const short_term_data = data?.data?.GainEntries?.filter(
    (x: any) => x.SGain !== 0,
  );
  const long_term_data = data?.data?.GainEntries?.filter(
    (x: any) => x.LGain !== 0,
  );

  const IntradayTurnover = Intraday_data?.reduce((acc: number, curr: any) => {
    return acc + (curr.SellVal + curr.Val);
  }, 0);

  // HEADER
  worksheet.mergeCells("A1:F1");
  worksheet.getCell("A1").value = "Stoxkart";
  worksheet.getCell("A1").font = { size: 16, bold: true };
  worksheet.getCell("A1").alignment = { horizontal: "center" };

  worksheet.mergeCells("A2:F2");
  worksheet.getCell("A2").value =
    "11/6B, Shanti Chamber, Pusa Road, New Delhi - 110005";
  worksheet.getCell("A2").alignment = { horizontal: "center" };

  worksheet.mergeCells("A3:F3");
  worksheet.getCell("A3").value = "Tel: 1800113331, 011-40820400";
  worksheet.getCell("A3").alignment = { horizontal: "center" };

  worksheet.mergeCells("A4:F4");
  worksheet.getCell("A4").value =
    "Email: contact@stoxkart.com  Website: www.stoxkart.com";
  worksheet.getCell("A4").alignment = { horizontal: "center" };

  worksheet.mergeCells("A5:F5");
  worksheet.getCell("A5").value =
    "SEBI Reg. No. INZ000196835, CIN: U67100DL2009FLC397463";
  worksheet.getCell("A5").alignment = { horizontal: "center" };

  worksheet.getCell("A7").value = "Tax P&L Report";
  worksheet.getCell("A7").font = { bold: true };

  worksheet.getCell("A9").value = `Client ID: ${party}`;
  worksheet.getCell("A9").font = { bold: true };

  worksheet.getCell("A11").value =
    `Taxpnl Statement for ${sheetName} from ${fromDate} to ${toDate}`;
  worksheet.getCell("A11").font = { bold: true };

  worksheet.getCell("A13").value = `Realized Profit Breakdown`;
  worksheet.getCell("A13").font = { bold: true };

  worksheet.getCell("A14").value =
    `Intraday/Speculative profit :    ${data?.data?.Speculative || 0.0}`;
  worksheet.getCell("A15").value =
    `Short Term profit :    ${data?.data?.SGain || 0.0}`;
  worksheet.getCell("A16").value =
    `Long Term profit :    ${data?.data?.LGain || 0.0}`;

  worksheet.getCell("A18").value = `Turnover Breakdown`;
  worksheet.getCell("A18").font = { bold: true };
  worksheet.getCell("A19").value =
    `Intraday/Speculative turnover :    ${IntradayTurnover?.toFixed(2) || 0.0}`;

  worksheet.getCell("A21").value = `Charges`;
  worksheet.getCell("A21").font = { bold: true };
  worksheet.getCell("A22").value =
    `Total Charges :    ${data?.data?.Charges?.toFixed(2) || 0.0}`;
  worksheet.getCell("A23").value =
    `Total STT :    ${data?.data?.STT?.toFixed(2) || 0.0}`;

  worksheet.addRow([]);

  const columns = [
    "S.No",
    "Name",
    "ISIN",
    "Entry Date",
    "Exit Date",
    "Quantity",
    "Buy Value",
    "Sell Value",
    "Profit",
    "Period of Holding",
    "Fair Market Value",
    "Taxable Profit",
    "Turnover",
    "Charges",
    "STT",
  ];

  const styleHeader = (row: any) => {
    row.height = 20;
    row.eachCell((cell: any) => {
      cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "3AA29F" },
      };
      cell.alignment = { horizontal: "center" };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });
  };

  const styleRow = (row: any) => {
    row.eachCell((cell: any) => {
      cell.alignment = { horizontal: "center" };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });
  };

  const addSection = (title: string, rows: any[]) => {
    const tRow = worksheet.addRow([title]);
    tRow.font = { bold: true };
    tRow.alignment = { vertical: "middle" };

    worksheet.addRow([]);

    const headerRow = worksheet.addRow(columns);
    styleHeader(headerRow);

    rows?.forEach((rec: any, index: number) => {
      let pnlValue = 0;

      if (title === "Intraday") {
        pnlValue = rec.Speculative || 0;
      } else if (title === "Short Term Trades") {
        pnlValue = rec.SGain || 0;
      } else if (title === "Long Term Trades") {
        pnlValue = rec.LGain || 0;
      }
      const turnover = rec?.SellVal + rec?.Val;
      const fairMktValue = rec?.GFatherRate * rec?.SellQTY || 0;

      const parseDDMMYYYY = (dateStr: any) => {
        const [day, month, year] = dateStr.split("-");
        return new Date(year, month - 1, day);
      };

      const diffInMs =
        rec?.StrDate && rec?.TRDate
          ? parseDDMMYYYY(rec.StrDate).getTime() -
            parseDDMMYYYY(rec.TRDate).getTime()
          : 0;
      const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));

      const row = worksheet.addRow([
        index + 1,
        rec?.Name ?? "-",
        rec?.Isin ?? "-",
        rec?.TRDate ?? "-",
        rec?.StrDate ?? "-",
        Number(rec.BuyQTY ?? 0.0),
        Number(rec.Val ?? 0.0).toFixed(2),
        Number(rec.SellVal ?? 0.0).toFixed(2),
        Number(pnlValue ?? 0.0).toFixed(2),
        diffInDays ?? 0,
        Number(fairMktValue).toFixed(2) ?? 0.0,
        Number(pnlValue).toFixed(2),
        Number(turnover).toFixed(2) ?? 0.0,
        rec?.Charges?.toFixed(2) ?? 0.0,
        rec?.STT?.toFixed(2) ?? 0.0,
      ]);
      styleRow(row);
    });

    worksheet.addRow([]);
  };

  addSection("Intraday", Intraday_data);
  addSection("Short Term Trades", short_term_data);
  addSection("Long Term Trades", long_term_data);

  worksheet.columns.forEach((col: any, i: number) => {
    col.width = 15;
  });

  worksheet.getColumn(2).width = 30;
}

export const generateTaxExcelWithExcelJS = async (
  sheetNames: string[],
  data: any,
  fromDate: string,
  toDate: string,
  party: string,
) => {
  const workbook = new ExcelJS.Workbook();

  const logoUrl = "/stoxkart.png";
  const imageBuffer = await fetchImageBuffer(logoUrl);

  const imageId = workbook.addImage({
    buffer: imageBuffer,
    extension: "png",
  });
  for (const name of sheetNames) {
    const key = name.toLowerCase();
    const sheetData = data[key];

    if (!sheetData) continue;

    // CASE 1: Equity special format
    if (key === "equity") {
      await createTaxSheetEquity(
        workbook,
        name,
        sheetData,
        imageId,
        fromDate,
        toDate,
        party,
      );
      continue;
    }

    // CASE 2: Default format for FO, Commodity, Currency etc.
    await createDefaultTaxSheet(
      workbook,
      name,
      sheetData,
      imageId,
      fromDate,
      toDate,
      party,
    );
  }

  const buffer = await workbook.xlsx.writeBuffer();
  saveAs(
    new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }),
    `TaxPnl_${party}_${fromDate}_to_${toDate}.xlsx`,
  );
};

export const downloadPnLAllSegmentsExcel = async (
  segmentsData: any,
  fromDate: string,
  toDate: string,
  party: string,
) => {
  const combinedWorkbook = new ExcelJS.Workbook();
  const isCombined = true;

  const segmentOrder = ["equity", "fo", "mcx_commodity", "currency"];

  for (const key of segmentOrder) {
    const segment = segmentsData[key];

    if (!segment) continue;
    const name = key.toLowerCase();

    if (key === "equity") {
      await generatePnLEquityExcelWithExcelJS(
        name,
        segment,
        fromDate,
        toDate,
        party,
        isCombined,
        combinedWorkbook,
      );
    } else {
      await generatePnLExcelWithExcelJS(
        name,
        segment,
        fromDate,
        toDate,
        party,
        isCombined,
        combinedWorkbook,
      );
    }
  }

  const buffer = await combinedWorkbook.xlsx.writeBuffer();

  saveAs(
    new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }),
    `P&L_${party}_${fromDate}_to_${toDate}.xlsx`,
  );
};
