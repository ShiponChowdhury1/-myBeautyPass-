import { apiClient } from './client';
import type { Partner } from '../types';

type ApiPartner = {
  id: number;
  type: string;
  businessName: string;
  ownerName: string;
  city: string;
  performance: {
    clicks: number;
    used: number;
  };
  status: string;
};

type PartnersApiResponse = {
  success: boolean;
  message: string;
  meta: Record<string, unknown>;
  data: ApiPartner[];
};

export const partnersApi = {
  list() {
    return apiClient.request<PartnersApiResponse>('/auth/admin/partners/');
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
