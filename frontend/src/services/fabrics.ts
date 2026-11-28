import { request } from './api';
import { FabricItem } from '../types';

export const fabricService = {
  async getFabrics(category?: string): Promise<FabricItem[]> {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    return request<FabricItem[]>(`/fabrics?${params.toString()}`);
  },

  async createFabric(data: Partial<FabricItem>): Promise<FabricItem> {
    return request<FabricItem>('/fabrics', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateFabric(id: number, data: Partial<FabricItem>): Promise<FabricItem> {
    return request<FabricItem>(`/fabrics/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async deleteFabric(id: number): Promise<void> {
    return request<void>(`/fabrics/${id}`, {
      method: 'DELETE',
    });
  },
};
