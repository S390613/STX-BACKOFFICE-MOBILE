import React, { useState } from "react";
import {
  Select,
  MenuItem,
  TextField,
  InputLabel,
  FormControl,
  Box,
} from "@mui/material";
import { FilterState, FilterType, ColumnConfig } from "../types/columnConfig";
import { getAvailableFiltersForType } from "../utils/filtering";
import { debounce } from "lodash";
import { StyledDatePicker } from "components/StyledDatePicker";
import { makeDate, makeString } from "utils/date";
import { sub } from "date-fns";

interface ColumnFilterProps {
  column: ColumnConfig;
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
}

export const ColumnFilter = ({
  column,
  filter,
  onFilterChange,
}: ColumnFilterProps) => {
  const [localFilter, setLocalFilter] = useState<FilterState>(filter);

  // Get available filters based on column type
  const availableFilters = getAvailableFiltersForType(column.type);

  // Debounced version of the handleFilterValueChange
  const debouncedFilterValueChange = React.useCallback(
    debounce((newFilter: any) => {
      onFilterChange(newFilter);
    }, 300), // 300ms debounce
    [] // This ensures the debounced function is created only once
  );

  const handleFilterTypeChange = (
    event: React.ChangeEvent<{ value: unknown }>
  ) => {
    const newFilter = {
      ...localFilter,
      type: event.target.value as FilterType,
    };
    setLocalFilter(newFilter);
    onFilterChange(newFilter);
  };

  const handleFilterValueChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newFilter = {
      ...localFilter,
      value: event.target.value,
    };
    setLocalFilter(newFilter);
    // Debounced function call for the value change
    debouncedFilterValueChange(newFilter);
  };

  const handleFilterDateValueChange = (value: Date | null) => {
    const newDate = value ? makeString(value) : makeString(new Date());
    const newFilter = {
      ...localFilter,
      value: newDate,
    };
    setLocalFilter(newFilter);
    // Debounced function call for the value change
    debouncedFilterValueChange(newFilter);
  };

  React.useEffect(() => {
    // Clear the debounced call on component unmount to avoid memory leaks
    return () => {
      debouncedFilterValueChange.cancel();
    };
  }, [debouncedFilterValueChange]);

  // Skip value input for empty/notempty filter types
  const showValueInput = !(
    localFilter.type === "empty" ||
    localFilter.type === "notempty" ||
    localFilter.type === "isempty"
  );

  return (
    <Box sx={{ mt: 1, display: "flex", flexDirection: "column", gap: 1 }}>
      <FormControl>
        <Select
          defaultValue={""}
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

      {showValueInput && localFilter.type && (
        <>
          {column.type == "date" ? (
            <StyledDatePicker
              format="dd-MM-yyyy"
              // label={'From'}
              // maxDate={makeDate(filters.toDate, 'yyyy-MM-dd')}
              value={makeDate(localFilter?.value)}
              // minDate={selectedTab == 'fno' ? new Date('2022-05-13') : undefined}
              onChange={(value: Date | null) => {
                handleFilterDateValueChange(value);
              }}
              onError={() => {
                handleFilterDateValueChange(new Date());
              }}
            />
          ) : (
            <TextField
              size="small"
              placeholder="Value"
              value={localFilter.value || ""}
              onChange={handleFilterValueChange}
              fullWidth
            />
          )}
        </>
      )}
    </Box>
  );
};
