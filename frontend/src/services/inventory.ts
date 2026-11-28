import { request } from './api';
import { InventoryItem } from '../types';

export const inventoryService = {
  async getInventory(category?: string): Promise<InventoryItem[]> {
    const params = new URLSearchParams();
    if (category && category !== 'ALL') params.append('category', category);
    return request<InventoryItem[]>(`/inventory?${params.toString()}`);
  },

  async createItem(data: Partial<InventoryItem>): Promise<InventoryItem> {
    return request<InventoryItem>('/inventory', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateItem(id: number, data: Partial<InventoryItem>): Promise<InventoryItem> {
    return request<InventoryItem>(`/inventory/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async adjustQuantity(id: number, delta: number): Promise<InventoryItem> {
    return request<InventoryItem>(`/inventory/${id}/adjust?delta=${delta}`, {
      method: 'POST',
    });
  },

  async deleteItem(id: number): Promise<void> {
    return request<void>(`/inventory/${id}`, {
      method: 'DELETE',
    });
  },
};
