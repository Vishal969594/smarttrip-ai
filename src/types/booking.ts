import type { CabinClass } from './flights';

export interface FlightDetails {
  source: string;
  destination: string;
  departureDate: string;
  airline: string;
  cabinClass: CabinClass;
  flightNumber: string;
}

export interface BookingRequest {
  flight: FlightDetails;
  predictedPriceUsd: number;
  bookingFeeUsd: number;
  totalUsd: number;
}

export interface BookingResponse {
  bookingId: string;
  status: 'confirmed' | 'failed';
  flight: FlightDetails;
  totalUsd: number;
  currency: 'USD';
  createdAt: string;
}
