import { apiClient } from './client';

type LoginPayload = {
  email: string;
  password: string;
};

type LoginResponse = {
  token: string;
  adminName: string;
};

export const authApi = {
  login(payload: LoginPayload) {
    return apiClient.request<LoginResponse>('/auth/login', {
      method: 'POST',
      body: payload,
    });
  },
  logout() {
    return apiClient.request<void>('/auth/logout', {
      method: 'POST',
    });
  },
  requestPasswordReset(email: string) {
    return apiClient.request<void>('/auth/forgot-password', {
      method: 'POST',
      body: { email },
    });
  },
  verifyOtp(code: string) {
    return apiClient.request<void>('/auth/verify-otp', {
      method: 'POST',
      body: { code },
    });
  },
  resetPassword(payload: { newPassword: string; confirmPassword: string }) {
    return apiClient.request<void>('/auth/reset-password', {
      method: 'POST',
      body: payload,
    });
  },
};
