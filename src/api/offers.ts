import { apiClient } from './client';
import type { Offer, OfferInput } from '../types';

type OffersResponse = {
  items: Offer[];
};

export const offersApi = {
  list() {
    return apiClient.request<OffersResponse>('/offers');
  },
  remove(id: string) {
    return apiClient.request<void>(`/offers/${id}`, {
      method: 'DELETE',
    });
  },
  create(payload: OfferInput) {
    return apiClient.request<Offer>('/offers', {
      method: 'POST',
      body: payload,
    });
  },
  update(id: string, payload: OfferInput) {
    return apiClient.request<Offer>(`/offers/${id}`, {
      method: 'PATCH',
      body: payload,
    });
  },
};
