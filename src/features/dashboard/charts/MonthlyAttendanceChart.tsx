import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Download } from 'lucide-react';
import type { MonthlyAttendance } from '../../../types/dashboard';
import { ChartCard } from '../../../components/ui/chart-card';
import { Button } from '../../../components/ui/button';

interface Props {
  data: MonthlyAttendance[];
}

const tooltipStyle = {
  backgroundColor: 'hsl(var(--background))',
  border: '1px solid hsl(var(--border))',
  borderRadius: '8px',
  fontSize: 13,
};

export default function MonthlyAttendanceChart({ data }: Props) {
  const latestIndex = data.length - 1;

  const handleExport = () => {
    const rows = [['Month', 'Attendance (%)'], ...data.map((d) => [d.month, String(d.percentage)])];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'monthly-attendance.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ChartCard
      title="Monthly Attendance Rate"
      action={
        <Button variant="outline" size="sm" className="gap-1.5 text-xs h-8" onClick={handleExport}>
          <Download className="h-3.5 w-3.5" />
          Export
        </Button>
      }
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} />
          <YAxis
            domain={[75, 100]}
            tick={{ fontSize: 13 }}
            stroke="hsl(var(--muted-foreground))"
            tickFormatter={(v) => `${v}%`}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(value) => [`${value}%`, 'Attendance']}
          />
          <Bar
            dataKey="percentage"
            name="Attendance"
            radius={[12, 12, 0, 0]}
            maxBarSize={40}
          >
            {data.map((_entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={index === latestIndex ? 'hsl(var(--lime))' : 'hsl(var(--primary) / 0.2)'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
