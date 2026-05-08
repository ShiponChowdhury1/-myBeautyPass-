import { apiClient } from './client';
import type { SystemSettings } from '../types';

type SettingsResponse = SystemSettings;

type SettingsPayload = SystemSettings;

export const settingsApi = {
  get() {
    return apiClient.request<SettingsResponse>('/settings');
  },
  update(payload: SettingsPayload) {
    return apiClient.request<SettingsResponse>('/settings', {
      method: 'PUT',
      body: payload,
    });
  },
};
