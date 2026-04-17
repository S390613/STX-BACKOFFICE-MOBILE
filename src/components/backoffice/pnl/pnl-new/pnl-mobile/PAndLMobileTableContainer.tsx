import React, { useMemo, useState } from "react";
import { Box, Button, useTheme } from "@mui/material";
import Image from "next/image";
import { PAndLMobileGenericDrawer } from "./PAndLMobileGenericDrawer";
import { PAndMobileGenericTable } from "./PAndLMobileGenericTable";
import {
  instrumentTypes,
  segmentMap,
} from "components/backoffice/tax-report/utils.tax-report";
import { PnLMobileRowType } from "types/backoffice";

const filterMap: Record<string, string[]> = {
  Future: ["Future"],
  Options: ["Option"],
  Combined: ["Future", "Option"],
  Intraday: ["Intraday"],
  Delivery: ["Delivery"],
  "Intraday & Delivery Combined": ["Intraday", "Delivery"],
};

type PnLMobileProps = {
  data: any;
  selectedSegment: string;
  setSelectedSegment: (val: string) => void;
  selectedFilters: string[];
  searchValue: string;
  error?: any;
  loading: boolean;
};

export const PAndLMobileTableContainer: React.FC<PnLMobileProps> = ({
  data,
  selectedSegment,
  setSelectedSegment,
  selectedFilters,
  searchValue,
  error,
  loading,
}) => {
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";
  const [sortBy, setSortBy] = useState<
    "script" | "realised" | "unrealised" | "total"
  >("script");
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [drawerData, setDrawerData] = useState<PnLMobileRowType[]>([]);
  const [drawerSortBy, setDrawerSortBy] = useState<
    "script" | "realised" | "unrealised" | "total"
  >("script");
  const [drawerSortAsc, setDrawerSortAsc] = useState<boolean>(true);

  const hasError =
    selectedSegment === "All"
      ? Object.values(error ?? {}).length > 0 &&
        Object.values(error ?? {}).every((val) => val === true)
      : error?.[
          selectedSegment === "commodity"
            ? "mcx_commodity"
            : (selectedSegment as keyof typeof error)
        ] === true;

  const getSegmentData = (segment: string) => {
    if (segment === "equity") return data?.[segment]?.data?.AgeingEntries || [];
    return data?.[segment]?.data || [];
  };

  const filteredRows = useMemo(() => {
    const selectedSegments = segmentMap[selectedSegment] || [];

    return selectedSegments.flatMap((segment) => getSegmentData(segment));
  }, [data, selectedSegment]);

  const groupedRows = useMemo(() => {
    return Object.values(
      (filteredRows || []).reduce((acc: PnLMobileRowType, item: any) => {
        const tagKey = (item?.tags || []).sort().join("_");
        const key = `${item.contractname}_${tagKey}`;
        if (!acc[key]) {
          acc[key] = {
            ...item,
            realized_pnl: Number(item.realized_pnl || 0),
            unrealized_pnl: Number(item.unrealized_pnl || 0),
          };
        } else {
          acc[key].realized_pnl += Number(item.realized_pnl || 0);
          acc[key].unrealized_pnl += Number(item.unrealized_pnl || 0);
        }
        return acc;
      }, {}),
    );
  }, [filteredRows]);

  const expandedFilters = useMemo(() => {
    return selectedFilters.flatMap((filter) => filterMap[filter] ?? []);
  }, [selectedFilters]);

  const filteredgroupedRows = useMemo(() => {
    if (!expandedFilters.length) return groupedRows;

    return groupedRows.filter((row: any) =>
      row?.tags?.some((tag: string) => expandedFilters.includes(tag)),
    );
  }, [groupedRows, expandedFilters]);

  const sortedRows: PnLMobileRowType[] = useMemo(() => {
    let data = [...filteredgroupedRows] as PnLMobileRowType[];

    if (searchValue?.trim()) {
      const search = searchValue.toLowerCase();

      data = data.filter((row: any) => {
        const symbolMatch = String(row.contractname || "")
          .toLowerCase()
          .includes(search);

        const tagMatch = row.tags?.some((tag: string) =>
          tag.toLowerCase().includes(search),
        );

        const realisedMatch = String(row.realized_pnl ?? "")
          .toLowerCase()
          .includes(search);

        const unrealisedMatch = String(row.unrealized_pnl ?? "")
          .toLowerCase()
          .includes(search);

        const total = (row.realized_pnl || 0) + (row.unrealized_pnl || 0);

        const totalMatch = String(total).toLowerCase().includes(search);

        return (
          symbolMatch ||
          tagMatch ||
          realisedMatch ||
          unrealisedMatch ||
          totalMatch
        );
      });
    }

    return data?.sort((a: PnLMobileRowType, b: PnLMobileRowType) => {
      if (sortBy === "script") {
        return sortAsc
          ? (a.contractname || "").localeCompare(b.contractname || "")
          : (b.contractname || "").localeCompare(a.contractname || "");
      }

      const getValue = (row: PnLMobileRowType): number => {
        const realized = row.realized_pnl ?? 0;
        const unrealized = row.unrealized_pnl ?? 0;
        return sortBy === "realised"
          ? realized
          : sortBy === "unrealised"
            ? unrealized
            : realized + unrealized;
      };

      return sortAsc ? getValue(a) - getValue(b) : getValue(b) - getValue(a);
    });
  }, [filteredgroupedRows, sortBy, sortAsc, searchValue]);

  const sortedDrawerData: PnLMobileRowType[] = useMemo(() => {
    return [...drawerData].sort((a, b) => {
      if (drawerSortBy === "script") {
        return drawerSortAsc
          ? a.contractname.localeCompare(b.contractname)
          : b.contractname.localeCompare(a.contractname);
      }
      const getValue = (row: PnLMobileRowType): number => {
        const realized = row.realized_pnl ?? 0;
        const unrealized = row.unrealized_pnl ?? 0;
        return drawerSortBy === "realised"
          ? realized
          : drawerSortBy === "unrealised"
            ? unrealized
            : realized + unrealized;
      };
      return drawerSortAsc
        ? getValue(a) - getValue(b)
        : getValue(b) - getValue(a);
    });
  }, [drawerData, drawerSortBy, drawerSortAsc]);

  const handleSort = (column: typeof sortBy) => {
    if (sortBy === column) setSortAsc((prev) => !prev);
    else {
      setSortBy(column);
      setSortAsc(column === "script");
    }
  };

  const handleDrawerSort = (column: typeof drawerSortBy) => {
    if (drawerSortBy === column) setDrawerSortAsc((prev) => !prev);
    else {
      setDrawerSortBy(column);
      setDrawerSortAsc(column === "script");
    }
  };

  const getKey = (item: PnLMobileRowType) =>
    `${item.contractname}_${(item.tags || []).sort().join("_")}`;

  const handleRowClick = (row: PnLMobileRowType) => {
    if (!row) return;
    const key = getKey(row);
    const filtered = filteredRows.filter((item: any) => getKey(item) === key);
    setDrawerData(filtered);
    setDrawerOpen(true);
  };

  const renderSortIcon = (
    column: "script" | "realised" | "unrealised" | "total",
    currentSortBy?: typeof sortBy,
    currentSortAsc?: boolean,
  ) => {
    const active = currentSortBy ?? sortBy;
    const asc = currentSortAsc ?? sortAsc;
    const isActive = active === column;
    const isScript = column === "script";

    if (!isActive)
      return (
        <Image
          src={
            isScript
              ? "/pnl-report/sort-des-atoz.svg"
              : "/pnl-report/sort-des.svg"
          }
          alt="icon"
          height={20}
          width={20}
          style={{ height: "14px", width: "auto", opacity: 0.5 }}
        />
      );

    if (isScript)
      return asc ? (
        <Image
          src="/pnl-report/sort-des-atoz.svg"
          alt="icon"
          height={20}
          width={20}
          style={{ height: "14px", width: "auto" }}
        />
      ) : (
        <Image
          src="/pnl-report/sort-ass-atoz.svg"
          alt="icon"
          height={20}
          width={20}
          style={{ height: "14px", width: "auto" }}
        />
      );

    return asc ? (
      <Image
        src="/pnl-report/sort-ass.svg"
        alt="icon"
        height={20}
        width={20}
        style={{ height: "14px", width: "auto" }}
      />
    ) : (
      <Image
        src="/pnl-report/sort-des.svg"
        alt="icon"
        height={20}
        width={20}
        style={{ height: "14px", width: "auto" }}
      />
    );
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          overflowX: "auto",
          py: 1,
          gap: 1,
          bgcolor: dark ? "#191927" : "#fff",
          mb: 1,
          mt: 1,
        }}
      >
        {instrumentTypes.map((type) => (
          <Button
            key={type}
            variant={selectedSegment === type ? "contained" : "outlined"}
            size="small"
            onClick={() => setSelectedSegment(type)}
            sx={{
              flexShrink: 0,
              borderRadius: "8px",
              backgroundColor:
                selectedSegment === type
                  ? "#0CA750 !important"
                  : dark
                    ? "#191927 !important"
                    : "#fff !important",
              color:
                selectedSegment === type
                  ? "#fff !important"
                  : dark
                    ? "#fff !important"
                    : "#71797E !important",
              border:
                selectedSegment === type
                  ? "none"
                  : "1px solid #EDF1FE !important",
              minWidth: "40px",
              fontSize: "14px",
              textTransform: "capitalize",
            }}
          >
            {type === "fo" ? "F&O" : type}
          </Button>
        ))}
      </Box>

      {/* Main Table */}
      <PAndMobileGenericTable
        rows={sortedRows}
        onRowClick={handleRowClick}
        handleSort={handleSort}
        renderSortIcon={renderSortIcon}
        flag={selectedSegment}
        hasError={hasError}
        loading={loading}
        searchValue={searchValue}
        open={drawerOpen}
      />

      {/* Drawer Table */}
      <PAndLMobileGenericDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        drawerData={sortedDrawerData}
        handleSort={handleDrawerSort}
        renderSortIcon={(col) =>
          renderSortIcon(col, drawerSortBy, drawerSortAsc)
        }
        hasError={hasError}
        loading={loading}
        selectedSegment={selectedSegment}
      />
    </>
  );
};
