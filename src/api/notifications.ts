import { apiClient } from './client';
import type { Notification } from '../types';

type NotificationsResponse = {
  items: Notification[];
};

export const notificationsApi = {
  list() {
    return apiClient.request<NotificationsResponse>('/notifications');
  },
};
