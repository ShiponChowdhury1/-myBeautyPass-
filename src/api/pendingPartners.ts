import { apiClient } from './client';

type ApiPendingPartner = {
  userId: number;
  email: string;
  role: string;
  approvalStatus: string;
  createdAt: string;
  profile: {
    brandName?: string;
    serviceProviderName?: string;
    contactPersonName: string;
    phoneNumber: string;
    cityLocation: string;
    siretNumber: string;
  };
};

type PendingPartnersApiResponse = {
  success: boolean;
  message: string;
  meta: Record<string, unknown>;
  data: ApiPendingPartner[];
};

export const pendingPartnersApi = {
  list() {
    return apiClient.request<PendingPartnersApiResponse>('/auth/admin/pending-partners/');
  },
  approveReject(userId: number, action: 'approve' | 'reject') {
    return apiClient.request<{ success: boolean; message: string }>('/auth/approve-reject-partner/', {
      method: 'POST',
      body: {
        user_id: userId,
        action,
      },
    });
  },
};
