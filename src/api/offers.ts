import { apiClient } from './client';
import type { OfferInput } from '../types';

export type ApiOffer = {
  id: number;
  offerTitle: string;
  code: string;
  partner: string;
  discount: number;
  premium: string;
  validUntil: string;
  isActive: boolean;
};

type OffersApiResponse = {
  success: boolean;
  message: string;
  meta: Record<string, unknown>;
  data: ApiOffer[];
};

export const offersApi = {
  list() {
    return apiClient.request<OffersApiResponse>('/auth/admin/offers/');
  },
  remove(id: string) {
    return apiClient.request<void>(`/offers/${id}`, {
      method: 'DELETE',
    });
  },
  create(payload: OfferInput) {
    return apiClient.request<any>('/offers', {
      method: 'POST',
      body: payload,
    });
  },
  update(id: string, payload: OfferInput) {
    return apiClient.request<any>(`/offers/${id}`, {
      method: 'PATCH',
      body: payload,
    });
  },
};
