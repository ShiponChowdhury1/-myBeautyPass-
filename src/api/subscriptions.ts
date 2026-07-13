import { apiClient } from './client';

export type ApiSubscriptionDetail = {
  id: number;
  user: string;
  plan: string;
  startDate: string;
  endDate: string;
  status: string;
  amount: number;
};

export type SubscriptionInsightsApiResponse = {
  success: boolean;
  message: string;
  meta: Record<string, unknown>;
  data: {
    monthlyRevenue: number;
    premiumConversion: number;
    subscriptions: ApiSubscriptionDetail[];
  };
};

export type ApiSubscriptionPlan = {
  id: number;
  name: string;
  display_name: string;
  price: string;
  currency: string;
  billing_cycle: string;
  discount_text: string;
  features: string[];
  is_popular: boolean;
  theme_color: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type SubscriptionPlansApiResponse = {
  success: boolean;
  message: string;
  meta: Record<string, unknown>;
  data: ApiSubscriptionPlan[];
};

export const subscriptionsApi = {
  getInsights() {
    return apiClient.request<SubscriptionInsightsApiResponse>('/auth/admin/subscription-insights/');
  },
  getPlans() {
    return apiClient.request<SubscriptionPlansApiResponse>('/admin/subscription-plans/');
  },
  updatePlan(id: string, payload: { price: string; discount_text: string; is_popular: boolean }) {
    return apiClient.request<{ success: boolean; data: ApiSubscriptionPlan }>(`/admin/subscription-plans/${id}/`, {
      method: 'PATCH',
      body: payload,
    });
  },
};
