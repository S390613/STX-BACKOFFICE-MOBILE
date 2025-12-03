import React from 'react';
import { TableRow, TableCell, TableBody, useTheme } from '@mui/material';
import { ColumnConfig } from '../types/columnConfig';
import { formatValue } from '../utils/filtering';
// Define the prop type for DataGridBody
type DataGridBodyProps<T> = {
    rows: T[];
    columnConfig: ColumnConfig[];
    reportCategory: string
};

export function DataGridBody<T>({ rows, columnConfig, reportCategory }: DataGridBodyProps<T>) {
    const theme = useTheme();
    // Only show visible columns
    const visibleColumns = columnConfig.filter(col => col.visible !== false);

    return (
        <TableBody >
            {rows.map((row: any, index) => (
                <TableRow key={reportCategory + row.id || index} hover >
                    {visibleColumns.map((column) => (
                        <TableCell
                            key={column.field}
                            sx={{
                                // minWidth: column.width || 50,
                                whiteSpace: 'nowrap',
                                color: theme.palette.mode == "dark" ? "#EEE" : "#707070",
                                textAlign: column.align || 'left',
                                fontFamily: "Roboto",
                                fontSize: "14px",
                                fontStyle: "normal",
                                fontWeight: 400,
                                lineHeight: "normal",
                                borderBottom: `1px solid ${theme.palette.mode == "dark" ? "#494958" : "#DFDFDF"}`,
                                paddingTop: '12px',
                                paddingBottom: '12px',
                                flex: column.flex || 1
                            }}
                        >
                            {formatValue(row, column)}
                        </TableCell>
                    ))}
                </TableRow>
            ))}
        </TableBody>
    );
}
