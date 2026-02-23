import type { PropsWithChildren, ReactNode } from 'react';

export interface AuthLayoutProps extends PropsWithChildren {
  title: string;
  subtitle: string;
  headerRight?: ReactNode;
}

export default function AuthLayout({ title, subtitle, headerRight, children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-180px] right-[-120px] h-[520px] w-[520px] rounded-full bg-fuchsia-500/15 blur-3xl" />
      </div>

      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-4 py-10 md:px-6">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <div className="hidden lg:block">
            <p className="text-sm font-semibold tracking-tight text-indigo-200">SmartTrip AI</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50">
              Travel Intelligence that feels effortless.
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300/80">
              Predict demand, optimize budgets, and surface actionable insights with AI-ranked destinations and real-time
              signals.
            </p>
            <div className="mt-6 grid max-w-md grid-cols-1 gap-3">
              <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <p className="text-xs font-semibold text-slate-100">Faster decisions</p>
                <p className="mt-1 text-xs text-slate-300/80">Deal scoring and risk signals baked into every itinerary.</p>
              </div>
              <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <p className="text-xs font-semibold text-slate-100">Cleaner workflows</p>
                <p className="mt-1 text-xs text-slate-300/80">One dashboard for trips, budgets, and destination intel.</p>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-slate-50">{title}</h2>
                <p className="mt-1 text-sm text-slate-300/80">{subtitle}</p>
              </div>
              {headerRight ? <div className="shrink-0">{headerRight}</div> : null}
            </div>
            <div className="mt-5">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
