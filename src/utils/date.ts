import { format, parse } from 'date-fns';

// 20220331
// YYYYMMDD
export const makeString = (date: Date) => {
  if (!(date instanceof Date) || isNaN(date.getTime())) {
    return '';
  }
  return format(date, 'yyyyMMdd');
};

export const makeDate = (string?: string) => {
  return parse(string || makeString(new Date()), 'yyyyMMdd', new Date());
};
