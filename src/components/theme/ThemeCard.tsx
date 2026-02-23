import type { ReactNode } from 'react';

export interface ThemeCardProps {
  children: ReactNode;
  title?: string;
  className?: string;
}

export default function ThemeCard({ children, title, className = '' }: ThemeCardProps) {
  return (
    <div
      className={`rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 p-6 shadow-soft text-white ${className}`}
    >
      {title && <h3 className="mb-4 text-xl font-semibold">{title}</h3>}
      {children}
    </div>
  );
}
