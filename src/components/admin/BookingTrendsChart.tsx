import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import GlassCard from '../ui/GlassCard';
import SectionHeader from '../ui/SectionHeader';
import type { BookingTrendPoint } from '../../types/admin';

export interface BookingTrendsChartProps {
  data: BookingTrendPoint[];
}

export default function BookingTrendsChart({ data }: BookingTrendsChartProps) {
  return (
    <GlassCard className="p-5">
      <SectionHeader title="Booking Trends" subtitle="Daily bookings over the last 30 days" />
      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 18, bottom: 0, left: -10 }}>
            <CartesianGrid stroke="rgba(148,163,184,0.15)" strokeDasharray="4 4" />
            <XAxis
              dataKey="date"
              tickFormatter={(v: string) => new Date(v).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
              tick={{ fill: 'rgba(226,232,240,0.75)', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(148,163,184,0.2)' }}
              tickLine={{ stroke: 'rgba(148,163,184,0.2)' }}
            />
            <YAxis
              tickFormatter={(v: number) => v.toString()}
              tick={{ fill: 'rgba(226,232,240,0.75)', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(148,163,184,0.2)' }}
              tickLine={{ stroke: 'rgba(148,163,184,0.2)' }}
            />
            <Tooltip
              contentStyle={{
                background: 'rgba(15, 23, 42, 0.85)',
                border: '1px solid rgba(255,255,255,0.10)',
                borderRadius: 12
              }}
              formatter={(value: number) => [`${value} bookings`, '']}
              labelFormatter={(label: string) => new Date(label).toLocaleDateString()}
            />
            <Bar dataKey="bookings" fill="rgba(129,140,248,1)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
