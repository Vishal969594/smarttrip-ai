import { apiClient } from './client';
import type { BookingRequest, BookingResponse } from '../types/booking';

export async function createBooking(payload: BookingRequest): Promise<BookingResponse> {
  const res = await apiClient.post<BookingResponse>('/api/bookings', payload);
  return res.data;
}
