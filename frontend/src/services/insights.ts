import { request } from './api';
import { SmartInsights } from '../types';

export const insightsService = {
  async getInsights(): Promise<SmartInsights> {
    return request<SmartInsights>('/insights');
  },
};
