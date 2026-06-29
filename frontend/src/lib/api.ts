import { Profile, ProfileFormData, Interest, User } from '@/types';

const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Request failed');
  return json;
}

export const authApi = {
  register: (email: string, password: string) =>
    request<{ success: boolean; token: string; user: User }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  login: (email: string, password: string) =>
    request<{ success: boolean; token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => request<{ success: boolean; user: User }>('/auth/me'),
};

export const profileApi = {
  browse: (params?: Record<string, string>) => {
    const qs = params ? '?' + new URLSearchParams(params).toString() : '';
    return request<{ success: boolean; count: number; data: Profile[] }>(`/profiles/browse${qs}`);
  },
  getMe: () => request<{ success: boolean; data: Profile }>('/profiles/me'),
  getById: (id: string) => request<{ success: boolean; data: Profile }>(`/profiles/${id}`),
  create: (data: ProfileFormData) =>
    request<{ success: boolean; data: Profile }>('/profiles', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (data: Partial<ProfileFormData>) =>
    request<{ success: boolean; data: Profile }>('/profiles', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

export const interestApi = {
  send: (receiverId: string) =>
    request<{ success: boolean; data: Interest }>('/interests', {
      method: 'POST',
      body: JSON.stringify({ receiverId }),
    }),
  getMine: () =>
    request<{ success: boolean; data: { sent: Interest[]; received: Interest[] } }>('/interests'),
  respond: (id: string, status: 'accepted' | 'rejected') =>
    request<{ success: boolean; data: Interest }>(`/interests/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),
};
