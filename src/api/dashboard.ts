import { apiClient } from './client';

export type DashboardOverviewData = {
  cards: {
    totalUsers: number;
    totalPartners: number;
    activeOffers: number;
    premiumUsers: number;
  };
  cardTrends: {
    totalUsers: { value: number; label: string; isPositive: boolean };
    totalPartners: { value: number; label: string; isPositive: boolean };
    activeOffers: { value: number; label: string; isPositive: boolean };
    premiumUsers: { value: number; label: string; isPositive: boolean };
  };
  userGrowth: { date: string; count: number }[];
  activeUsers: { date: string; count: number }[];
  recentActivity: {
    type: string;
    message: string;
    user_id: number;
    city: string;
    created_at: string;
  }[];
  topPartners: {
    id: number;
    name: string;
    redemptions: number;
    status: string;
  }[];
};

export const dashboardApi = {
  getOverview() {
    return apiClient.request<any>('/auth/admin/dashboard-overview/');
  },
};
