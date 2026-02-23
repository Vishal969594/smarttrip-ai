import type { ReactNode, SelectHTMLAttributes } from 'react';

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

export interface SelectFieldProps<T extends string> extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  right?: ReactNode;
  options: Array<SelectOption<T>>;
}

export default function SelectField<T extends string>({
  label,
  error,
  right,
  options,
  className,
  ...props
}: SelectFieldProps<T>) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-slate-200/80">{label}</span>
      <div className="mt-2 flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10 focus-within:ring-2 focus-within:ring-indigo-400/60">
        <select
          {...props}
          className={[
            'w-full bg-transparent text-sm text-slate-50',
            'outline-none',
            className ?? ''
          ].join(' ')}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-slate-950">
              {opt.label}
            </option>
          ))}
        </select>
        {right ? <div className="shrink-0">{right}</div> : null}
      </div>
      {error ? <p className="mt-2 text-xs font-medium text-rose-200">{error}</p> : null}
    </label>
  );
}
