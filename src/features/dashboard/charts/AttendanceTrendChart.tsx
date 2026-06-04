import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import type { AttendanceTrend } from '../../../types/dashboard';
import { ChartCard } from '../../../components/ui/chart-card';

interface Props {
  data: AttendanceTrend[];
}

const tooltipStyle = {
  backgroundColor: 'hsl(var(--background))',
  border: '1px solid hsl(var(--border))',
  borderRadius: '8px',
  fontSize: 13,
};

export default function AttendanceTrendChart({ data }: Props) {
  return (
    <ChartCard title="Attendance Trend (12 Weeks)">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis
            domain={[80, 100]}
            tick={{ fontSize: 13 }}
            stroke="hsl(var(--muted-foreground))"
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(value) => [`${value}%`, 'Rate']}
          />
          <ReferenceLine y={90} stroke="hsl(var(--muted-foreground))" strokeDasharray="5 5" label="Target 90%" />
          <Line
            type="monotone"
            dataKey="rate"
            name="Attendance Rate"
            stroke="#10b981"
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#10b981' }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
