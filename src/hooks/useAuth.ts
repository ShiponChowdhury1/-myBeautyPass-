import { ClipboardEvent, KeyboardEvent } from 'react';
import type { AuthMode } from '../types/index';
import { useAppDispatch, useAppSelector } from '../store';
import { baseApi } from '../api/baseApi';
import {
  login as loginAction,
  logout as logoutAction,
  setAuthMode,
  setForgotEmail,
  setOtp,
  setIsResending,
  useLoginMutation,
} from '../store';

export function useAuth() {
  const dispatch = useAppDispatch();
  const [loginMutation] = useLoginMutation();
  const {
    isAuthenticated,
    authMode,
    forgotEmail,
    otp,
    isResending,
    isAuthLoading,
    authError,
    adminName,
    adminEmail,
    adminRole,
  } = useAppSelector((state) => state.app);

  const login = async (data?: { email: string; password: string }) => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL;

    if (data && baseUrl) {
      try {
        await loginMutation(data).unwrap();
      } catch (err) {
        // App slice matchRejected handles saving the error to store
      }
      return;
    }

    dispatch(loginAction());
  };

  const logout = () => {
    dispatch(logoutAction());
    dispatch(baseApi.util.resetApiState());
  };

  const submitForgotPassword = (email: string) => {
    dispatch(setForgotEmail(email));
    dispatch(setAuthMode('verify-otp'));
  };

  const verifyOtp = () => {
    dispatch(setAuthMode('reset-password'));
  };

  const resetPassword = (newPassword: string, confirmPassword: string) => {
    if (newPassword !== confirmPassword) {
      return { ok: false, message: 'Passwords do not match!' };
    }

    dispatch(setAuthMode('login'));
    return { ok: true, message: 'Password reset successfully!' };
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const next = [...otp];
    next[index] = value;
    dispatch(setOtp(next));

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleOtpPaste = (e: ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').slice(0, 6).split('');
    const next = [...otp];

    pasted.forEach((char, idx) => {
      if (idx < 6) next[idx] = char;
    });

    dispatch(setOtp(next));

    const nextIdx = Math.min(pasted.length, 5);
    document.getElementById(`otp-${nextIdx}`)?.focus();
  };

  const startResend = () => {
    dispatch(setIsResending(true));
    setTimeout(() => dispatch(setIsResending(false)), 2000);
  };

  return {
    isAuthenticated,
    authMode,
    forgotEmail,
    otp,
    isResending,
    isAuthLoading,
    authError,
    adminName,
    adminEmail,
    adminRole,
    setAuthMode: (mode: AuthMode) => dispatch(setAuthMode(mode)),
    login,
    logout,
    submitForgotPassword,
    verifyOtp,
    resetPassword,
    handleOtpChange,
    handleOtpKeyDown,
    handleOtpPaste,
    startResend,
  };
}
