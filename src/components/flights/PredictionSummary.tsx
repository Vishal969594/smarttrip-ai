import GlassCard from '../ui/GlassCard';

export interface PredictionSummaryProps {
  marketPriceUsd: number;
  predictedFuturePriceUsd: number;
  recommendedBookingDate: string;
  confidence: number;
}

function formatUsd(value: number) {
  return `$${Math.round(value).toLocaleString()}`;
}

export default function PredictionSummary({
  marketPriceUsd,
  predictedFuturePriceUsd,
  recommendedBookingDate,
  confidence
}: PredictionSummaryProps) {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
      <GlassCard className="p-5">
        <p className="text-xs font-medium text-slate-300/80">Current market price</p>
        <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">{formatUsd(marketPriceUsd)}</p>
      </GlassCard>

      <GlassCard className="p-5">
        <p className="text-xs font-medium text-slate-300/80">Predicted future price</p>
        <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
          {formatUsd(predictedFuturePriceUsd)}
        </p>
      </GlassCard>

      <GlassCard className="p-5">
        <p className="text-xs font-medium text-slate-300/80">Recommended booking date</p>
        <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
          {new Date(recommendedBookingDate).toLocaleDateString()}
        </p>
      </GlassCard>

      <GlassCard className="p-5">
        <p className="text-xs font-medium text-slate-300/80">Confidence</p>
        <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">
          {(confidence * 100).toFixed(0)}%
        </p>
      </GlassCard>
    </section>
  );
}
