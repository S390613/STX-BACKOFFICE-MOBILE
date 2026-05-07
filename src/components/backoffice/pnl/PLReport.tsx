import { FormatListBulleted, GridView } from "@mui/icons-material";
import { Box, IconButton, Stack, Typography, Button } from "@mui/material";
import { styled } from "@mui/material/styles";
import { StyledDatePicker } from "components/StyledDatePicker";
import { sub } from "date-fns";
import React from "react";
import { useSelector } from "store";
import { PLReportRequest } from "types/portfolio";
import { makeDate, makeString } from "utils/date";
import { EquityReport } from "./EquityReport";
import { FNOReport } from "./FNOReport";
import { SaveAlt } from "@mui/icons-material";
import styles from "./pl.module.css";
const tabs = [
  { id: "1", label: "Equity", value: "equity" },
  // { id: "2", label: "Futures & Options", value: "fno" },
];

const StyledButton = styled(Button)(({ theme }) => ({
  color: theme.palette.text.secondary,
  padding: "4px 10px",
  border: "none",
  textTransform: "none",
  "&:hover": {
    background: theme.palette.primary.main,
    color: "#FFFFFF",
    borderRadius: "4px",
  },
}));

export const PLReport = () => {
  const { party } = useSelector((state) => state.auth);

  const authToken = useSelector((state) => state.auth.AuthToken);
  const secureToken = useSelector((state) => state.auth.SecureToken);
  const Platform = useSelector((state) => state.auth.Platform);

  const [filters, setFilters] = React.useState<PLReportRequest>({
    FromDate: makeString(sub(new Date(), { months: 1 })),
    ToDate: makeString(new Date()),
    Party: party,
  });

  const [FromDate, setFromDate] = React.useState<string>(
    makeString(sub(new Date(), { months: 1 }))
  );
  const [ToDate, setToDate] = React.useState<string>(makeString(new Date()));
  const [applied, setApplied] = React.useState<boolean>(true);

  const [showDownloadOption, setShowDownloadOption] =
    React.useState<boolean>(false);
  const [selectedView, setSelectedView] = React.useState<"grid" | "list">(
    "list"
  );
  const [selectedTab, setSelectedTab] = React.useState<"equity" | "fno">(
    "equity"
  );

  const MarketInfoUtil = (selectedTab: string) => {
    switch (selectedTab) {
      case "equity":
        return <EquityReport selectedView={selectedView} filters={filters} />;
      case "fno":
        return (
          <FNOReport
            selectedView={selectedView}
            filters={filters}
            setShowDownloadOption={setShowDownloadOption}
          />
        );
      default:
        return <EquityReport selectedView={selectedView} filters={filters} />;
    }
  };

  const downloadFnoReport = () => {
    const url = `${process.env.NEXT_PUBLIC_PORTFOLIO_SERVICE_URL}/getPnLFile`;
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(authToken
          ? { authtoken: authToken }
          : { securetoken: secureToken }),
        ...(Platform && { platform: Platform }),
      },
      body: JSON.stringify({
        partyCode: filters.Party,
        fromDate: filters.FromDate,
        toDate: filters.ToDate,
      }),
    };
    fetch(url, options)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const contentType = response.headers.get("content-type");
        if (
          contentType &&
          contentType
            .toLowerCase()
            .includes(
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            )
        ) {
          return response.blob();
        } else {
          throw new Error("The response does not contain a Excel file");
        }
      })
      .then((blob) => {
        const fileName = `PnLReport_${filters.Party}_${filters.FromDate}_to_${filters.ToDate}.xlsx`;
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", fileName);
        document.body.appendChild(link);
        link.click();
        link.remove();
      })
      .catch(() =>
        console.error("An error occurred while downloading the Excel file")
      );
  };

  const fetchData = () => {
    setFilters({
      FromDate,
      ToDate,
      Party: party,
    });
  };

  React.useEffect(() => {
    setApplied(true);
  }, [filters]);

  return (
    <Stack gap={2}>
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h2">P/L Report</Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <IconButton
            sx={{
              p: 1,
              borderRadius: "4px",
              ...(selectedView === "grid" && {
                color: "text.primary",
                backgroundColor: "background.light",
              }),
            }}
            onClick={() => setSelectedView("grid")}
          >
            <GridView />
          </IconButton>
          <IconButton
            sx={{
              p: 1,
              borderRadius: "4px",
              ...(selectedView === "list" && {
                color: "text.primary",
                backgroundColor: "background.light",
              }),
            }}
            onClick={() => setSelectedView("list")}
          >
            <FormatListBulleted />
          </IconButton>
        </Box>
      </Box>
      <Stack
        direction={"row"}
        sx={{
          gap: "10px",
          padding: "10px",
        }}
        className={styles.tabsStack}
      >
        {tabs.map(({ id, label, value }: any) => {
          return (
            <StyledButton
              className={
                selectedTab === value ? styles.selectedTabs : styles.tabs
              }
              key={id}
              value={selectedTab}
              variant="contained"
              size="large"
              onClick={() => {
                // navigate(to);
                setSelectedTab(value);
                setFromDate(makeString(sub(new Date(), { months: 1 })));
                setToDate(makeString(new Date()));
                setFilters({
                  FromDate: makeString(sub(new Date(), { months: 1 })),
                  ToDate: makeString(new Date()),
                  Party: party,
                });
              }}
              sx={{
                backgroundColor:
                  selectedTab === value ? "primary.main" : "inherit",
                color: selectedTab === value ? "#FFFFFF" : "primary.main",
              }}
            >
              {label}
            </StyledButton>
          );
        })}
      </Stack>
      <Box>
        <Stack className={styles.summaryStack} gap={1}>
          <Stack direction={"row"} gap={2}>
            <Stack direction={"row"} gap={1} alignItems={"center"}>
              <Typography className={styles.dateLabel}>From</Typography>
              <StyledDatePicker
                format="dd MMM yyyy"
                maxDate={makeDate(ToDate)}
                value={makeDate(FromDate)}
                minDate={
                  selectedTab == "fno" ? new Date("2022-05-13") : undefined
                }
                onChange={(value: Date | null) => {
                  const newFromDate = value
                    ? makeString(value)
                    : makeString(new Date());
                  setFromDate(newFromDate);
                  setApplied(false);
                }}
                onError={() => {
                  setFromDate(makeString(sub(new Date(), { months: 1 })));
                }}
              />
            </Stack>
            <Stack direction={"row"} gap={1} alignItems={"center"}>
              <Typography className={styles.dateLabel}>To</Typography>

              <StyledDatePicker
                format="dd MMM yyyy"
                value={makeDate(ToDate)}
                minDate={makeDate(FromDate)}
                onChange={(value: Date | null) => {
                  let newToDate = value
                    ? makeString(value)
                    : makeString(new Date());
                  if ((value as any) == "Invalid Date") {
                    newToDate = makeString(new Date());
                  }
                  setToDate(newToDate);
                  setApplied(false);
                }}
                onError={() => {
                  setToDate(makeString(new Date()));
                }}
              />
            </Stack>
          </Stack>
          <Stack direction={"row"} gap={2} justifyContent={"space-between"}>
            <StyledButton
              variant="contained"
              size="small"
              onClick={() => {
                fetchData();
              }}
              sx={{
                backgroundColor: applied ? "inherit" : "primary.main",
                color: applied ? "primary.main" : "#FFFFFF",
                border: applied ? "1px solid" : "none",
                borderRadius: "4px",
                padding: "4px 40px",
              }}
            >
              Apply
            </StyledButton>
            {selectedTab == "fno" && showDownloadOption && (
              <Stack>
                <Button
                  startIcon={<SaveAlt />}
                  onClick={() => {
                    downloadFnoReport();
                  }}
                >
                  Download
                </Button>
              </Stack>
            )}
          </Stack>
        </Stack>
      </Box>
      {MarketInfoUtil(selectedTab)}
    </Stack>
  );
};
