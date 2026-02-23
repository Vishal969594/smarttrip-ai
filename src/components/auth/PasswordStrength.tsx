export interface PasswordStrengthResult {
  score: number;
  label: 'Weak' | 'Fair' | 'Good' | 'Strong';
}

export function evaluatePasswordStrength(password: string): PasswordStrengthResult {
  const p = password ?? '';

  let score = 0;
  if (p.length >= 8) score += 1;
  if (p.length >= 12) score += 1;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) score += 1;
  if (/\d/.test(p)) score += 1;
  if (/[^A-Za-z0-9]/.test(p)) score += 1;

  const capped = Math.min(score, 4);
  const label: PasswordStrengthResult['label'] =
    capped <= 1 ? 'Weak' : capped === 2 ? 'Fair' : capped === 3 ? 'Good' : 'Strong';

  return { score: capped, label };
}

export interface PasswordStrengthProps {
  password: string;
}

export default function PasswordStrength({ password }: PasswordStrengthProps) {
  const { score, label } = evaluatePasswordStrength(password);

  const bar = (i: number) => {
    const active = score >= i;
    const color =
      score <= 1 ? 'bg-rose-400' : score === 2 ? 'bg-amber-400' : score === 3 ? 'bg-emerald-400' : 'bg-indigo-400';

    return (
      <div
        key={i}
        className={[
          'h-1.5 flex-1 rounded-full transition-colors',
          active ? color : 'bg-white/10'
        ].join(' ')}
      />
    );
  };

  return (
    <div className="mt-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-200/80">Password strength</span>
        <span className="text-xs font-semibold text-slate-100">{label}</span>
      </div>
      <div className="mt-2 flex gap-2">{[1, 2, 3, 4].map(bar)}</div>
    </div>
  );
}
