import { ColumnConfig, FilterState, FilterType } from '../types/columnConfig';

export function applyFilter<T>(row: T, filter: FilterState, columnConfig: ColumnConfig[]): boolean | null {
    // If no filter type is set or value is empty (except for empty/notempty filters), consider it a match
    if (!filter.type ||
        (filter.value === '' &&
            filter.type !== 'empty' &&
            filter.type !== 'notempty' &&
            filter.type !== 'isempty')) {
        return true;
    }

    const columnValue = row[filter.column as keyof T];
    const config = columnConfig.find(col => col.field === filter.column);

    if (!config) return true;

    // Handle null/undefined values specially
    if (columnValue === null || columnValue === undefined) {
        if (filter.type === 'empty' || filter.type === 'isempty') return true;
        if (filter.type === 'notempty') return false;
        return false;
    }

    switch (config.type) {
        case 'string':
            return filterString(columnValue.toString(), filter.type as any, filter.value);
        case 'numeric':
            return filterNumeric(Number(columnValue), filter.type as any, filter.value);
        case 'date':
            return filterDate(columnValue.toString(), filter.type as any, filter.value);
        default:
            return true;
    }
}

function filterString(value: string, filterType: FilterType, filterValue: string | null): boolean {
    const lowerValue = value.toLowerCase();
    const lowerFilterValue = filterValue ? filterValue.toLowerCase() : '';

    switch (filterType) {
        case 'contains':
            return lowerValue.includes(lowerFilterValue);
        case 'equals':
            return lowerValue === lowerFilterValue;
        case 'startswith':
            return lowerValue.startsWith(lowerFilterValue);
        case 'endswith':
            return lowerValue.endsWith(lowerFilterValue);
        case 'isempty':
            return value.trim() === '';
        case 'notempty':
            return value.trim() !== '';
        default:
            return true;
    }
}

function filterNumeric(value: number, filterType: FilterType, filterValue: string | null): boolean {
    const numFilterValue = Number(filterValue);

    // Return true for invalid number filter values (except empty/notempty)
    if (isNaN(numFilterValue) && filterType !== 'empty' && filterType !== 'notempty') {
        return true;
    }

    switch (filterType) {
        case '=':
            return value === numFilterValue;
        case '!=':
            return value !== numFilterValue;
        case '>':
            return value > numFilterValue;
        case '<':
            return value < numFilterValue;
        case '>=':
            return value >= numFilterValue;
        case '<=':
            return value <= numFilterValue;
        case 'empty':
            return value === 0 || isNaN(value);
        case 'notempty':
            return value !== 0 && !isNaN(value);
        default:
            return true;
    }
}

// function filterDate(value: Date, filterType: FilterType, filterValue: string): boolean | null {
//     // If the filter value is not a valid date, don't filter (except for empty/notempty)
//     let dateFilterValue: Date | null = null;
//     try {
//         dateFilterValue = new Date(filterValue);
//         if (isNaN(dateFilterValue.getTime()) && filterType !== 'empty' && filterType !== 'notempty') {
//             return true;
//         }
//     } catch (e) {
//         if (filterType !== 'empty' && filterType !== 'notempty') {
//             return true;
//         }
//     }

//     switch (filterType) {
//         case '=':
//             return dateFilterValue && value.toDateString() === dateFilterValue.toDateString();
//         case '>':
//             return dateFilterValue && value > dateFilterValue;
//         case '<':
//             return dateFilterValue && value < dateFilterValue;
//         case '>=':
//             return dateFilterValue && value >= dateFilterValue;
//         case '<=':
//             return dateFilterValue && value <= dateFilterValue;
//         case 'empty':
//             return isNaN(value.getTime());
//         case 'notempty':
//             return !isNaN(value.getTime());
//         default:
//             return true;
//     }
// }


function filterDate(value: string, filterType: FilterType, filterValue: string | null): boolean | null {

    const rowDate = value ? normalizeDate(value) : null;
    const filterDate = filterValue ? new Date(filterValue) : null;

    switch (filterType) {
        case '=':
            return rowDate?.toDateString() === filterDate?.toDateString(); // Compare by date only (ignoring time)

        case '>':
            return rowDate && filterDate && rowDate > filterDate; // Compare if rowDate is greater than filterDate

        case '<':
            return rowDate && filterDate && rowDate < filterDate; // Compare if rowDate is less than filterDate

        case '>=':
            return rowDate && filterDate && rowDate >= filterDate; // Compare if rowDate is greater or equal to filterDate

        case '<=':
            return rowDate && filterDate && rowDate <= filterDate; // Compare if rowDate is less or equal to filterDate

        case 'empty':
            return rowDate === null || rowDate === undefined || isNaN(rowDate.getTime()); // Checks for empty date

        case 'notempty':
            return rowDate !== null && rowDate !== undefined && !isNaN(rowDate.getTime()); // Checks for non-empty date

        default:
            return true;
    }
}

function normalizeDate(dateStr: string): Date {
    const parts = dateStr.split("-"); // Split the string by '-'

    if (parts.length === 3) {
        const [day, month, year] = parts;
        return new Date(`${year}-${month}-${day}`); // Create a new Date object in YYYY-MM-DD format
    }

    return new Date(NaN); // Return an invalid Date if the string is in wrong format
}

export const getAvailableFiltersForType = (columnType: string): FilterType[] => {
    switch (columnType) {
        case 'string':
            return ['contains', 'equals', 'startswith', 'endswith', 'isempty', 'notempty'];
        case 'numeric':
            return ['=', '!=', '>', '<', '<=', '>=', 'empty', 'notempty'];
        case 'date':
            return ['=', '>', '<', '<=', '>=', 'empty', 'notempty'];
        default:
            return [];
    }
};

export const formatValue = (row: any, column: any): string => {


    // if (value === null || value === undefined) return '';


    if (column.renderCell) {
        return column.renderCell({ row })
    } else {
        return row[column.field]
    }
    // switch (formatType) {
    //     case 'currency':
    //         return `${Number(value).toLocaleString()} Cr`;
    //     case 'date':
    //         return new Date(value).toLocaleDateString();
    //     case 'number':
    //         return Number(value).toLocaleString();
    //     default:
    //         return String(value);
    // }
};