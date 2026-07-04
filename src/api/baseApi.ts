import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseUrl = import.meta.env.VITE_API_BASE_URL || '';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers, { getState }) => {
      // Avoid circular dependency with store.ts by using typed assertion
      const state = getState() as { app: { authToken: string | null } };
      const token = state.app?.authToken;
      
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['User', 'Partner', 'Offer', 'Notification', 'Settings'],
  endpoints: () => ({}),
});
