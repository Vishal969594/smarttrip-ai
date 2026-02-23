import type { ReactNode, ButtonHTMLAttributes } from 'react';

export interface ThemeButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export default function ThemeButton({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}: ThemeButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-xl font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950';
  const variants = {
    primary: 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-soft hover:shadow-medium hover:from-primary-700 hover:to-primary-800 focus:ring-primary-500',
    secondary: 'bg-gradient-to-r from-secondary-600 to-secondary-700 text-white shadow-soft hover:shadow-medium hover:from-secondary-700 hover:to-secondary-800 focus:ring-secondary-500',
    outline: 'border-2 border-primary-500 text-primary-400 bg-white/5 hover:bg-primary-50 focus:ring-primary-500'
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
