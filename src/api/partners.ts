import { apiClient } from './client';
import type { Partner } from '../types';

type PartnersResponse = {
  items: Partner[];
};

export const partnersApi = {
  list() {
    return apiClient.request<PartnersResponse>('/partners');
  },
  remove(id: string) {
    return apiClient.request<void>(`/partners/${id}`, {
      method: 'DELETE',
    });
  },
  updateStatus(id: string, status: Partner['status']) {
    return apiClient.request<Partner>(`/partners/${id}`, {
      method: 'PATCH',
      body: { status },
    });
  },
};
