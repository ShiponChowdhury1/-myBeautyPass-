import { ClipboardEvent, KeyboardEvent, useState } from 'react';
import { AuthMode } from '../types/index';

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [forgotEmail, setForgotEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isResending, setIsResending] = useState(false);

  const login = () => {
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setAuthMode('login');
  };

  const submitForgotPassword = (email: string) => {
    setForgotEmail(email);
    setAuthMode('verify-otp');
  };

  const verifyOtp = () => {
    setAuthMode('reset-password');
  };

  const resetPassword = (newPassword: string, confirmPassword: string) => {
    if (newPassword !== confirmPassword) {
      return { ok: false, message: 'Passwords do not match!' };
    }

    setAuthMode('login');
    return { ok: true, message: 'Password reset successfully!' };
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);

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

    setOtp(next);

    const nextIdx = Math.min(pasted.length, 5);
    document.getElementById(`otp-${nextIdx}`)?.focus();
  };

  const startResend = () => {
    setIsResending(true);
    setTimeout(() => setIsResending(false), 2000);
  };

  return {
    isAuthenticated,
    authMode,
    forgotEmail,
    otp,
    isResending,
    setAuthMode,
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
