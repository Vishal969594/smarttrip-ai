import GlassCard from '../ui/GlassCard';

export interface AdminMetricsCardProps {
  title: string;
  value: string | number;
  delta?: number;
  trend?: 'up' | 'down' | 'neutral';
}

export default function AdminMetricsCard({ title, value, delta, trend }: AdminMetricsCardProps) {
  const trendColor = trend === 'up' ? 'text-green-400' : trend === 'down' ? 'text-red-400' : 'text-slate-400';
  const deltaSymbol = trend === 'up' ? '+' : trend === 'down' ? '-' : '';

  return (
    <GlassCard className="p-5">
      <p className="text-xs font-medium text-slate-300/80">{title}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">{value}</p>
      {delta != null && trend ? (
        <p className={`mt-2 text-xs font-medium ${trendColor}`}>
          {deltaSymbol}{delta}
        </p>
      ) : null}
    </GlassCard>
  );
}
