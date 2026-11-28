import { request } from './api';
import { DesignGalleryItem } from '../types';

export const galleryService = {
  async getDesigns(category?: string): Promise<DesignGalleryItem[]> {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    return request<DesignGalleryItem[]>(`/gallery?${params.toString()}`);
  },

  async createDesign(data: Partial<DesignGalleryItem>): Promise<DesignGalleryItem> {
    return request<DesignGalleryItem>('/gallery', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};
