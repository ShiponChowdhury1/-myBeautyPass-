import { apiClient } from './client';
import type { User } from '../types';

type UsersResponse = {
  items: User[];
};

export const usersApi = {
  list(params?: { search?: string; city?: string; status?: string }) {
    const queryParts: string[] = [];
    if (params) {
      if (params.search) queryParts.push(`search=${encodeURIComponent(params.search)}`);
      if (params.city && params.city !== 'All') queryParts.push(`city=${encodeURIComponent(params.city)}`);
      if (params.status && params.status !== 'All') queryParts.push(`status=${encodeURIComponent(params.status)}`);
    }
    const queryString = queryParts.length > 0 ? `?${queryParts.join('&')}` : '';
    return apiClient.request<any>(`/auth/admin/users/${queryString}`);
  },
  remove(id: string) {
    return apiClient.request<void>(`/users/${id}`, {
      method: 'DELETE',
    });
  },
  updateSubscription(id: string, status: User['subscriptionStatus']) {
    return apiClient.request<User>(`/users/${id}`, {
      method: 'PATCH',
      body: { subscriptionStatus: status },
    });
  },
};
