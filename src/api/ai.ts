import { apiClient } from './client';
import type { ChatRequest, ChatResponse } from '../types/ai';

export async function sendChatMessage(payload: ChatRequest): Promise<ChatResponse> {
  const res = await apiClient.post<ChatResponse>('/api/ai/chat', payload);
  return res.data;
}
