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
  adminEmail: string;
  adminRole: string;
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

const storedToken = localStorage.getItem('auth_token');
const storedName = localStorage.getItem('admin_name') || 'Admin User';
const storedEmail = localStorage.getItem('admin_email') || '';
const storedRole = localStorage.getItem('admin_role') || 'admin';

const initialState: AppState = {
  isAuthenticated: !!storedToken,
  adminName: storedName,
  adminEmail: storedEmail,
  adminRole: storedRole,
  authToken: storedToken,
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
      state.adminName = 'Admin User';
      state.adminEmail = '';
      state.adminRole = 'admin';
      localStorage.removeItem('auth_token');
      localStorage.removeItem('admin_name');
      localStorage.removeItem('admin_email');
      localStorage.removeItem('admin_role');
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

        const token = action.payload.data?.accessToken || null;
        state.isAuthenticated = true;
        state.authToken = token;
        state.adminName = user?.name || 'Admin User';
        state.adminEmail = user?.email || '';
        state.adminRole = user?.role || 'admin';

        if (token) {
          localStorage.setItem('auth_token', token);
        }
        localStorage.setItem('admin_name', state.adminName);
        localStorage.setItem('admin_email', state.adminEmail);
        localStorage.setItem('admin_role', state.adminRole);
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
