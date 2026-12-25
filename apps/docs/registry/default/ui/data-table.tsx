"use client";

import * as React from "react";
import {
  type Column,
  type ColumnDef,
  type ColumnFiltersState,
  type ColumnVisibilityState,
  type RowData,
  type RowSelectionState,
  type SortingState,
  type Table as TanStackTable,
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFns,
  flexRender,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFns,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Settings2,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// TanStack Table v9 is feature-based: a table only has the state and APIs of
// the features it registers. DataTable registers a fixed set. Module scope
// keeps the object stable across renders, which v9 requires.
export const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  columnFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  columnVisibilityFeature,
  sortedRowModel: createSortedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  // Full registries so sortFn / filterFn "auto" resolve as they did in v8.
  sortFns,
  filterFns,
});

export type DataTableFeatures = typeof dataTableFeatures;

/** Column definition for a DataTable. Use this to type your columns array. */
export type DataTableColumnDef<TData extends RowData> = ColumnDef<
  DataTableFeatures,
  TData
>;

interface DataTableProps<TData extends RowData> {
  columns: DataTableColumnDef<TData>[];
  data: TData[];
  pageSize?: number;
  filterColumn?: string;
  filterPlaceholder?: string;
  enableColumnVisibility?: boolean;
  /** Shown in place of rows when there is nothing to display. */
  emptyState?: React.ReactNode;
  /** Called with the selected rows' data whenever the selection changes. */
  onSelectedRowsChange?: (rows: TData[]) => void;
}

export function DataTable<TData extends RowData>({
  columns,
  data,
  pageSize = 10,
  filterColumn,
  filterPlaceholder = "Filter...",
  enableColumnVisibility = false,
  emptyState = "No results.",
  onSelectedRowsChange,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<ColumnVisibilityState>({});

  const table = useTable({
    features: dataTableFeatures,
    data,
    columns,
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    state: { sorting, rowSelection, columnFilters, columnVisibility },
    initialState: { pagination: { pageIndex: 0, pageSize } },
  });

  // Report the selection as row data, so consumers do not need the table
  // instance. The ref keeps an inline callback from re-running the effect.
  const onSelectedRowsChangeRef = React.useRef(onSelectedRowsChange);
  React.useEffect(() => {
    onSelectedRowsChangeRef.current = onSelectedRowsChange;
  });
  React.useEffect(() => {
    onSelectedRowsChangeRef.current?.(
      table.getSelectedRowModel().rows.map((row) => row.original),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-run only when the selection changes
  }, [rowSelection]);

  return (
    <div className="w-full">
      {(filterColumn || enableColumnVisibility) && (
        <div className="flex items-center gap-2 pb-4">
          {filterColumn && (
            <Input
              placeholder={filterPlaceholder}
              value={
                (table.getColumn(filterColumn)?.getFilterValue() as string) ??
                ""
              }
              onChange={(event) =>
                table
                  .getColumn(filterColumn)
                  ?.setFilterValue(event.target.value)
              }
              className="max-w-sm"
            />
          )}
          {enableColumnVisibility && (
            <DropdownMenu>
              <DropdownMenuTrigger {...{ asChild: true }}>
                <Button variant="outline" size="sm" className="ml-auto">
                  <Settings2 className="size-4" />
                  View
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {table
                  .getAllColumns()
                  .filter((column) => column.getCanHide())
                  .map((column) => (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      checked={column.getIsVisible()}
                      onCheckedChange={(value) =>
                        column.toggleVisibility(!!value)
                      }
                    >
                      {column.id}
                    </DropdownMenuCheckboxItem>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      )}
      <div className="overflow-hidden rounded-lg border border-wuko-border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={table.getVisibleLeafColumns().length || 1}
                  className="h-24 text-center text-wuko-text-muted"
                >
                  {emptyState}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination table={table} />
    </div>
  );
}
DataTable.displayName = "DataTable";

interface DataTablePaginationProps<TData extends RowData> {
  table: TanStackTable<DataTableFeatures, TData>;
}

function DataTablePagination<TData extends RowData>({
  table,
}: DataTablePaginationProps<TData>) {
  const totalRows = table.getFilteredRowModel().rows.length;
  const { pageSize, pageIndex } = table.store.state.pagination;
  const firstRow = totalRows === 0 ? 0 : pageIndex * pageSize + 1;
  const lastRow = Math.min((pageIndex + 1) * pageSize, totalRows);

  return (
    <div className="flex items-center justify-between px-2 py-4">
      <div className="flex flex-col gap-1 text-sm text-wuko-text-muted">
        <div>
          Showing {firstRow}–{lastRow} of {totalRows}
        </div>
        {table.getFilteredSelectedRowModel().rows.length > 0 && (
          <div>{table.getFilteredSelectedRowModel().rows.length} selected</div>
        )}
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          <ChevronLeft className="size-4" />
          Prev
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}
DataTablePagination.displayName = "DataTablePagination";

interface SortableHeaderProps<TData extends RowData, TValue> {
  children: React.ReactNode;
  column: Column<DataTableFeatures, TData, TValue>;
}

export function SortableHeader<TData extends RowData, TValue>({
  children,
  column,
}: SortableHeaderProps<TData, TValue>) {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      className="-ml-3 h-8 data-[state=open]:bg-wuko-card/60"
    >
      {children}
      <ArrowUpDown className="ml-2 size-3.5" />
    </Button>
  );
}
SortableHeader.displayName = "SortableHeader";

export { DataTablePagination };
