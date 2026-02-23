import GlassCard from '../ui/GlassCard';

export interface KpiCardProps {
  label: string;
  value: string;
  deltaLabel?: string;
}

export default function KpiCard({ label, value, deltaLabel }: KpiCardProps) {
  return (
    <GlassCard className="p-5">
      <p className="text-xs font-medium text-slate-300/80">{label}</p>
      <div className="mt-2 flex items-end justify-between gap-3">
        <p className="text-2xl font-semibold tracking-tight text-slate-50">{value}</p>
        {deltaLabel ? (
          <span className="rounded-full bg-indigo-400/10 px-2.5 py-1 text-xs font-semibold text-indigo-200 ring-1 ring-indigo-400/20">
            {deltaLabel}
          </span>
        ) : null}
      </div>
    </GlassCard>
  );
}
