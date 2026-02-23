import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import type { PriceTrendPoint } from '../../types/userDashboard';
import GlassCard from '../ui/GlassCard';
import SectionHeader from '../ui/SectionHeader';

export interface PriceTrendChartProps {
  data: PriceTrendPoint[];
}

function formatTick(value: string) {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export default function PriceTrendChart({ data }: PriceTrendChartProps) {
  return (
    <GlassCard className="p-5">
      <SectionHeader
        title="Flight Price Prediction"
        subtitle="7-day forecast for your watched routes"
      />
      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 18, bottom: 0, left: -10 }}>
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
              tickFormatter={(v: number) => `$${v}`}
            />
            <Tooltip
              contentStyle={{
                background: 'rgba(15, 23, 42, 0.85)',
                border: '1px solid rgba(255,255,255,0.10)',
                borderRadius: 12
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Price']}
            />
            <Line
              type="monotone"
              dataKey="predictedUsd"
              stroke="rgba(129,140,248,1)"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="actualUsd"
              stroke="rgba(34,197,94,0.95)"
              strokeWidth={2}
              dot={false}
              strokeDasharray="5 4"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 text-xs text-slate-300/70">
        Predicted is a model forecast; actual reflects recent observed prices when available.
      </p>
    </GlassCard>
  );
}
