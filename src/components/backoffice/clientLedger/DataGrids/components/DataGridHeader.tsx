import { TableCell, TableHead, TableRow, TableSortLabel, TextField, Box, useTheme } from '@mui/material';
import { Order } from '../utils/sorting';
import { ColumnFilter } from './ColumnFilter';
import { FilterState, ColumnConfig } from '../types/columnConfig';
import FilterAltIcon from '@mui/icons-material/FilterAlt';

interface DataGridHeaderProps {
    columnConfig: ColumnConfig[];
    orderBy: string;
    order: Order;
    filters: FilterState[];
    onRequestSort: (property: string) => void;
    onFilterChange: (filter: FilterState) => void;
    handleOpenFilter: any;
}

export function DataGridHeader({
    columnConfig,
    orderBy,
    order,
    filters,
    onRequestSort,
    onFilterChange,
    handleOpenFilter
}: DataGridHeaderProps) {

    const theme = useTheme();

    // Only show visible columns
    const visibleColumns = columnConfig.filter(col => col.visible !== false);

    return (
        <TableHead>
            <TableRow >
                {visibleColumns.map((column) => (
                    <TableCell
                        key={column.field}
                        sx={{
                            position: 'sticky',
                            top: 0,
                            zIndex: 1,
                            // minWidth: column.width || 50,
                            // height: '70px',
                            whiteSpace: 'nowrap',
                            color: theme.palette.mode == "dark" ? "#EEE" : "#707070",
                            textAlign: "left",
                            fontFamily: "Roboto",
                            fontSize: "14px",
                            fontStyle: "normal",
                            fontWeight: 400,
                            lineHeight: "normal",
                            borderBottom: `1px solid ${theme.palette.mode == "dark" ? "#494958" : "#DFDFDF"}`,
                            background: `${theme.palette.mode == 'dark' ? '#232337' : '#FFF'}`,
                            paddingTop: '12px',
                            paddingBottom: '12px',
                            flex: column.width || 1,
                            justifyContent: 'space-between',
                            flexDirection: 'row',
                            alignItems: 'center',
                            verticalAlign: 'middle'
                        }}
                    >
                        <Box
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                // justifyContent: 'space-between',
                                width: '100%',
                            }}
                        > <TableSortLabel
                            sx={{
                                height: '1.5em',
                                color: theme.palette.mode == "dark" ? "#EEE" : "#707070",
                            }}
                            active={orderBy === column.field}
                            direction={orderBy === column.field ? order : 'asc'}
                            onClick={() => onRequestSort(column.field)}
                        >
                                {column.headerName}
                            </TableSortLabel>
                            {
                                filters.find(f => f.column === column.field)?.type ? <FilterAltIcon sx={{ color: theme.palette.mode == "dark" ? "#EEE" : "#707070" }} onClick={() => handleOpenFilter()} /> : ''
                            }


                            {/* <ColumnFilter
                        column={column}
                        filter={filters.find(f => f.column === column.field) || { column: column.field, type: null, value: '' }}
                        onFilterChange={onFilterChange}
                    /> */}
                        </Box>

                    </TableCell>
                ))}
            </TableRow>
        </TableHead>
    );
}
