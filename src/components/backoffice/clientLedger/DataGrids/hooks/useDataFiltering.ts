import { useMemo } from 'react';
import { FilterState, ColumnConfig } from '../types/columnConfig';
import { applyFilter } from '../utils/filtering';

export function useDataFiltering<T>(rows: T[], filters: FilterState[], columnConfig: ColumnConfig[]) {
    const filteredRows = useMemo(() => {
        return rows.filter((row) => {
            return filters.every(filter => applyFilter(row, filter, columnConfig));
        });
    }, [rows, filters, columnConfig]);

    return filteredRows;
}
