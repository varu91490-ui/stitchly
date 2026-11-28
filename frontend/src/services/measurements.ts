import { request } from './api';
import { Measurement } from '../types';

export interface MeasurementInput {
  customer_id: number;
  garment_type: string;
  title?: string;
  measurements_data: string;
  unit?: string;
  notes?: string;
}

export const measurementService = {
  async getByCustomer(customerId: number): Promise<Measurement[]> {
    return request<Measurement[]>(`/measurements?customer_id=${customerId}`);
  },

  async getAll(): Promise<Measurement[]> {
    return request<Measurement[]>('/measurements');
  },

  async getById(id: number): Promise<Measurement> {
    return request<Measurement>(`/measurements/${id}`);
  },

  async create(data: MeasurementInput): Promise<Measurement> {
    return request<Measurement>('/measurements', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async update(id: number, data: Partial<MeasurementInput>): Promise<Measurement> {
    return request<Measurement>(`/measurements/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async delete(id: number): Promise<void> {
    return request<void>(`/measurements/${id}`, {
      method: 'DELETE',
    });
  },
};
