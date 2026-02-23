import type { InputHTMLAttributes, ReactNode } from 'react';

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  right?: ReactNode;
}

export default function TextField({ label, error, right, className, ...props }: TextFieldProps) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-slate-200/80">{label}</span>
      <div className="mt-2 flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10 focus-within:ring-2 focus-within:ring-indigo-400/60">
        <input
          {...props}
          className={[
            'w-full bg-transparent text-sm text-slate-50 placeholder:text-slate-400',
            'outline-none',
            className ?? ''
          ].join(' ')}
        />
        {right ? <div className="shrink-0">{right}</div> : null}
      </div>
      {error ? <p className="mt-2 text-xs font-medium text-rose-200">{error}</p> : null}
    </label>
  );
}
