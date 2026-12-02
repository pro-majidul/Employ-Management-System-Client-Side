/* eslint-disable react/prop-types */
import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { motion } from "motion/react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Button from "./Button";

/**
 * Table used by every dashboard page.
 *
 * columns: [{ id, header, cell: (row) => node, align: 'left'|'right'|'center', className }]
 * mobileCard: (row) => node — when given, phones get a card list instead of the table.
 * empty: node shown when there are no rows.
 */
const DataTable = ({ columns, data = [], getRowId, loading = false, empty, mobileCard, caption }) => {
    const table = useReactTable({
        data,
        columns: columns.map(col => ({
            id: col.id,
            header: col.header,
            cell: ({ row }) => col.cell(row.original),
            meta: col,
        })),
        getCoreRowModel: getCoreRowModel(),
        getRowId,
    });

    const rows = table.getRowModel().rows;
    const alignClass = (align) => (align === "right" ? "text-right" : align === "center" ? "text-center" : "text-left");

    return (
        <>
            {/* Desktop / tablet table */}
            <div className={`${mobileCard ? "hidden md:block" : ""} overflow-x-auto rounded-2xl border border-line bg-white dark:border-line-dark dark:bg-ink-900`}>
                <table className="w-full text-sm">
                    {caption && <caption className="sr-only">{caption}</caption>}
                    <thead>
                        {table.getHeaderGroups().map(group => (
                            <tr key={group.id} className="border-b border-line bg-ink-50/70 dark:border-line-dark dark:bg-ink-800/40">
                                {group.headers.map(header => (
                                    <th
                                        key={header.id}
                                        scope="col"
                                        className={`whitespace-nowrap px-4 py-3 text-xs font-semibold text-ink-500 dark:text-ink-300 ${alignClass(header.column.columnDef.meta?.align)}`}
                                    >
                                        {flexRender(header.column.columnDef.header, header.getContext())}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody className="divide-y divide-line dark:divide-line-dark">
                        {loading && Array.from({ length: 4 }).map((_, i) => (
                            <tr key={`s${i}`} aria-hidden="true">
                                {columns.map(col => (
                                    <td key={col.id} className="px-4 py-4">
                                        <div className="h-4 w-3/4 animate-pulse rounded bg-ink-100 dark:bg-ink-800" />
                                    </td>
                                ))}
                            </tr>
                        ))}
                        {!loading && rows.length === 0 && (
                            <tr>
                                <td colSpan={columns.length} className="p-4">{empty}</td>
                            </tr>
                        )}
                        {!loading && rows.map((row, i) => (
                            <motion.tr
                                key={row.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.3, delay: Math.min(i, 10) * 0.03 }}
                                className="transition-colors hover:bg-brand-50/50 dark:hover:bg-ink-800/50"
                            >
                                {row.getVisibleCells().map(cell => (
                                    <td
                                        key={cell.id}
                                        className={`px-4 py-3.5 align-middle text-ink-700 dark:text-ink-100 ${alignClass(cell.column.columnDef.meta?.align)} ${cell.column.columnDef.meta?.className || ""}`}
                                    >
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                ))}
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Phone card list */}
            {mobileCard && (
                <div className="md:hidden">
                    {loading && (
                        <ul className="space-y-3" aria-hidden="true">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <li key={i} className="h-24 animate-pulse rounded-2xl border border-line bg-white dark:border-line-dark dark:bg-ink-900" />
                            ))}
                        </ul>
                    )}
                    {!loading && rows.length === 0 && empty}
                    {!loading && rows.length > 0 && (
                        <ul className="space-y-3">
                            {rows.map((row, i) => (
                                <motion.li
                                    key={row.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: Math.min(i, 10) * 0.04 }}
                                    className="rounded-2xl border border-line bg-white p-4 dark:border-line-dark dark:bg-ink-900"
                                >
                                    {mobileCard(row.original)}
                                </motion.li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </>
    );
};

/** Previous / next pager. `page` is 1-based. */
export const Pagination = ({ page, totalPages, onPrev, onNext, disabled = false }) => {
    const total = Math.max(1, totalPages || 1);
    return (
        <nav aria-label="Pagination" className="flex items-center justify-between gap-4">
            <Button variant="secondary" size="sm" onClick={onPrev} disabled={disabled || page <= 1}>
                <FiChevronLeft className="h-4 w-4" aria-hidden="true" /> Previous
            </Button>
            <p className="num text-sm text-ink-500 dark:text-ink-300">
                Page <span className="font-semibold text-ink-800 dark:text-white">{Math.min(page, total)}</span> of {total}
            </p>
            <Button variant="secondary" size="sm" onClick={onNext} disabled={disabled || page >= total}>
                Next <FiChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
        </nav>
    );
};

export default DataTable;
