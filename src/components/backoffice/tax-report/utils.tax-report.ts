import { format } from "date-fns";
import { PAndLApiResponse, PAndLLoginResponse } from "types/backoffice";

const TAX_SEGMENT_ENDPOINTS: Record<string, string> = {
  equity: "/StxKartBackOffice/BoApi/STCGLTCGReport",
  fo: "/api/portfolio/tax/pnl-fo",
  currency: "/api/portfolio/tax/curfo/pnl-fo",
  mcx_commodity: "/api/portfolio/tax/mcx/pnl-fo",
  ncdex_commodity: "/api/portfolio/tax/ncdx/pnl-fo",
};

const PNL_SEGMENT_ENDPOINTS: Record<string, string> = {
  equity: "/StxKartBackOffice/BoApi/AgeingReport",
  fo: "/api/portfolio/pnl-fo",
  currency: "/api/portfolio/curfo/pnl-fo",
  mcx_commodity: "/api/portfolio/mcx/pnl-fo",
  ncdex_commodity: "/api/portfolio/ncdx/pnl-fo",
};

export const quarters = ["Q1", "Q2", "Q3", "Q4"];

export const segments = [
  "equity",
  "currency",
  "fo",
  "mcx_commodity",
  // "ncdex_commodity",
];

export const instrumentTypes = ["All", "equity", "fo", "commodity", "currency"];

export const segmentMap: Record<string, string[]> = {
  All: segments,
  equity: ["equity"],
  fo: ["fo"],
  commodity: ["mcx_commodity"],
  currency: ["currency"],
};

export const getCurrentFYQuarterIndex = () => {
  const today = new Date();
  const month = today.getMonth() + 1; // 1-12
  // FY Q1: Apr-Jun
  if (month >= 4 && month <= 6) return 0; // Q1

  // FY Q2: Jul-Sep
  if (month >= 7 && month <= 9) return 1; // Q2

  // FY Q3: Oct-Dec
  if (month >= 10 && month <= 12) return 2; // Q3

  // FY Q4: Jan-Mar
  return 3; // Q4
};

export const getFromQuarterOptionsByCurrentDate = (financialYear: string) => {
  const currentYear = new Date().getFullYear();
  const [startYear] = financialYear?.split("-").map(Number);

  if (startYear < currentYear) {
    return quarters;
  }
  const currentQuarterIndex = getCurrentFYQuarterIndex();
  return quarters.slice(0, currentQuarterIndex + 1);
};

export const getToQuarterOptions = (
  fromQuarter: string,
  financialYear: string,
) => {
  const currentYear = new Date().getFullYear();
  const [startYear] = financialYear?.split("-").map(Number);
  const currentQuarterIndex = getCurrentFYQuarterIndex();

  let startIndex = 0;
  if (fromQuarter) {
    startIndex = quarters.indexOf(fromQuarter);
  }

  if (startYear < currentYear) {
    return quarters.slice(startIndex, 4);
  }
  return quarters.slice(startIndex, currentQuarterIndex + 1);
};

export const getDefaultToQuarter = (financialYear: string) => {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1;
  const [startYear] = financialYear?.split("-").map(Number);
  let currentQuarter = "Q1";
  if (currentMonth <= 3) currentQuarter = "Q4";
  else if (currentMonth <= 6) currentQuarter = "Q1";
  else if (currentMonth <= 9) currentQuarter = "Q2";
  else currentQuarter = "Q3";
  if (startYear < currentYear) {
    return "Q4";
  }
  if (startYear === currentYear) {
    return currentQuarter;
  }
  return currentQuarter;
};

export async function fetchReportData(
  segment: string,
  party: string,
  fromDate: string,
  toDate: string,
  authToken?: string,
  secureToken?: string,
  platform?: string,
  source?: string,
  tab?: string,
): Promise<PAndLApiResponse | any> {
  const baseUrl =
    process.env.NEXT_PUBLIC_ENV === "DEV"
      ? process.env.NEXT_PUBLIC_PANDL_REPORT_UAT_SERVICE_URL
      : process.env.NEXT_PUBLIC_PANDL_REPORT_PRD_SERVICE_URL;

  const baseUrlEquity = "https://backoffice.smcindiaonline.org";

  const endpoint =
    tab === "pnl"
      ? PNL_SEGMENT_ENDPOINTS[segment]
      : TAX_SEGMENT_ENDPOINTS[segment];

  if (!endpoint) {
    throw new Error(`Invalid segment: ${segment}`);
  }
  let url = "";

  if (segment === "equity") {
    url = `${baseUrlEquity}${endpoint}`;
  } else {
    url = `${baseUrl}${endpoint}`;
  }
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // Non-equity header's
  if (segment !== "equity") {
    headers["client-version"] = "android_11.20";
    headers["api-version"] = "v2";
    headers["x-api-secret"] = "arLaVEGwk3wBw9tBbl93Sx";
    headers["x-api-key"] = "XRCrI2kVdUmTdY0k";
    headers["device-id"] = "gyuguyg7uihiuh";
    headers["client-id"] = party;
    headers["x-auth-type"] = "SESSION_BASED";
    if (secureToken) {
      headers["authtoken"] = authToken ?? "";
    }
  }
  if (segment === "equity") {
    if (secureToken) headers["secureToken"] = secureToken;
  }
  if (authToken) headers["authToken"] = authToken;
  if (platform) headers["platform"] = platform;
  if (source) headers["source"] = source;

  let body;

  if (segment === "equity") {
    body = JSON.stringify({
      Party: party,
      FromDate: format(new Date(fromDate), "yyyyMMdd"),
      ToDate: format(new Date(toDate), "yyyyMMdd"),
      WithSummary: true,
    });
  } else {
    body = JSON.stringify({
      party_code: party,
      from_date: fromDate,
      to_date: toDate,
    });
  }
  const options = {
    method: "POST",
    headers,
    body,
    credentials: "include" as RequestCredentials,
  };

  const res = await fetch(url, options);
  let data;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    throw new Error(
      data?.error?.message || data?.message || "Failed to fetch report",
    );
  }

  return data;
}
