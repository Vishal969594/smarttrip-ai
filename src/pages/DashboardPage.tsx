import Sidebar from '../components/layout/Sidebar';
import Shell from '../components/layout/Shell';
import Topbar from '../components/layout/Topbar';
import StatCard from '../components/dashboard/StatCard';
import TripsOverTimeChart from '../components/dashboard/TripsOverTimeChart';
import SpendBreakdownChart from '../components/dashboard/SpendBreakdownChart';
import TopInsightsTable from '../components/dashboard/TopInsightsTable';
import StateBanner from '../components/ui/StateBanner';
import { useDashboard } from '../hooks/useDashboard';

function formatScore(value: number) {
  return value.toFixed(1);
}

export default function DashboardPage() {
  const state = useDashboard();

  return (
    <Shell
      sidebar={<Sidebar activeItem="dashboard" />}
      topbar={<Topbar title="Dashboard" subtitle="Real-time travel signals, budgets, and AI-ranked insights" />}
    >
      {state.status === 'loading' || state.status === 'idle' ? (
        <StateBanner
          tone="loading"
          title="Loading your travel intelligence..."
          description="Fetching trip signals from SmartTrip AI."
        />
      ) : null}

      {state.status === 'error' ? (
        <StateBanner
          tone="error"
          title="Dashboard failed to load"
          description={state.error}
          actionLabel="Retry"
          onAction={() => window.location.reload()}
        />
      ) : null}

      {state.status === 'success' ? (
        <>
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
            <StatCard label="Active Trips" value={String(state.data.summary.activeTrips)} delta="+2 this week" />
            <StatCard label="Upcoming Trips" value={String(state.data.summary.upcomingTrips)} delta="Next 30 days" />
            <StatCard label="Saved Destinations" value={String(state.data.summary.savedDestinations)} />
            <StatCard label="Avg Deal Score" value={formatScore(state.data.summary.avgDealScore)} delta="Top quartile" />
          </section>

          <section className="grid grid-cols-1 gap-4 lg:grid-cols-2 md:gap-6">
            <TripsOverTimeChart data={state.data.tripsOverTime} />
            <SpendBreakdownChart data={state.data.spendBreakdown} />
          </section>

          <section>
            <TopInsightsTable items={state.data.topInsights} />
          </section>
        </>
      ) : null}
    </Shell>
  );
}
