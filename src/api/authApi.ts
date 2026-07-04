import { baseApi } from './baseApi';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface User {
  id: number;
  email: string;
  role: string;
  isEmailVerified: boolean;
  approvalStatus: string | null;
  name?: string;
  city?: string;
}

export interface LoginSuccessData {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  meta: Record<string, any>;
  data: T;
  requestId: string;
}

export const authApiEndpoints = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<ApiResponse<LoginSuccessData>, LoginPayload>({
      query: (credentials) => ({
        url: '/auth/login/',
        method: 'POST',
        body: credentials,
      }),
    }),
  }),
});

export const { useLoginMutation } = authApiEndpoints;
