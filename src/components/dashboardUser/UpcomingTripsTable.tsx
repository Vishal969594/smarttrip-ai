import type { UpcomingTripRow } from '../../types/userDashboard';
import GlassCard from '../ui/GlassCard';
import SectionHeader from '../ui/SectionHeader';
import Badge from '../ui/Badge';

export interface UpcomingTripsTableProps {
  items: UpcomingTripRow[];
}

function statusTone(status: UpcomingTripRow['status']) {
  if (status === 'Booked') return 'emerald';
  if (status === 'Monitoring') return 'amber';
  return 'slate';
}

export default function UpcomingTripsTable({ items }: UpcomingTripsTableProps) {
  return (
    <GlassCard className="p-5">
      <SectionHeader title="Upcoming Trips" subtitle="Next trips and active monitoring windows" />

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="text-xs text-slate-300/70">
              <th className="whitespace-nowrap px-2 py-2 font-semibold">Destination</th>
              <th className="whitespace-nowrap px-2 py-2 font-semibold">Dates</th>
              <th className="whitespace-nowrap px-2 py-2 font-semibold">Status</th>
              <th className="whitespace-nowrap px-2 py-2 font-semibold">Est. Budget</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className="border-t border-white/10 text-slate-100">
                <td className="whitespace-nowrap px-2 py-3 font-medium">{it.destination}</td>
                <td className="whitespace-nowrap px-2 py-3 text-slate-200/80">
                  {new Date(it.startDate).toLocaleDateString()} – {new Date(it.endDate).toLocaleDateString()}
                </td>
                <td className="whitespace-nowrap px-2 py-3">
                  <Badge label={it.status.toUpperCase()} tone={statusTone(it.status)} />
                </td>
                <td className="whitespace-nowrap px-2 py-3 text-slate-200/80">
                  ${it.estBudgetUsd.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
