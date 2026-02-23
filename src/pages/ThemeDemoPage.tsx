import Shell from '../components/layout/Shell';
import Sidebar from '../components/layout/Sidebar';
import TopNavbar from '../components/layout/TopNavbar';
import ThemeCard from '../components/theme/ThemeCard';
import ThemeButton from '../components/theme/ThemeButton';
import ThemeInput from '../components/theme/ThemeInput';

export default function ThemeDemoPage() {
  return (
    <Shell
      sidebar={<Sidebar activeItem="settings" />}
      topbar={
        <TopNavbar
          title="Theme Demo"
          subtitle="SmartTrip AI component showcase"
          userName="Demo User"
          userEmail="demo@smarttrip.ai"
          plan="Pro"
        />
      }
    >
      <div className="space-y-8 p-6">
        <ThemeCard title="Primary Card">
          <p className="text-slate-200">
            This card uses the primary indigo/blue gradient with soft shadows and rounded-2xl borders.
          </p>
          <ThemeButton className="mt-4">Primary Action</ThemeButton>
        </ThemeCard>

        <ThemeCard title="Secondary Accent">
          <p className="text-slate-200">
            This card showcases the emerald accent color for secondary actions and highlights.
          </p>
          <ThemeButton variant="secondary" className="mt-4">Secondary Action</ThemeButton>
        </ThemeCard>

        <ThemeCard title="Form Elements">
          <div className="space-y-4">
            <ThemeInput label="Email" placeholder="you@example.com" />
            <ThemeInput label="Password" type="password" error="Password is required" />
            <ThemeButton variant="outline" className="w-full">Submit</ThemeButton>
          </div>
        </ThemeCard>

        <ThemeCard title="Dashboard Aesthetic">
          <p className="text-slate-200">
            Clean, minimal dashboard style with glassmorphism effects and consistent spacing.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ThemeCard title="Metric 1">
              <p className="text-2xl font-bold">1,234</p>
              <p className="text-xs text-slate-400">+12%</p>
            </ThemeCard>
            <ThemeCard title="Metric 2">
              <p className="text-2xl font-bold">567</p>
              <p className="text-xs text-slate-400">+5%</p>
            </ThemeCard>
          </div>
        </ThemeCard>
      </div>
    </Shell>
  );
}
