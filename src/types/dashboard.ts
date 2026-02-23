export interface TripInsight {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  confidence: number;
  estBudgetUsd: number;
  riskLevel: 'low' | 'medium' | 'high';
}

export interface TripsOverTimePoint {
  date: string;
  trips: number;
}

export interface SpendBreakdownSlice {
  category: 'Flights' | 'Stay' | 'Food' | 'Local Travel' | 'Activities' | 'Other';
  valueUsd: number;
}

export interface DashboardSummary {
  activeTrips: number;
  upcomingTrips: number;
  savedDestinations: number;
  avgDealScore: number;
}

export interface DashboardResponse {
  summary: DashboardSummary;
  tripsOverTime: TripsOverTimePoint[];
  spendBreakdown: SpendBreakdownSlice[];
  topInsights: TripInsight[];
}
