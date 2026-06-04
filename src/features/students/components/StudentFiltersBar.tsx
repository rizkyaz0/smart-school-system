import { useState } from 'react';
import type { StudentFilters, StudentGender, StudentStatus } from '../../../types/student';
import { SearchInput } from '../../../components/ui/search-input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Button } from '../../../components/ui/button';

interface Props {
  classes: string[];
  onFilterChange: (filters: StudentFilters) => void;
}

const defaultFilters: StudentFilters = { search: '', class: '', gender: '', status: '' };

export default function StudentFiltersBar({ classes, onFilterChange }: Props) {
  const [filters, setFilters] = useState<StudentFilters>(defaultFilters);
  const [searchInput, setSearchInput] = useState('');

  const update = (patch: Partial<StudentFilters>) => {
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
        placeholder="Search by name, NISN, ID, or RFID..."
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        onSearch={handleSearch}
      />

      <Select value={filters.class} onValueChange={(value) => update({ class: value })}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="All Classes" />
        </SelectTrigger>
        <SelectContent>
          {classes.map((c) => (
            <SelectItem key={c} value={c}>{c}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={filters.gender} onValueChange={(value) => update({ gender: value as StudentGender | '' })}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="All Genders" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="male">Male</SelectItem>
          <SelectItem value="female">Female</SelectItem>
        </SelectContent>
      </Select>

      <Select value={filters.status} onValueChange={(value) => update({ status: value as StudentStatus | '' })}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="All Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="inactive">Inactive</SelectItem>
          <SelectItem value="graduated">Graduated</SelectItem>
          <SelectItem value="suspended">Suspended</SelectItem>
        </SelectContent>
      </Select>

      <Button onClick={handleSearch}>Search</Button>
      <Button variant="outline" onClick={reset}>Reset</Button>
    </div>
  );
}
