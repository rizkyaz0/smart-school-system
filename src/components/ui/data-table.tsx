import { cn } from '@/lib/utils';
import { EmptyState } from './empty-state';
import { Inbox } from 'lucide-react';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from './table';

export interface Column<T> {
  key: string;
  header: string;
  render: (item: T) => React.ReactNode;
  hideOn?: 'sm' | 'md' | 'lg';
  className?: string;
  headerClassName?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string;
  emptyMessage?: string;
  emptyDescription?: string;
  onRowClick?: (item: T) => void;
  rowActions?: (item: T) => React.ReactNode;
  /** Rendered inside the table card, below the table (e.g. pagination). */
  footer?: React.ReactNode;
  className?: string;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  emptyMessage = 'No data found.',
  emptyDescription,
  onRowClick,
  rowActions,
  footer,
  className,
}: DataTableProps<T>) {
  const responsiveClass = (hideOn?: 'sm' | 'md' | 'lg') => {
    if (!hideOn) return '';
    const map = { sm: 'hidden sm:table-cell', md: 'hidden md:table-cell', lg: 'hidden lg:table-cell' };
    return map[hideOn];
  };

  if (data.length === 0) {
    return (
      <div className={cn('overflow-hidden rounded-2xl border bg-card shadow-card', className)}>
        <EmptyState
          icon={<Inbox className="h-6 w-6 text-muted-foreground" />}
          title={emptyMessage}
          description={emptyDescription}
        />
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Desktop / tablet table */}
      <div className="hidden overflow-hidden rounded-2xl border bg-card shadow-card md:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  className={cn(
                    'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
                    responsiveClass(col.hideOn),
                    col.headerClassName,
                    col.className,
                  )}
                >
                  {col.header}
                </TableHead>
              ))}
              {rowActions && (
                <TableHead className="text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Actions
                </TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item) => (
              <TableRow
                key={keyExtractor(item)}
                onClick={() => onRowClick?.(item)}
                className={cn(onRowClick && 'cursor-pointer')}
              >
                {columns.map((col) => (
                  <TableCell key={col.key} className={cn(responsiveClass(col.hideOn), col.className)}>
                    {col.render(item)}
                  </TableCell>
                ))}
                {rowActions && (
                  <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                    {rowActions(item)}
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {footer && <div className="border-t border-border px-4 py-3">{footer}</div>}
      </div>

      {/* Mobile list-cards */}
      <div className="space-y-3 md:hidden">
        {data.map((item) => (
          <div
            key={keyExtractor(item)}
            onClick={() => onRowClick?.(item)}
            className={cn(
              'rounded-2xl border bg-card p-4 shadow-card',
              onRowClick && 'cursor-pointer active:bg-muted/40',
            )}
          >
            <div className="flex items-start justify-between gap-2">
              {/* First column shown prominently */}
              <div className="min-w-0 flex-1">{columns[0]?.render(item)}</div>
              {rowActions && (
                <div onClick={(e) => e.stopPropagation()}>{rowActions(item)}</div>
              )}
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
              {columns.slice(1).filter((c) => !c.hideOn).map((col) => (
                <div key={col.key} className="min-w-0">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {col.header}
                  </dt>
                  <dd className="truncate text-sm text-card-foreground">{col.render(item)}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
        {footer && (
          <div className="rounded-2xl border bg-card px-4 py-3 shadow-card">{footer}</div>
        )}
      </div>
    </div>
  );
}
