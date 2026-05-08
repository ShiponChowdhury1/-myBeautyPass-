import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthMode } from '../../types';
import { authApi } from '../../api';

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

export const loginWithApi = createAsyncThunk(
  'app/loginWithApi',
  async (payload: LoginPayload, { rejectWithValue }) => {
    try {
      return await authApi.login(payload);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Login failed';
      return rejectWithValue(message);
    }
  }
);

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
      .addCase(loginWithApi.pending, (state) => {
        state.isAuthLoading = true;
        state.authError = null;
      })
      .addCase(loginWithApi.fulfilled, (state, action) => {
        state.isAuthLoading = false;
        state.isAuthenticated = true;
        state.authToken = action.payload.token;
        if (action.payload.adminName) {
          state.adminName = action.payload.adminName;
        }
      })
      .addCase(loginWithApi.rejected, (state, action) => {
        state.isAuthLoading = false;
        state.authError = (action.payload as string) || 'Login failed';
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
