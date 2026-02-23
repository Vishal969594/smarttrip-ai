import type { TripInsight } from '../../types/dashboard';
import Badge from '../ui/Badge';
import GlassCard from '../ui/GlassCard';
import SectionHeader from '../ui/SectionHeader';

export interface TopInsightsTableProps {
  items: TripInsight[];
}

function riskTone(risk: TripInsight['riskLevel']) {
  if (risk === 'low') return 'emerald';
  if (risk === 'medium') return 'amber';
  return 'rose';
}

export default function TopInsightsTable({ items }: TopInsightsTableProps) {
  return (
    <GlassCard className="p-5">
      <SectionHeader
        title="Top Insights"
        subtitle="AI-ranked destinations with budget and risk signals"
      />
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="text-xs text-slate-300/70">
              <th className="whitespace-nowrap px-2 py-2 font-semibold">Destination</th>
              <th className="whitespace-nowrap px-2 py-2 font-semibold">Dates</th>
              <th className="whitespace-nowrap px-2 py-2 font-semibold">Confidence</th>
              <th className="whitespace-nowrap px-2 py-2 font-semibold">Est. Budget</th>
              <th className="whitespace-nowrap px-2 py-2 font-semibold">Risk</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className="border-t border-white/10 text-slate-100">
                <td className="whitespace-nowrap px-2 py-3 font-medium">{it.destination}</td>
                <td className="whitespace-nowrap px-2 py-3 text-slate-200/80">
                  {new Date(it.startDate).toLocaleDateString()} – {new Date(it.endDate).toLocaleDateString()}
                </td>
                <td className="whitespace-nowrap px-2 py-3 text-slate-200/80">
                  {(it.confidence * 100).toFixed(0)}%
                </td>
                <td className="whitespace-nowrap px-2 py-3 text-slate-200/80">
                  ${it.estBudgetUsd.toLocaleString()}
                </td>
                <td className="whitespace-nowrap px-2 py-3">
                  <Badge label={it.riskLevel.toUpperCase()} tone={riskTone(it.riskLevel)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
