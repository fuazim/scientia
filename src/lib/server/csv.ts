/**
 * Export data to CSV format.
 */
export function exportToCSV<T extends Record<string, unknown>>(
    data: T[],
    columns: { key: keyof T; label: string }[]
): string {
    if (data.length === 0) {
        return columns.map((c) => c.label).join(',');
    }

    // Header row
    const header = columns.map((c) => escapeCSV(c.label)).join(',');

    // Data rows
    const rows = data.map((item) =>
        columns.map((col) => escapeCSV(String(item[col.key] ?? ''))).join(',')
    );

    return [header, ...rows].join('\n');
}

/**
 * Escape a value for CSV format.
 */
function escapeCSV(value: string): string {
    if (value.includes(',') || value.includes('"') || value.includes('\n')) {
        return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
}
