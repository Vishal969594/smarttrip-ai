import type { ButtonHTMLAttributes } from 'react';

export type ButtonVariant = 'primary' | 'secondary';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantClass: Record<ButtonVariant, string> = {
  primary:
    'bg-indigo-500/90 hover:bg-indigo-500 text-white shadow-soft ring-1 ring-indigo-300/20',
  secondary:
    'bg-white/5 hover:bg-white/10 text-slate-100 ring-1 ring-white/10'
};

export default function Button({ className, variant = 'secondary', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={[
        'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold',
        'transition-colors disabled:cursor-not-allowed disabled:opacity-60',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60 focus-visible:ring-offset-0',
        variantClass[variant],
        className ?? ''
      ].join(' ')}
    />
  );
}
