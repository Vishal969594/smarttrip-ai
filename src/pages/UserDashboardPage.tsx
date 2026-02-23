import Sidebar from '../components/layout/Sidebar';
import Shell from '../components/layout/Shell';
import TopNavbar from '../components/layout/TopNavbar';
import StateBanner from '../components/ui/StateBanner';
import KpiCard from '../components/dashboardUser/KpiCard';
import TravelTypeBadge from '../components/dashboardUser/TravelTypeBadge';
import PriceTrendChart from '../components/dashboardUser/PriceTrendChart';
import DemandBarChart from '../components/dashboardUser/DemandBarChart';
import UpcomingTripsTable from '../components/dashboardUser/UpcomingTripsTable';
import { useUserDashboard } from '../hooks/useUserDashboard';

export default function UserDashboardPage() {
  const state = useUserDashboard();

  if (state.status === 'loading' || state.status === 'idle') {
    return (
      <Shell
        sidebar={<Sidebar activeItem="dashboard" />}
        topbar={
          <TopNavbar
            title="User Dashboard"
            subtitle="Loading your personalized travel intelligence"
            userName=""
            userEmail=""
            plan="Free"
          />
        }
      >
        <StateBanner
          tone="loading"
          title="Loading dashboard…"
          description="Fetching your travel KPIs, forecasts, and upcoming trips."
        />
      </Shell>
    );
  }

  if (state.status === 'error') {
    return (
      <Shell
        sidebar={<Sidebar activeItem="dashboard" />}
        topbar={
          <TopNavbar
            title="User Dashboard"
            subtitle="Personalized analytics and travel planning"
            userName=""
            userEmail=""
            plan="Free"
          />
        }
      >
        <StateBanner
          tone="error"
          title="Dashboard failed to load"
          description={state.error}
          actionLabel="Retry"
          onAction={() => window.location.reload()}
        />
      </Shell>
    );
  }

  const { user, travelType, kpis, priceTrend, demandAnalysis, upcomingTrips } = state.data;

  return (
    <Shell
      sidebar={<Sidebar activeItem="dashboard" />}
      topbar={
        <TopNavbar
          title="User Dashboard"
          subtitle="Stripe-like clarity for trips, prices, and demand"
          userName={user.name}
          userEmail={user.email}
          plan={user.plan}
        />
      }
    >
      <section className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-300/80">Your travel type</p>
          <div className="mt-2">
            <TravelTypeBadge travelType={travelType} />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
        {kpis.slice(0, 4).map((k) => (
          <KpiCard key={k.key} label={k.label} value={k.value} deltaLabel={k.deltaLabel} />
        ))}
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2 md:gap-6">
        <PriceTrendChart data={priceTrend} />
        <DemandBarChart data={demandAnalysis} />
      </section>

      <section>
        <UpcomingTripsTable items={upcomingTrips} />
      </section>
    </Shell>
  );
}
