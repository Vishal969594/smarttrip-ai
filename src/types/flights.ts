export type CabinClass = 'Economy' | 'Premium Economy' | 'Business' | 'First';

export interface FlightSearchRequest {
  source: string;
  destination: string;
  departureDate: string;
  airline: string;
  cabinClass: CabinClass;
}

export interface FlightSearchResponse {
  marketPriceUsd: number;
  currency: 'USD';
  route: {
    source: string;
    destination: string;
    airline: string;
    cabinClass: CabinClass;
    departureDate: string;
  };
}

export interface PriceForecastPoint {
  date: string;
  priceUsd: number;
}

export interface PredictPriceRequest {
  source: string;
  destination: string;
  departureDate: string;
  airline: string;
  cabinClass: CabinClass;
  marketPriceUsd: number;
}

export interface PredictPriceResponse {
  predictedFuturePriceUsd: number;
  recommendedBookingDate: string;
  confidence: number;
  forecast30d: PriceForecastPoint[];
}
