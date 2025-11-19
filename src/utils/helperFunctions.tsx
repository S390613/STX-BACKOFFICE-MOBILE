import { Box, useTheme } from "@mui/material";

export function getFinancialYears(data: any) {
  if (!data) return [];
  return data?.map(({ sdtcur, ldtcur }: any) => {
    const startYear = new Date(sdtcur).getFullYear();
    const endYear = new Date(ldtcur).getFullYear();
    return `${startYear}-${endYear}`;
  });
}

export const getQuarterStartDate = (finYear: string, quarter: string) => {
  const [startYearStr, endYearStr] = finYear.split("-");
  const startYear = parseInt(startYearStr);
  const endYear = parseInt(endYearStr);

  switch (quarter) {
    case "Q1":
      return `${startYear}-04-01`;
    case "Q2":
      return `${startYear}-07-01`;
    case "Q3":
      return `${startYear}-10-01`;
    case "Q4":
      return `${endYear}-01-01`; // Jan of next calendar year
    default:
      return "";
  }
};

export const getQuarterEndDate = (finYear: string, quarter: string) => {
  const [startYearStr, endYearStr] = finYear.split("-");
  const startYear = parseInt(startYearStr);
  const endYear = parseInt(endYearStr);

  switch (quarter) {
    case "Q1":
      return `${startYear}-06-30`;
    case "Q2":
      return `${startYear}-09-30`;
    case "Q3":
      return `${startYear}-12-31`;
    case "Q4":
      return `${endYear}-03-31`; // Mar of next calendar year
    default:
      return "";
  }
};

export const getQuarterStartDateLabel = (
  quarter: string,
  finYear: string,
  theme: any
) => {
  if (!finYear) return quarter;
  const [startYearStr, endYearStr] = finYear.split("-");
  const startYear = parseInt(startYearStr);
  const endYear = parseInt(endYearStr);
  //   const theme = useTheme();

  let label = "";
  let date = "";

  switch (quarter) {
    case "Q1":
      label = "Q1";
      date = `01/04/${startYear}`;
      break;
    case "Q2":
      label = "Q2";
      date = `01/07/${startYear}`;
      break;
    case "Q3":
      label = "Q3";
      date = `01/10/${startYear}`;
      break;
    case "Q4":
      label = "Q4";
      date = `01/01/${endYear}`;
      break;
    default:
      return quarter;
  }

  return (
    <Box
      component="span"
      sx={{ display: "flex", gap: 1, alignItems: "center" }}
    >
      <span>{label} —</span>
      <span
        style={{
          color: theme?.palette?.mode === "dark" ? "#fff" : "gray",
          fontWeight: 500,
          fontSize: "12px",
        }}
      >
        {date}
      </span>
    </Box>
  );
};

export const getQuarterEndDateLabel = (
  quarter: string,
  finYear: string,
  theme: any
) => {
  if (!finYear) return quarter;
  const [startYearStr, endYearStr] = finYear.split("-");
  const startYear = parseInt(startYearStr);
  const endYear = parseInt(endYearStr);
  //   const theme = useTheme();

  let label = "";
  let date = "";

  switch (quarter) {
    case "Q1":
      label = "Q1";
      date = `30/06/${startYear}`;
      break;
    case "Q2":
      label = "Q2";
      date = `30/09/${startYear}`;
      break;
    case "Q3":
      label = "Q3";
      date = `31/12/${startYear}`;
      break;
    case "Q4":
      label = "Q4";
      date = `31/03/${endYear}`;
      break;
    default:
      return quarter;
  }

  return (
    <Box
      component="span"
      sx={{ display: "flex", gap: 1, alignItems: "center" }}
    >
      <span>{label} —</span>
      <span
        style={{
          color: theme?.palette?.mode === "dark" ? "#fff" : "gray",
          fontWeight: 500,
          fontSize: "12px",
        }}
      >
        {date}
      </span>
    </Box>
  );
};
