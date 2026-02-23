export type BadgeTone = 'slate' | 'emerald' | 'amber' | 'rose';

export interface BadgeProps {
  label: string;
  tone?: BadgeTone;
}

const toneClass: Record<BadgeTone, string> = {
  slate: 'bg-slate-400/10 text-slate-200 ring-slate-400/20',
  emerald: 'bg-emerald-400/10 text-emerald-200 ring-emerald-400/20',
  amber: 'bg-amber-400/10 text-amber-200 ring-amber-400/20',
  rose: 'bg-rose-400/10 text-rose-200 ring-rose-400/20'
};

export default function Badge({ label, tone = 'slate' }: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium',
        'ring-1',
        toneClass[tone]
      ].join(' ')}
    >
      {label}
    </span>
  );
}
