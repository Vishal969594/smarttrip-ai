import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export interface TopNavbarProps {
  title: string;
  subtitle: string;
  userName: string;
  userEmail: string;
  plan: 'Free' | 'Pro' | 'Team';
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? 'U';
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? '' : '';
  return (first + last).toUpperCase();
}

export default function TopNavbar({ title, subtitle, userName, userEmail, plan }: TopNavbarProps) {
  return (
    <GlassCard className="p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold tracking-tight text-slate-50">{title}</h1>
          <p className="mt-1 truncate text-sm text-slate-300/80">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary">New Trip</Button>
          <Button variant="primary">Run AI Scan</Button>

          <div className="ml-1 hidden h-10 w-px bg-white/10 sm:block" />

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex sm:flex-col sm:items-end">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-slate-50">{userName}</p>
                <Badge label={plan} tone={plan === 'Pro' ? 'emerald' : plan === 'Team' ? 'amber' : 'slate'} />
              </div>
              <p className="text-xs text-slate-300/80">{userEmail}</p>
            </div>

            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/5 text-sm font-semibold text-slate-50 ring-1 ring-white/10">
              {initials(userName)}
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
