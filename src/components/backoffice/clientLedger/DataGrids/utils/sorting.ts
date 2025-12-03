type Order = 'asc' | 'desc';


function normalizeDate(dateStr: string): Date {
    const parts = dateStr.split("-"); // Split the string by '-'

    if (parts.length === 3) {
        const [day, month, year] = parts;
        return new Date(`${year}-${month}-${day}`); // Create a new Date object in YYYY-MM-DD format
    }

    return new Date(NaN); // Return an invalid Date if the string is in wrong format
}

function descendingComparator<T>(a: T, b: T, orderBy: keyof T): number {
    const aValue = a[orderBy];
    const bValue = b[orderBy];

    // Handle date field specifically
    if (typeof aValue === 'string' && typeof bValue === 'string' && orderBy === 'EDT') {
        const aDate = normalizeDate(aValue);
        const bDate = normalizeDate(bValue);

        if (!isNaN(aDate.getTime()) && !isNaN(bDate.getTime())) {
            return bDate.getTime() - aDate.getTime(); // Descending
        }
    }

    // Fallback to default comparisons
    if (bValue < aValue) return -1;
    if (bValue > aValue) return 1;
    return 0;
}

export function getComparator<Key extends keyof any>(
    order: Order,
    orderBy: Key,
): (a: { [key in Key]: number | string }, b: { [key in Key]: number | string }) => number {
    return order === 'desc'
        ? (a, b) => descendingComparator(a, b, orderBy)
        : (a, b) => -descendingComparator(a, b, orderBy);
}

export type { Order };
