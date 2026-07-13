import { apiClient } from './client';

export type ApiDetectedSalon = {
  id: number;
  salonName: string;
  address: string;
  city: string;
  rating: number;
  detected: string;
  detectedAt: string;
  status: string;
  statusLabel: string;
  source: string;
  actions: {
    canView: boolean;
    canFavorite: boolean;
    canContact: boolean;
    canInvite: boolean;
  };
};

export type AiSalonDetectionApiResponse = {
  success: boolean;
  message: string;
  meta: Record<string, unknown>;
  data: ApiDetectedSalon[];
};

export const aiSalonDetectionApi = {
  list() {
    return apiClient.request<AiSalonDetectionApiResponse>('/auth/admin/ai-salon-detection/');
  },
};
