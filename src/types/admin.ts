export interface AdminMetrics {
  totalUsers: number;
  totalBookings: number;
  revenueUsd: number;
  fraudAlerts: number;
}

export interface UserGrowthPoint {
  date: string;
  users: number;
}

export interface BookingTrendPoint {
  date: string;
  bookings: number;
}

export interface RevenueHeatmapCell {
  day: string;
  revenueUsd: number;
}

export interface BookingRow {
  id: string;
  user: string;
  route: string;
  airline: string;
  cabinClass: string;
  totalUsd: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export interface SuspiciousTransactionRow {
  id: string;
  user: string;
  amountUsd: number;
  reason: string;
  riskScore: number;
  createdAt: string;
}

export interface AdminDashboardResponse {
  metrics: AdminMetrics;
  userGrowth: UserGrowthPoint[];
  bookingTrends: BookingTrendPoint[];
  revenueHeatmap: RevenueHeatmapCell[];
  latestBookings: BookingRow[];
  suspiciousTransactions: SuspiciousTransactionRow[];
}
