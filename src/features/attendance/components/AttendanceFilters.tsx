import { useState } from 'react';
import type { AttendanceFilters as Filters, AttendanceStatus } from '../../../types/attendance';
import { SearchInput } from '../../../components/ui/search-input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Button } from '../../../components/ui/button';
import { DateRangePicker } from '../../../components/ui/date-picker';
import { ToggleGroup, ToggleGroupItem } from '../../../components/ui/toggle-group';

interface Props {
  classes: string[];
  onFilterChange: (filters: Filters) => void;
  onExport: (format: 'csv' | 'excel') => void;
}

const defaultFilters: Filters = {
  search: '', class: '', status: '', dateFrom: '', dateTo: '', view: 'daily',
};

export default function AttendanceFilters({ classes, onFilterChange, onExport }: Props) {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [searchInput, setSearchInput] = useState('');

  const update = (patch: Partial<Filters>) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    onFilterChange(next);
  };

  const handleSearch = () => update({ search: searchInput });

  const reset = () => {
    setSearchInput('');
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  };

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-4 shadow-card">
      <SearchInput
        placeholder="Search student..."
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        onSearch={handleSearch}
      />

      <Select value={filters.class} onValueChange={(v) => update({ class: v })}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="All Classes" />
        </SelectTrigger>
        <SelectContent>
          {classes.map((c) => (
            <SelectItem key={c} value={c}>{c}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={filters.status} onValueChange={(v) => update({ status: v as AttendanceStatus | '' })}>
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="All Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="present">Present</SelectItem>
          <SelectItem value="late">Late</SelectItem>
          <SelectItem value="absent">Absent</SelectItem>
          <SelectItem value="excused">Excused</SelectItem>
        </SelectContent>
      </Select>

      <DateRangePicker
        from={filters.dateFrom}
        to={filters.dateTo}
        onChange={({ from, to }) => update({ dateFrom: from, dateTo: to })}
        placeholder="Date range"
        align="start"
        className="h-10 rounded-lg"
      />

      <ToggleGroup
        type="single"
        value={filters.view}
        onValueChange={(v) => v && update({ view: v as Filters['view'] })}
        variant="outline"
        size="sm"
      >
        <ToggleGroupItem value="daily">Daily</ToggleGroupItem>
        <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
      </ToggleGroup>

      <Button onClick={handleSearch}>Search</Button>
      <Button variant="outline" onClick={reset}>Reset</Button>

      <div className="flex items-center gap-2 border-l border-border pl-3">
        <span className="text-xs text-muted-foreground">Export:</span>
        <Button variant="outline" size="sm" onClick={() => onExport('csv')}>CSV</Button>
        <Button variant="outline" size="sm" onClick={() => onExport('excel')}>Excel</Button>
      </div>
    </div>
  );
}
