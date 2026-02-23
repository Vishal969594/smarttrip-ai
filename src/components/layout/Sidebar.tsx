import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';

export interface SidebarProps {
  activeItem?: 'dashboard' | 'trips' | 'intel' | 'settings';
}

function NavItem({ label, active }: { label: string; active?: boolean }) {
  return (
    <a
      href="#"
      className={[
        'flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors',
        active ? 'bg-white/10 text-slate-50 ring-1 ring-white/10' : 'text-slate-200/80 hover:bg-white/5'
      ].join(' ')}
    >
      <span>{label}</span>
      {active ? <Badge label="LIVE" tone="emerald" /> : null}
    </a>
  );
}

export default function Sidebar({ activeItem = 'dashboard' }: SidebarProps) {
  return (
    <GlassCard className="h-full p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold tracking-tight">SmartTrip AI</p>
          <p className="mt-1 text-xs text-slate-300/80">Travel Intelligence Platform</p>
        </div>
        <span className="rounded-full bg-indigo-400/10 px-2.5 py-1 text-xs font-semibold text-indigo-200 ring-1 ring-indigo-400/20">
          Beta
        </span>
      </div>

      <nav className="mt-6 flex flex-col gap-1">
        <NavItem label="Dashboard" active={activeItem === 'dashboard'} />
        <NavItem label="Trips" active={activeItem === 'trips'} />
        <NavItem label="Intel" active={activeItem === 'intel'} />
        <NavItem label="Settings" active={activeItem === 'settings'} />
      </nav>

      <div className="mt-6 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
        <p className="text-xs font-semibold text-slate-100">AI Tip</p>
        <p className="mt-1 text-xs text-slate-300/80">
          Optimize your budget by shifting flights to mid-week and locking stays 21–28 days before departure.
        </p>
      </div>
    </GlassCard>
  );
}
