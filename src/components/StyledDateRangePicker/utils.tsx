import { makeString, makeStringNew } from "utils/date";
import { sub, add } from "date-fns";

export const dateFilterConfig: any = {
  "Frequently Used Time Period": [
    [
      {
        label: "Week",
        value: "week",
        dateRange: {
          fromDate: makeStringNew(sub(new Date(), { weeks: 1 }), "yyyy-MM-dd"),
          //   toDate: makeString(add(new Date(), { days: 5 }), "yyyy-MM-dd"),
          toDate: makeStringNew(new Date(), "yyyy-MM-dd"),
        },
      },
      {
        label: "15 Days",
        value: "15days",
        dateRange: {
          fromDate: makeStringNew(sub(new Date(), { days: 15 }), "yyyy-MM-dd"),
          // toDate: makeString(add(new Date(), { days: 5 }), 'yyyy-MM-dd')
          toDate: makeStringNew(new Date(), "yyyy-MM-dd"),
        },
      },
      {
        label: "1 Month",
        value: "1month",
        dateRange: {
          fromDate: makeStringNew(sub(new Date(), { months: 1 }), "yyyy-MM-dd"),
          //   toDate: makeString(add(new Date(), { days: 5 }), "yyyy-MM-dd"),
          toDate: makeStringNew(new Date(), "yyyy-MM-dd"),
        },
      },
    ],
    [
      {
        label: "3 Months",
        value: "3months",
        dateRange: {
          fromDate: makeStringNew(sub(new Date(), { months: 3 }), "yyyy-MM-dd"),
          //   toDate: makeString(add(new Date(), { days: 5 }), "yyyy-MM-dd"),
          toDate: makeStringNew(new Date(), "yyyy-MM-dd"),
        },
      },
      {
        label: "6 Months",
        value: "6months",
        dateRange: {
          fromDate: makeStringNew(sub(new Date(), { months: 6 }), "yyyy-MM-dd"),
          //   toDate: makeString(add(new Date(), { days: 5 }), "yyyy-MM-dd"),
          toDate: makeStringNew(new Date(), "yyyy-MM-dd"),
        },
      },
      {
        label: "Year",
        value: "year",
        dateRange: {
          fromDate: makeStringNew(sub(new Date(), { years: 1 }), "yyyy-MM-dd"),
          //   toDate: makeString(add(new Date(), { days: 5 }), "yyyy-MM-dd"),
          toDate: makeStringNew(new Date(), "yyyy-MM-dd"),
        },
      },
    ],
    [
      {
        label: "Year Till Date",
        value: "year_till_date",
        dateRange: {
          fromDate: makeStringNew(
            new Date(`${new Date().getFullYear()}-01-01`),
            "yyyy-MM-dd"
          ),
          //   toDate: makeString(add(new Date(), { days: 5 }), "yyyy-MM-dd"),
          toDate: makeStringNew(new Date(), "yyyy-MM-dd"),
        },
      },
    ],
  ],
  "Financial Year": [
    [
      {
        label: "FY 2025-26",
        value: "fy_2025_2026",
        dateRange: {
          fromDate: makeStringNew(new Date(`2025-04-01`), "yyyy-MM-dd"),
          toDate: makeStringNew(new Date(`2026-03-31`), "yyyy-MM-dd"),
        },
      },
      {
        label: "FY 2024-25",
        value: "fy_2024_2025",
        dateRange: {
          fromDate: makeStringNew(new Date(`2024-04-01`), "yyyy-MM-dd"),
          toDate: makeStringNew(new Date(`2025-03-31`), "yyyy-MM-dd"),
        },
      },
    ],
  ],
};

export const TRANSACTION_TYPES = [
  { label: "Bill", value: "Bill" },
  { label: "Payment", value: "Payment" },
  { label: "Other", value: "Other" },
];

export const SEGMENTS = [
  { label: "Equity", value: "EQUITY" },
  { label: "F&O", value: "FO" },
  { label: "Commodity", value: "COMMODITY" },
  { label: "Currency", value: "CURRENCY" },
];
