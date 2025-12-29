import React, { useState, useCallback, useEffect } from "react";
import {
  Select,
  MenuItem,
  TextField,
  FormControl,
  Box,
  Typography,
  useTheme,
} from "@mui/material";
import { FilterState, FilterType, ColumnConfig } from "../types/columnConfig";
import { getAvailableFiltersForType } from "../utils/filtering";
import { debounce } from "lodash";
import { StyledDatePicker } from "components/StyledDatePicker"; // Customize this component for date selection
import { makeDateNew, makeStringNew } from "utils/date"; // Utility functions to handle date formatting

interface ColumnFilterProps {
  column: ColumnConfig;
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
}

export const CommonColumnFilter = ({
  column,
  filter,
  onFilterChange,
}: ColumnFilterProps) => {
  const theme = useTheme();
  const [localFilter, setLocalFilter] = useState<FilterState>(filter);
  const availableFilters = getAvailableFiltersForType(column.type);

  const debouncedFilterValueChange = useCallback(
    debounce((newFilter: any) => {
      onFilterChange(newFilter);
    }, 300),
    []
  );

  const handleFilterTypeChange = (
    event: React.ChangeEvent<{ value: unknown }>
  ) => {
    const newFilter = {
      ...localFilter,
      type: event.target.value as FilterType,
    };
    if (!event.target.value) {
      newFilter.value = "";
    }
    setLocalFilter(newFilter);
    onFilterChange(newFilter);
  };

  const handleFilterValueChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newFilter = { ...localFilter, value: event.target.value };
    setLocalFilter(newFilter);
    debouncedFilterValueChange(newFilter);
  };

  const handleFilterDateValueChange = (value: Date | null) => {
    const newDate = value ? makeStringNew(value, "yyyy-MM-dd") : null;
    const newFilter = { ...localFilter, value: newDate };
    setLocalFilter(newFilter);
    debouncedFilterValueChange(newFilter);
  };

  // Skip value input for filters like 'isempty' or 'notempty'
  const showValueInput =
    localFilter.type &&
    !["isempty", "notempty", "empty"].includes(localFilter.type);

  return (
    <Box
      sx={{
        mt: 1,
        display: "flex",
        flexDirection: "row",
        gap: 1,
        alignItems: "center",
        justifyContent: "left",
      }}
    >
      <Typography sx={{ flex: 1 }}>
        {column.filterName || column.headerName}
      </Typography>
      <FormControl sx={{ flex: 1 }}>
        <Select
          value={localFilter.type || ""}
          onChange={handleFilterTypeChange as any}
          displayEmpty
        >
          <MenuItem value="">None</MenuItem>
          {availableFilters.map((filterType) => (
            <MenuItem key={filterType} value={filterType}>
              {filterType}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {column.type !== "date" && (
        <TextField
          sx={{ flex: 1 }}
          size="small"
          placeholder="Value"
          value={localFilter.value || ""}
          disabled={!showValueInput}
          onChange={handleFilterValueChange}
        />
      )}
      {column.type === "date" && (
        <StyledDatePicker
          sx={{ flex: 1 }}
          format="dd-MM-yyyy"
          value={
            localFilter.value
              ? makeDateNew(localFilter.value, "yyyy-MM-dd")
              : null
          }
          onChange={handleFilterDateValueChange}
          onError={() => handleFilterDateValueChange(new Date())}
          disabled={!showValueInput}
        />
      )}
    </Box>
  );
};
