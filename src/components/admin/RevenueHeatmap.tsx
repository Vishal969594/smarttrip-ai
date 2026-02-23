import GlassCard from '../ui/GlassCard';
import SectionHeader from '../ui/SectionHeader';
import type { RevenueHeatmapCell } from '../../types/admin';

export interface RevenueHeatmapProps {
  data: RevenueHeatmapCell[];
}

function getIntensity(rev: number) {
  if (rev > 20000) return 'bg-red-500/90';
  if (rev > 12000) return 'bg-orange-500/90';
  if (rev > 6000) return 'bg-yellow-500/90';
  return 'bg-green-500/90';
}

export default function RevenueHeatmap({ data }: RevenueHeatmapProps) {
  const weeks = data.reduce<string[]>((acc, cur) => {
    const week = new Date(cur.day).getUTCDate() <= 7 ? 'W1' : new Date(cur.day).getUTCDate() <= 14 ? 'W2' : new Date(cur.day).getUTCDate() <= 21 ? 'W3' : 'W4';
    if (!acc.includes(week)) acc.push(week);
    return acc;
  }, []);

  const grid = weeks.map((week) => {
    const weekData = data.filter((d) => {
      const d = new Date(d.day);
      const w = d.getUTCDate() <= 7 ? 'W1' : d.getUTCDate() <= 14 ? 'W2' : d.getUTCDate() <= 21 ? 'W3' : 'W4';
      return w === week;
    });
    return { week, days: weekData };
  });

  return (
    <GlassCard className="p-5">
      <SectionHeader title="Revenue Heatmap" subtitle="Daily revenue intensity by week" />
      <div className="mt-4 grid grid-cols-4 gap-2 text-xs">
        {grid.map(({ week, days }) => (
          <div key={week}>
            <p className="mb-2 text-center font-medium text-slate-300/80">{week}</p>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 7 }, (_, i) => {
                const cell = days.find((d) => new Date(d.day).getUTCDate() === i + 1);
                return (
                  <div
                    key={i}
                    className={`aspect-square rounded ${cell ? getIntensity(cell.revenueUsd) : 'bg-slate-800/40'}`}
                    title={cell ? `$${cell.revenueUsd.toLocaleString()}` : ''}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
