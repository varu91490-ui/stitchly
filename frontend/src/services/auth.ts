import { request, setAuthToken, removeAuthToken } from './api';
import { User, TokenResponse } from '../types';

export const authService = {
  async register(
    name: string,
    username: string,
    password: string,
    shop_name?: string,
    phone?: string,
    preferred_language: string = 'kn'
  ): Promise<TokenResponse> {
    const data = await request<TokenResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name,
        username,
        password,
        shop_name: shop_name || name,
        phone,
        preferred_language,
      }),
    });
    setAuthToken(data.access_token);
    localStorage.setItem('stitchly_user', JSON.stringify(data));
    return data;
  },

  async login(username: string, password: string): Promise<TokenResponse> {
    const formData = new URLSearchParams();
    formData.append('username', username);
    formData.append('password', password);

    const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    if (!response.ok) {
      let msg = 'ಬಳಕೆದಾರರ ಹೆಸರು ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ';
      try {
        const err = await response.json();
        msg = err.detail || msg;
      } catch {}
      throw new Error(msg);
    }

    const data: TokenResponse = await response.json();
    setAuthToken(data.access_token);
    localStorage.setItem('stitchly_user', JSON.stringify(data));
    return data;
  },

  async demoLogin(): Promise<TokenResponse> {
    const data = await request<TokenResponse>('/auth/demo-login', {
      method: 'POST',
    });
    setAuthToken(data.access_token);
    localStorage.setItem('stitchly_user', JSON.stringify(data));
    return data;
  },

  async getMe(): Promise<User> {
    return request<User>('/auth/me');
  },

  getCurrentUser(): TokenResponse | null {
    const stored = localStorage.getItem('stitchly_user');
    if (!stored) return null;
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  },

  logout(): void {
    removeAuthToken();
    localStorage.removeItem('stitchly_user');
    window.location.href = '/login';
  }
};
