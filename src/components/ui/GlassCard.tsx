import type { PropsWithChildren } from 'react';

export interface GlassCardProps extends PropsWithChildren {
  className?: string;
}

export default function GlassCard({ className, children }: GlassCardProps) {
  return (
    <div
      className={[
        'rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-glass',
        'ring-1 ring-white/5',
        className ?? ''
      ].join(' ')}
    >
      {children}
    </div>
  );
}
