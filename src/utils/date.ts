import { format as formatDate, format, parse, isValid } from "date-fns";

// 20220331
// YYYYMMDD
export const makeString = (date: Date) => {
  if (!(date instanceof Date) || isNaN(date.getTime())) {
    return "";
  }
  return format(date, "yyyyMMdd");
};

export const makeStringNew = (date: Date, dateFormat?: string) => {
  if (!(date instanceof Date) || isNaN(date.getTime())) {
    return "";
  }
  return format(date, dateFormat || "yyyyMMdd");
};

export const makeDate = (string?: string | null) => {
  return parse(string || makeString(new Date()), "yyyyMMdd", new Date());
};

export const makeDateNew = (string?: string | null, format?: string) => {
  return parse(
    string || makeStringNew(new Date()),
    format || "yyyyMMdd",
    new Date()
  );
};
