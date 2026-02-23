import { apiClient } from './client';
import type {
  FlightSearchRequest,
  FlightSearchResponse,
  PredictPriceRequest,
  PredictPriceResponse
} from '../types/flights';

export async function searchFlights(payload: FlightSearchRequest): Promise<FlightSearchResponse> {
  const res = await apiClient.post<FlightSearchResponse>('/api/flights/search', payload);
  return res.data;
}

export async function predictPrice(payload: PredictPriceRequest): Promise<PredictPriceResponse> {
  const res = await apiClient.post<PredictPriceResponse>('/api/predict-price', payload);
  return res.data;
}
