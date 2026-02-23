import type { PropsWithChildren, ReactNode } from 'react';
import GlassCard from '../ui/GlassCard';

export interface AuthFormCardProps extends PropsWithChildren {
  header?: ReactNode;
}

export default function AuthFormCard({ header, children }: AuthFormCardProps) {
  return (
    <GlassCard className="p-5">
      {header ? <div className="mb-4">{header}</div> : null}
      {children}
    </GlassCard>
  );
}
