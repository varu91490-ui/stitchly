import { request } from './api';
import { SmartInsights } from '../types';

export const insightsService = {
  async getInsights(period?: string): Promise<SmartInsights> {
    const params = new URLSearchParams();
    if (period && period !== 'all') params.append('period', period);
    return request<SmartInsights>(`/insights?${params.toString()}`);
  },
};
