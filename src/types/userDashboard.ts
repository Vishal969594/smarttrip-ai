export interface UserProfile {
  id: string;
  name: string;
  email: string;
  plan: 'Free' | 'Pro' | 'Team';
}

export interface KpiCard {
  key: 'activeTrips' | 'avgFlightPrice' | 'predictedSavings' | 'riskScore';
  label: string;
  value: string;
  deltaLabel?: string;
}

export interface PriceTrendPoint {
  date: string;
  predictedUsd: number;
  actualUsd?: number;
}

export interface DemandPoint {
  market: string;
  demandIndex: number;
}

export interface UpcomingTripRow {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: 'Draft' | 'Booked' | 'Monitoring';
  estBudgetUsd: number;
}

export interface TravelTypeCluster {
  cluster: 'Budget Explorer' | 'City Hopper' | 'Luxury Planner' | 'Adventure Seeker';
  confidence: number;
}

export interface UserDashboardResponse {
  user: UserProfile;
  travelType: TravelTypeCluster;
  kpis: KpiCard[];
  priceTrend: PriceTrendPoint[];
  demandAnalysis: DemandPoint[];
  upcomingTrips: UpcomingTripRow[];
}
