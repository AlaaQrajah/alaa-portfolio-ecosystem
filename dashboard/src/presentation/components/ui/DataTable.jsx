import { useState } from 'react';
import {
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFns,
  flexRender,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  sortFns,
  tableFeatures,
  useTable,
} from '@tanstack/react-table';
import { ArrowUpDown, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { cn } from '../../lib/utils';

const dataTableFeatures = tableFeatures({
  globalFilteringFeature,
  rowSortingFeature,
  rowPaginationFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns,
  sortFns,
});

export function DataTable({
  columns,
  data = [],
  searchPlaceholder = 'Search...',
  emptyText = 'No records found.',
  pageSize = 8,
}) {
  const [sorting, setSorting] = useState([]);
  const [globalFilter, setGlobalFilter] = useState('');

  const table = useTable({
    features: dataTableFeatures,
    data,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    initialState: {
      pagination: { pageSize },
    },
  });

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search
          className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2"
          style={{ color: 'var(--text-secondary)' }}
        />
        <input
          value={globalFilter ?? ''}
          onChange={(e) => setGlobalFilter(e.target.value)}
          placeholder={searchPlaceholder}
          style={{
            borderRadius: 'var(--radius-button)',
            borderColor: 'var(--card-border)',
            backgroundColor: 'color-mix(in srgb, var(--bg-surface) 28%, var(--bg-primary))',
            color: 'var(--text-primary)',
          }}
          className="w-full border ps-10 pe-4 py-2 text-sm placeholder:opacity-60 focus:outline-none focus:ring-2 focus:ring-themeAccent/30 theme-transition"
        />
      </div>

      <div
        className="glass-card overflow-x-auto p-0"
        style={{ borderColor: 'var(--card-border)' }}
      >
        <table className="w-full text-start text-sm">
          <thead
            className="border-b text-xs font-semibold uppercase tracking-wider"
            style={{
              borderColor: 'var(--card-border)',
              backgroundColor: 'var(--surface-soft)',
              color: 'var(--text-secondary)',
            }}
          >
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const canSort = header.column.getCanSort();
                  return (
                    <th key={header.id} className="px-4 py-3.5 text-start">
                      {header.isPlaceholder ? null : (
                        <button
                          type="button"
                          onClick={
                            canSort ? header.column.getToggleSortingHandler() : undefined
                          }
                          className={cn(
                            'inline-flex items-center gap-1.5 theme-transition',
                            canSort && 'cursor-pointer hover:brightness-125'
                          )}
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                          {canSort && <ArrowUpDown className="h-3.5 w-3.5 opacity-60" />}
                        </button>
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {emptyText}
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-t transition-colors hover:bg-white/[0.03]"
                  style={{ borderColor: 'color-mix(in srgb, var(--card-border) 55%, transparent)' }}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="px-4 py-3.5 align-middle"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {table.getPageCount() > 1 && (
        <div
          className="flex items-center justify-between text-xs"
          style={{ color: 'var(--text-secondary)' }}
        >
          <span>
            {(table.state?.pagination?.pageIndex ?? 0) + 1} / {table.getPageCount()}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              style={{
                borderRadius: 'var(--radius-button)',
                borderColor: 'var(--card-border)',
                color: 'var(--text-primary)',
              }}
              className="border p-1.5 disabled:opacity-40 hover:brightness-110 theme-transition cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              style={{
                borderRadius: 'var(--radius-button)',
                borderColor: 'var(--card-border)',
                color: 'var(--text-primary)',
              }}
              className="border p-1.5 disabled:opacity-40 hover:brightness-110 theme-transition cursor-pointer"
            >
              <ChevronRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DataTable;
