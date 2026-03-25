import React, { useEffect, useState } from "react";
import { FixedSizeList as List, FixedSizeGrid as Grid } from "react-window";
import { FormatListBulleted, GridView } from "@mui/icons-material";
import {
  Box,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { FilterButton } from "components/FilterButton";
import { Inner } from "components/Inner";
import { Error } from "components/states/Error";
import { Loading } from "components/states/Loading";
import { NoData } from "components/states/NoData";
import { sub } from "date-fns";
import { backofficeService } from "services/backoffice";
import { useSelector } from "store";
import { TradeConfirmationRequest } from "types/backoffice";
import { makeString } from "utils/date";
import { TradeCard } from "./TradeCard";
import { TradeFilters } from "./TradeFilters";
import { BackofficeTabButton } from "../BackofficeTabButton";

export const TradeConfirmation = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .my-custom-list::-webkit-scrollbar {
        display: none;
      }
      .my-custom-list {
        -ms-overflow-style: none; /* IE and Edge */
        scrollbar-width: none; /* Firefox */
      }
    `;
    document.head.appendChild(style);

    return () => {
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    };
  }, []);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { party } = useSelector((state) => state.auth);
  const [open, setOpen] = React.useState<boolean>(false);
  const [filters, setFilters] = React.useState<TradeConfirmationRequest>({
    Party: party,
    FromDate: makeString(sub(new Date(), { months: 1 })),
    ToDate: makeString(new Date()),
    Segment: "ALL",
  });
  let { data, isLoading, isError } =
    backofficeService.useTradeConfirmationQuery(
      {
        ...filters,
        seg: filters.Segment,
      },
      { skip: !party },
    );

  const [selectedView, setSelectedView] = React.useState<"grid" | "list">(
    "list",
  );

  const [visibleData, setVisibleData] = useState([]); // Initial subset of data
  useEffect(() => {
    if (data?.data) {
      setVisibleData((prevData) => [
        ...prevData,
        ...(Object.values(data?.data as any)
          .flat()
          .slice(0, 50) as never[]),
      ]);
    }
  }, [data]);

  const handleScroll = (e: any) => {
    const target = e.target;
    // Introduce a threshold to account for minor discrepancies in calculations
    const threshold = 10; // Pixels from the bottom. Adjust as needed.
    const isNearBottom =
      target.scrollHeight - target.scrollTop - target.clientHeight < threshold;

    if (isNearBottom) {
      // Load more data when scrolled near the bottom
      const moreData = (data?.data as []).slice(
        visibleData.length,
        visibleData.length + 50,
      );
      setVisibleData((prevData) => [...prevData, ...moreData]);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [visibleData, data?.data]);
  // Assuming a fixed height for TradeCard for simplicity
  const ITEM_SIZE = 200;

  return (
    <>
      {isMobile && <BackofficeTabButton title="Trade Confirmation" />}

      <Stack sx={{ gap: 2 }}>
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h2">Trade Confirmation</Typography>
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
              onClick={() => {
                setSelectedView("grid");
                setVisibleData((data?.data as []).slice(0, 50));
              }}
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
            <FilterButton onClick={() => setOpen((prev) => !prev)} />
          </Box>
        </Box>
        <FilterButton
          withText
          onClick={() => setOpen(true)}
          sx={{ display: { xs: "flex", md: "none" } }}
        />
        <Box sx={{ display: "flex", gap: 2 }}>
          <TradeFilters
            open={open}
            onClose={() => setOpen(false)}
            filters={filters}
            setFilters={setFilters}
          />
          <Inner open={open}>
            {isLoading ? (
              <Loading />
            ) : isError ? (
              <Error />
            ) : !data?.data || (data?.data as []).length === 0 ? ( // Check for null or empty array
              <NoData />
            ) : selectedView === "list" ? (
              <List
                height={window.innerHeight - 150} // Adjust based on your available height
                itemCount={(data?.data as []).length}
                itemSize={ITEM_SIZE}
                width={"100%"} // Adjust if necessary
                className="my-custom-list"
                itemData={data?.data}
              >
                {({ index, style }) => {
                  const d = (data?.data as any)[index];
                  return (
                    <div style={style}>
                      <TradeCard
                        key={`${[d.ordno, d.trade].join(";")}`}
                        detail={d}
                        filtersOpen={open}
                        fullWidth={selectedView === "list"}
                      />
                    </div>
                  );
                }}
              </List>
            ) : (
              <div
                className="my-custom-list"
                style={{ overflowY: "auto", height: "calc(100vh - 150px)" }}
                onScroll={handleScroll}
              >
                <Stack direction="row" gap={2} flexWrap="wrap" mt={1.5}>
                  {visibleData.map((d: any) => (
                    <TradeCard
                      key={`${[d.ordno, d.trade].join(";")}`}
                      detail={d}
                      // Assuming `open` is a state or prop that you have in your component
                      filtersOpen={open}
                      fullWidth={false}
                    />
                  ))}
                </Stack>
              </div>
            )}
          </Inner>
        </Box>
      </Stack>
    </>
  );
};
