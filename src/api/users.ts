import { apiClient } from './client';
import type { User } from '../types';

type UsersResponse = {
  items: User[];
};

export const usersApi = {
  list() {
    return apiClient.request<UsersResponse>('/users');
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
