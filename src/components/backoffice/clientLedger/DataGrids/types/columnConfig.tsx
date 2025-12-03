// Define the column types
export type ColumnType = "string" | "numeric" | "date";

// Define the filter types for each column type
export type StringFilterType =
  | "contains"
  | "equals"
  | "startswith"
  | "endswith"
  | "isempty"
  | "notempty";
export type NumericFilterType =
  | "="
  | "!="
  | ">"
  | "<"
  | "<="
  | ">="
  | "empty"
  | "notempty";
export type DateFilterType =
  | "="
  | ">"
  | "<"
  | "<="
  | ">="
  | "empty"
  | "notempty";

// Define the filter value types
export type FilterType = StringFilterType | NumericFilterType | DateFilterType;

// Define the column configuration type
export interface ColumnConfig {
  field: string;
  headerName: string;
  filterName: string;
  type: ColumnType;
  filters: FilterType[];
  visible?: boolean;
  renderCell?: (params: { row: any }) => JSX.Element;
  valueFormatter?: (params: { value: any }) => JSX.Element;
  headerAlign: string;
  align: string;
  flex: number | string;
  width?: number;
}

// Define the filter state type
export interface FilterState {
  column: string;
  type: FilterType | null;
  value: string | null;
}
