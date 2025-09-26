import React, { useState, useEffect } from 'react';
import { Table, TableContainer, Paper, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, useTheme } from '@mui/material';
import { CustomScrollArea } from './scroll-area';
import { generateRows } from './sampleData';
import { DataGridHeader } from './components/DataGridHeader';
import { DataGridBody } from './components/DataGridBody';
import { useDataFiltering } from './hooks/useDataFiltering';
import { getComparator, type Order } from './utils/sorting';
import { ColumnConfig, FilterState } from './types/columnConfig';
import { CommonColumnFilter } from '../DataGrids/components/commonColumnFilter';
interface DataGridProps {
    columnConfig: ColumnConfig[];
    rows: any[];
    reportCategory: string,
    handleOpenFilter: any,
    handleCloseFilter: any,
    openFilter: boolean
}

export const DataGrid: React.FC<DataGridProps> = ({ columnConfig, rows, reportCategory, handleOpenFilter, handleCloseFilter, openFilter }) => {
    // If no data is provided, generate sample data
    // const [rows, setRows] = useState<any[]>([]);

    // useEffect(() => {
    //     if (data) {
    //         setRows(data);
    //     } else {
    //         setRows(generateRows(2000));
    //     }
    // }, [data]);

    // Create initial filter states based on column config
    const theme = useTheme()
    const [filters, setFilters] = useState<FilterState[]>(
        columnConfig.map(col => ({ column: col.field, type: null, value: '' }))
    );

    const [newFilters, setNewFilters] = useState<FilterState[]>(
        columnConfig.map(col => ({ column: col.field, type: null, value: '' }))
    );


    const [order, setOrder] = useState<Order>('asc');
    const [orderBy, setOrderBy] = useState<string>(columnConfig[0]?.field || 'id');

    React.useEffect(() => {
        setOrderBy(columnConfig[0]?.field || 'id');
        setOrder('asc');
        setFilters(columnConfig.map(col => ({ column: col.field, type: null, value: '' })))
    }, [columnConfig]);

    const handleRequestSort = (property: string) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const handleFilterChange = (newFilter: FilterState) => {
        setNewFilters(prev => {
            const index = prev.findIndex(filter => filter.column === newFilter.column);
            if (index >= 0) {
                const newFilters = [...prev];
                newFilters[index] = newFilter;
                return newFilters;
            }
            return [...prev, newFilter];
        });
    };


    // Handle Apply Filters
    const handleApplyFilters = () => {
        setFilters(newFilters)
        // You can trigger the table re-render or data fetch here based on applied filters
        handleCloseFilter();
    };


    // Handle Clear All Filters
    const handleClearAllFilters = () => {
        setNewFilters(columnConfig.map(col => ({ column: col.field, type: null, value: '' })))
        setFilters(columnConfig.map(col => ({ column: col.field, type: null, value: '' })));
        handleCloseFilter();

    };

    const filteredRows = useDataFiltering(rows, filters, columnConfig);
    const sortedAndFilteredRows = [...filteredRows].sort(getComparator(order, orderBy));

    return (
        <>
            {/* <Button variant="contained" color="primary" onClick={handleOpenFilter}>
                Open Filters
            </Button> */}
            <CustomScrollArea className="h-[600px] w-full rounded-lg border">
                <Box sx={{ width: '100%', overflow: 'auto' }}>
                    <TableContainer
                        // component={Paper}
                        sx={{
                            maxHeight: 500,
                            overflow: 'auto',
                            '& .MuiTableContainer-root': {
                                overflow: 'auto'
                            }
                        }}
                    >
                        <Table stickyHeader>
                            <DataGridHeader
                                columnConfig={columnConfig}
                                orderBy={orderBy}
                                order={order}
                                filters={filters}
                                handleOpenFilter={handleOpenFilter}
                                onRequestSort={handleRequestSort}
                                onFilterChange={handleFilterChange}
                            />
                            <DataGridBody
                                rows={sortedAndFilteredRows}
                                columnConfig={columnConfig}
                                reportCategory={reportCategory}

                            />
                        </Table>
                    </TableContainer>
                </Box>
            </CustomScrollArea>

            <Dialog open={openFilter} onClose={handleCloseFilter} fullWidth>
                <DialogTitle>Apply Filters</DialogTitle>
                <DialogContent>
                    {/* Loop through columns and display the ColumnFilter component */}
                    {columnConfig.map((column) => (
                        <CommonColumnFilter
                            key={column.field}
                            column={column}
                            filter={filters.find(f => f.column === column.field) || { column: column.field, type: null, value: '' }}
                            onFilterChange={handleFilterChange}
                        />
                    ))}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClearAllFilters} color="secondary">
                        Clear All
                    </Button>
                    <Button onClick={handleApplyFilters} color="primary">
                        Apply
                    </Button>
                </DialogActions>
            </Dialog>
        </>

    );
};
