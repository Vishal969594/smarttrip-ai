import { useEffect, useState } from 'react';
import Shell from '../components/layout/Shell';
import Sidebar from '../components/layout/Sidebar';
import TopNavbar from '../components/layout/TopNavbar';
import AdminMetricsCard from '../components/admin/AdminMetricsCard';
import RevenueHeatmap from '../components/admin/RevenueHeatmap';
import StateBanner from '../components/ui/StateBanner';
import { getAdminDashboard } from '../api/admin';
import type { AdminDashboardResponse } from '../types/admin';

const USER_ROLE = 'admin'; // In a real app, read from auth context

export default function AdminDashboardPage() {
  const [data, setData] = useState<AdminDashboardResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await getAdminDashboard();
        setData(res);
      } catch (e: unknown) {
        const message = e instanceof Error ? e.message : 'Failed to load admin dashboard';
        setError(message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (USER_ROLE !== 'admin') {
    return (
      <Shell sidebar={<Sidebar />} topbar={<TopNavbar title="Access Denied" />}>
        <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
          <StateBanner
            tone="error"
            title="Access Denied"
            description="You do not have permission to view this page."
          />
        </div>
      </Shell>
    );
  }

  if (loading) {
    return (
      <Shell sidebar={<Sidebar />} topbar={<TopNavbar title="Admin Dashboard" />}>
        <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
          <p className="text-slate-300">Loading admin dashboard…</p>
        </div>
      </Shell>
    );
  }

  if (error || !data) {
    return (
      <Shell sidebar={<Sidebar />} topbar={<TopNavbar title="Admin Dashboard" />}>
        <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
          <StateBanner
            tone="error"
            title="Failed to load"
            description={error || 'Unknown error'}
          />
        </div>
      </Shell>
    );
  }

  return (
    <Shell
      sidebar={<Sidebar activeItem="settings" />}
      topbar={
        <TopNavbar
          title="Admin Dashboard"
          subtitle="Platform metrics and fraud monitoring"
          userName="Admin"
          userEmail="admin@smarttrip.ai"
          plan="Enterprise"
        />
      }
    >
      <div className="space-y-6">
        {error ? (
          <StateBanner tone="error" title="Error" description={error} />
        ) : null}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AdminMetricsCard
            title="Total Users"
            value={data.metrics.totalUsers.toLocaleString()}
            delta={12}
            trend="up"
          />
          <AdminMetricsCard
            title="Total Bookings"
            value={data.metrics.totalBookings.toLocaleString()}
            delta={-3}
            trend="down"
          />
          <AdminMetricsCard
            title="Revenue"
            value={`$${data.metrics.revenueUsd.toLocaleString()}`}
            delta={8}
            trend="up"
          />
          <AdminMetricsCard
            title="Fraud Alerts"
            value={data.metrics.fraudAlerts}
            delta={2}
            trend="up"
          />
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <GlassCard className="p-5">
            <h3 className="text-base font-semibold text-slate-50">Latest Bookings</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="px-3 py-2 text-left font-medium text-slate-300">ID</th>
                    <th className="px-3 py-2 text-left font-medium text-slate-300">User</th>
                    <th className="px-3 py-2 text-left font-medium text-slate-300">Route</th>
                    <th className="px-3 py-2 text-left font-medium text-slate-300">Total</th>
                    <th className="px-3 py-2 text-left font-medium text-slate-300">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.latestBookings.map((row) => (
                    <tr key={row.id} className="border-b border-slate-800">
                      <td className="px-3 py-2 font-mono text-slate-400">{row.id}</td>
                      <td className="px-3 py-2 text-slate-200">{row.user}</td>
                      <td className="px-3 py-2 text-slate-200">{row.route}</td>
                      <td className="px-3 py-2 text-slate-200">${row.totalUsd}</td>
                      <td className="px-3 py-2">
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-medium ${
                            row.status === 'confirmed'
                              ? 'bg-green-500/20 text-green-300'
                              : row.status === 'pending'
                                ? 'bg-yellow-500/20 text-yellow-300'
                                : 'bg-red-500/20 text-red-300'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <h3 className="text-base font-semibold text-slate-50">Suspicious Transactions</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="px-3 py-2 text-left font-medium text-slate-300">ID</th>
                    <th className="px-3 py-2 text-left font-medium text-slate-300">User</th>
                    <th className="px-3 py-2 text-left font-medium text-slate-300">Amount</th>
                    <th className="px-3 py-2 text-left font-medium text-slate-300">Risk</th>
                    <th className="px-3 py-2 text-left font-medium text-slate-300">Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {data.suspiciousTransactions.map((row) => (
                    <tr key={row.id} className="border-b border-slate-800 bg-red-500/5">
                      <td className="px-3 py-2 font-mono text-slate-400">{row.id}</td>
                      <td className="px-3 py-2 text-slate-200">{row.user}</td>
                      <td className="px-3 py-2 text-slate-200">${row.amountUsd}</td>
                      <td className="px-3 py-2">
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-medium ${
                            row.riskScore >= 80
                              ? 'bg-red-500/20 text-red-300'
                              : row.riskScore >= 50
                                ? 'bg-orange-500/20 text-orange-300'
                                : 'bg-yellow-500/20 text-yellow-300'
                          }`}
                        >
                          {row.riskScore}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-slate-200">{row.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </section>

        <RevenueHeatmap data={data.revenueHeatmap} />
      </div>
    </Shell>
  );
}
