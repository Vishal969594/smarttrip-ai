export type AuthTab = 'login' | 'register';

export interface AuthTabsProps {
  value: AuthTab;
  onChange: (tab: AuthTab) => void;
}

export default function AuthTabs({ value, onChange }: AuthTabsProps) {
  const tabClass = (active: boolean) =>
    [
      'flex-1 rounded-xl px-3 py-2 text-sm font-semibold transition-colors',
      active ? 'bg-white/10 text-slate-50 ring-1 ring-white/10' : 'text-slate-200/70 hover:bg-white/5'
    ].join(' ');

  return (
    <div className="flex rounded-2xl bg-white/5 p-1 ring-1 ring-white/10">
      <button type="button" className={tabClass(value === 'login')} onClick={() => onChange('login')}>
        Login
      </button>
      <button type="button" className={tabClass(value === 'register')} onClick={() => onChange('register')}>
        Register
      </button>
    </div>
  );
}
