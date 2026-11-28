import { request } from './api';
import { Appointment } from '../types';

export const appointmentService = {
  async getAppointments(statusFilter?: string, customerId?: number): Promise<Appointment[]> {
    const params = new URLSearchParams();
    if (statusFilter) params.append('status_filter', statusFilter);
    if (customerId) params.append('customer_id', customerId.toString());
    return request<Appointment[]>(`/appointments?${params.toString()}`);
  },

  async createAppointment(data: {
    customer_id: number;
    appointment_type: string;
    scheduled_at: string;
    notes?: string;
  }): Promise<Appointment> {
    return request<Appointment>('/appointments', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateAppointment(id: number, data: Partial<Appointment>): Promise<Appointment> {
    return request<Appointment>(`/appointments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async deleteAppointment(id: number): Promise<void> {
    return request<void>(`/appointments/${id}`, {
      method: 'DELETE',
    });
  },
};
