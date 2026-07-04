import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthMode } from '../../types';
import { authApiEndpoints } from '../../api/authApi';

type LoginPayload = {
  email: string;
  password: string;
};

type AppState = {
  isAuthenticated: boolean;
  adminName: string;
  authToken: string | null;
  isAuthLoading: boolean;
  authError: string | null;
  authMode: AuthMode;
  forgotEmail: string;
  otp: string[];
  isResending: boolean;
  isSidebarOpen: boolean;
  isSidebarCollapsed: boolean;
  isNotificationDropdownOpen: boolean;
};

const initialState: AppState = {
  isAuthenticated: false,
  adminName: 'Admin User',
  authToken: null,
  isAuthLoading: false,
  authError: null,
  authMode: 'login',
  forgotEmail: '',
  otp: ['', '', '', '', '', ''],
  isResending: false,
  isSidebarOpen: true,
  isSidebarCollapsed: false,
  isNotificationDropdownOpen: false,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    login(state) {
      state.isAuthenticated = true;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.authMode = 'login';
      state.authToken = null;
    },
    setAdminName(state, action: PayloadAction<string>) {
      state.adminName = action.payload;
    },
    setAuthMode(state, action: PayloadAction<AuthMode>) {
      state.authMode = action.payload;
    },
    setForgotEmail(state, action: PayloadAction<string>) {
      state.forgotEmail = action.payload;
    },
    setOtp(state, action: PayloadAction<string[]>) {
      state.otp = action.payload;
    },
    setIsResending(state, action: PayloadAction<boolean>) {
      state.isResending = action.payload;
    },
    setIsSidebarOpen(state, action: PayloadAction<boolean>) {
      state.isSidebarOpen = action.payload;
    },
    setIsSidebarCollapsed(state, action: PayloadAction<boolean>) {
      state.isSidebarCollapsed = action.payload;
    },
    setIsNotificationDropdownOpen(state, action: PayloadAction<boolean>) {
      state.isNotificationDropdownOpen = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(authApiEndpoints.endpoints.login.matchPending, (state) => {
        state.isAuthLoading = true;
        state.authError = null;
      })
      .addMatcher(authApiEndpoints.endpoints.login.matchFulfilled, (state, action) => {
        state.isAuthLoading = false;
        const user = action.payload.data?.user;
        
        if (user && user.role !== 'admin') {
          state.isAuthenticated = false;
          state.authToken = null;
          state.authError = 'Access denied. Only administrators are allowed to login.';
          return;
        }

        state.isAuthenticated = true;
        state.authToken = action.payload.data?.accessToken || null;
        state.adminName = user?.name || user?.email || 'Admin User';
      })
      .addMatcher(authApiEndpoints.endpoints.login.matchRejected, (state, action) => {
        state.isAuthLoading = false;
        const errorData = action.payload as any;
        state.authError = errorData?.data?.message || 'Login failed';
      });
  },
});

export const {
  login,
  logout,
  setAdminName,
  setAuthMode,
  setForgotEmail,
  setOtp,
  setIsResending,
  setIsSidebarOpen,
  setIsSidebarCollapsed,
  setIsNotificationDropdownOpen,
} = appSlice.actions;
export default appSlice.reducer;
