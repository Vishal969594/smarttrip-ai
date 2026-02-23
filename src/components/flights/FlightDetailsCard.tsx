import GlassCard from '../ui/GlassCard';
import type { FlightDetails } from '../../types/booking';

export interface FlightDetailsCardProps {
  flight: FlightDetails;
}

export default function FlightDetailsCard({ flight }: FlightDetailsCardProps) {
  return (
    <GlassCard className="p-5">
      <h3 className="text-base font-semibold text-slate-50">Flight Details</h3>
      <div className="mt-4 space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-slate-300/80">Route</span>
          <span className="font-medium text-slate-50">
            {flight.source} → {flight.destination}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-300/80">Date</span>
          <span className="font-medium text-slate-50">
            {new Date(flight.departureDate).toLocaleDateString()}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-300/80">Airline</span>
          <span className="font-medium text-slate-50">{flight.airline || 'Any'}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-300/80">Class</span>
          <span className="font-medium text-slate-50">{flight.cabinClass}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-300/80">Flight Number</span>
          <span className="font-medium text-slate-50">{flight.flightNumber}</span>
        </div>
      </div>
    </GlassCard>
  );
}
