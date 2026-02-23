import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { SpendBreakdownSlice } from '../../types/dashboard';
import GlassCard from '../ui/GlassCard';
import SectionHeader from '../ui/SectionHeader';

export interface SpendBreakdownChartProps {
  data: SpendBreakdownSlice[];
}

const COLORS = ['#818cf8', '#22c55e', '#f97316', '#38bdf8', '#a78bfa', '#f43f5e'];

export default function SpendBreakdownChart({ data }: SpendBreakdownChartProps) {
  return (
    <GlassCard className="p-5">
      <SectionHeader title="Spend Breakdown" subtitle="Projected costs across your upcoming trips" />
      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip
              contentStyle={{
                background: 'rgba(15, 23, 42, 0.85)',
                border: '1px solid rgba(255,255,255,0.10)',
                borderRadius: 12
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Projected']}
            />
            <Legend
              verticalAlign="bottom"
              height={48}
              wrapperStyle={{ color: 'rgba(226,232,240,0.75)', fontSize: 12 }}
            />
            <Pie data={data} dataKey="valueUsd" nameKey="category" innerRadius={55} outerRadius={85} paddingAngle={4}>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} opacity={0.9} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
