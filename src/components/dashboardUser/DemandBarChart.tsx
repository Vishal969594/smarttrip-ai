import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import type { DemandPoint } from '../../types/userDashboard';
import GlassCard from '../ui/GlassCard';
import SectionHeader from '../ui/SectionHeader';

export interface DemandBarChartProps {
  data: DemandPoint[];
}

export default function DemandBarChart({ data }: DemandBarChartProps) {
  return (
    <GlassCard className="p-5">
      <SectionHeader title="Demand Analysis" subtitle="Market demand index across top destinations" />
      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 18, bottom: 0, left: -10 }}>
            <CartesianGrid stroke="rgba(148,163,184,0.15)" strokeDasharray="4 4" />
            <XAxis
              dataKey="market"
              tick={{ fill: 'rgba(226,232,240,0.75)', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(148,163,184,0.2)' }}
              tickLine={{ stroke: 'rgba(148,163,184,0.2)' }}
            />
            <YAxis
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
              formatter={(value: number) => [value.toFixed(0), 'Demand Index']}
            />
            <Bar dataKey="demandIndex" radius={[10, 10, 10, 10]} fill="rgba(56,189,248,0.85)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
