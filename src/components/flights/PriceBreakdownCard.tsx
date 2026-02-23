import GlassCard from '../ui/GlassCard';

export interface PriceBreakdownCardProps {
  predictedPriceUsd: number;
  bookingFeeUsd: number;
  totalUsd: number;
}

export default function PriceBreakdownCard({
  predictedPriceUsd,
  bookingFeeUsd,
  totalUsd
}: PriceBreakdownCardProps) {
  return (
    <GlassCard className="p-5">
      <h3 className="text-base font-semibold text-slate-50">Price Breakdown</h3>
      <div className="mt-4 space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-slate-300/80">Predicted price</span>
          <span className="font-medium text-slate-50">${predictedPriceUsd.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-300/80">Booking fee</span>
          <span className="font-medium text-slate-50">${bookingFeeUsd.toLocaleString()}</span>
        </div>
        <div className="mt-4 border-t border-white/10 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-base font-semibold text-slate-50">Total</span>
            <span className="text-base font-semibold text-indigo-300">${totalUsd.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
