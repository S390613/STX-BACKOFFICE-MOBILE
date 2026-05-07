import { FormatListBulleted, GridView } from "@mui/icons-material";
import {
  Box,
  IconButton,
  Paper,
  Skeleton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { StyledDatePicker } from "components/StyledDatePicker";
import { Error } from "components/states/Error";
import { Loading } from "components/states/Loading";
import { NoData } from "components/states/NoData";
import { sub, differenceInDays } from "date-fns";
import React from "react";
import { portfolioService } from "services/portfolio";
import { useSelector } from "store";
import { STCGLTCGReportRequest } from "types/portfolio";
import { makeDate, makeString } from "utils/date";
import { N } from "utils/number";
import { InfoButton } from "./InfoButton";
import { STCGLTCGCard } from "./STCGLTCGCard";
import { BackofficeTabButton } from "../BackofficeTabButton";

export const STCGLTCGReport = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { party } = useSelector((state) => state.auth);
  const [filters, setFilters] = React.useState<STCGLTCGReportRequest>({
    FromDate: makeString(sub(new Date(), { months: 1 })),
    ToDate: makeString(new Date()),
    Party: party,
  });

  const { data, isLoading, isError } = portfolioService.useStcgLtcgReportQuery(
    filters,
    { skip: !party },
  );

  const [selectedView, setSelectedView] = React.useState<"grid" | "list">(
    "list",
  );

  const total =
    data?.data?.reduce((total, curr) => (total += curr.SLGain), 0) || 0;

  return (
    <>
      {isMobile && <BackofficeTabButton title="STCG/LTCG Report" />}

      <Stack gap={2}>
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h2">STCG/LTCG Report</Typography>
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
        {isLoading ? (
          <Skeleton sx={{ height: 90 }} />
        ) : (
          <Paper sx={{ px: 1.5, py: 2.5 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "start",
                gap: 2,
              }}
            >
              <Stack gap={0.5}>
                <Typography variant="subtitle1">Total Gain | Loss</Typography>
                <Typography
                  variant="h2"
                  sx={{
                    color:
                      total > 0
                        ? "success.main"
                        : total < 0
                          ? "error.main"
                          : "text.primary",
                  }}
                >
                  {N(total).format()}
                </Typography>
              </Stack>
              <InfoButton />
            </Box>
          </Paper>
        )}
        <Box sx={{ display: "flex", gap: 1.5 }}>
          <StyledDatePicker
            format="yyyy/MM/dd"
            maxDate={makeDate(filters.ToDate)}
            value={makeDate(filters.FromDate)}
            onChange={(value: Date | null) => {
              const newFromDate = value
                ? makeString(value)
                : makeString(new Date());
              setFilters((prev) => ({
                ...prev,
                FromDate: newFromDate,
              }));
            }}
            onError={() => {
              setFilters((prev) => ({
                ...prev,
                FromDate: makeString(sub(new Date(), { months: 1 })),
              }));
            }}
          />
          <StyledDatePicker
            format="yyyy/MM/dd"
            value={makeDate(filters.ToDate)}
            minDate={makeDate(filters.FromDate)}
            onChange={(value: Date | null) => {
              let newToDate = value
                ? makeString(value)
                : makeString(new Date());
              setFilters((prev) => ({
                ...prev,
                ToDate: newToDate,
              }));
            }}
            onError={() => {
              setFilters((prev) => ({
                ...prev,
                ToDate: makeString(new Date()),
              }));
            }}
          />
        </Box>
        {isLoading ? (
          <Loading />
        ) : isError ? (
          <Error />
        ) : data?.data?.length === 0 ? (
          <NoData />
        ) : (
          <Stack direction="row" flexWrap="wrap" gap={2}>
            {data?.data?.map((report) => (
              <STCGLTCGCard
                key={[report.Secu, report.TRDate, report.BuyAVGRate].join(",")}
                report={report}
                fullWidth={selectedView === "list"}
              />
            ))}
          </Stack>
        )}
      </Stack>
    </>
  );
};
