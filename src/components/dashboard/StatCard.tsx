import GlassCard from '../ui/GlassCard';

export interface StatCardProps {
  label: string;
  value: string;
  delta?: string;
}

export default function StatCard({ label, value, delta }: StatCardProps) {
  return (
    <GlassCard className="p-5">
      <p className="text-xs font-medium text-slate-300/80">{label}</p>
      <div className="mt-2 flex items-end justify-between gap-3">
        <p className="text-2xl font-semibold tracking-tight text-slate-50">{value}</p>
        {delta ? (
          <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/20">
            {delta}
          </span>
        ) : null}
      </div>
    </GlassCard>
  );
}
