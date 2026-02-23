import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import type { TripsOverTimePoint } from '../../types/dashboard';
import GlassCard from '../ui/GlassCard';
import SectionHeader from '../ui/SectionHeader';

export interface TripsOverTimeChartProps {
  data: TripsOverTimePoint[];
}

function formatTick(value: string) {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export default function TripsOverTimeChart({ data }: TripsOverTimeChartProps) {
  return (
    <GlassCard className="p-5">
      <SectionHeader title="Trips Over Time" subtitle="Demand signals from your saved and active itineraries" />
      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 16, bottom: 0, left: -10 }}>
            <CartesianGrid stroke="rgba(148,163,184,0.15)" strokeDasharray="4 4" />
            <XAxis
              dataKey="date"
              tickFormatter={formatTick}
              tick={{ fill: 'rgba(226,232,240,0.75)', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(148,163,184,0.2)' }}
              tickLine={{ stroke: 'rgba(148,163,184,0.2)' }}
            />
            <YAxis
              tick={{ fill: 'rgba(226,232,240,0.75)', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(148,163,184,0.2)' }}
              tickLine={{ stroke: 'rgba(148,163,184,0.2)' }}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                background: 'rgba(15, 23, 42, 0.85)',
                border: '1px solid rgba(255,255,255,0.10)',
                borderRadius: 12
              }}
              labelStyle={{ color: 'rgba(226,232,240,0.85)' }}
              itemStyle={{ color: 'rgba(129,140,248,1)' }}
            />
            <Line
              type="monotone"
              dataKey="trips"
              stroke="rgba(129,140,248,1)"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
