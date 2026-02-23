import type { PropsWithChildren, ReactNode } from 'react';

export interface ShellProps extends PropsWithChildren {
  sidebar: ReactNode;
  topbar: ReactNode;
}

export default function Shell({ sidebar, topbar, children }: ShellProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-180px] right-[-120px] h-[520px] w-[520px] rounded-full bg-fuchsia-500/15 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-4 md:grid-cols-[280px_1fr] md:gap-6 md:px-6 md:py-6">
        <aside className="md:sticky md:top-6 md:h-[calc(100vh-3rem)]">{sidebar}</aside>
        <main className="flex min-w-0 flex-col gap-4 md:gap-6">
          {topbar}
          {children}
        </main>
      </div>
    </div>
  );
}
