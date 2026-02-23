import GlassCard from './GlassCard';
import Button from './Button';

export interface StateBannerProps {
  tone: 'loading' | 'error';
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function StateBanner({
  tone,
  title,
  description,
  actionLabel,
  onAction
}: StateBannerProps) {
  return (
    <GlassCard className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p
            className={[
              'text-sm font-semibold',
              tone === 'error' ? 'text-rose-200' : 'text-slate-100'
            ].join(' ')}
          >
            {title}
          </p>
          {description ? <p className="mt-1 text-xs text-slate-300/80">{description}</p> : null}
        </div>
        {actionLabel && onAction ? (
          <Button onClick={onAction} variant={tone === 'error' ? 'primary' : 'secondary'}>
            {actionLabel}
          </Button>
        ) : null}
      </div>
    </GlassCard>
  );
}
