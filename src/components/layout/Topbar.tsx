import Button from '../ui/Button';
import GlassCard from '../ui/GlassCard';

export interface TopbarProps {
  title: string;
  subtitle: string;
}

export default function Topbar({ title, subtitle }: TopbarProps) {
  return (
    <GlassCard className="p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-50">{title}</h1>
          <p className="mt-1 text-sm text-slate-300/80">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary">New Trip</Button>
          <Button variant="primary">Run AI Analysis</Button>
        </div>
      </div>
    </GlassCard>
  );
}
