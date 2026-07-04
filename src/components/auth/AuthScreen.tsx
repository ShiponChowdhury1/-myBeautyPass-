import React from 'react';
import { useForm } from 'react-hook-form';
import { AuthMode } from '../../types';

interface LoginFormValues {
  email: string;
  password: string;
}

interface ForgotPasswordValues {
  email: string;
}

interface ResetPasswordValues {
  newPassword: string;
  confirmPassword: string;
}

interface AuthScreenProps {
  authMode: AuthMode;
  forgotEmail: string;
  otp: string[];
  isResending: boolean;
  onChangeMode: (mode: AuthMode) => void;
  onLogin: (data: LoginFormValues) => void;
  onForgotPassword: (data: ForgotPasswordValues) => void;
  onVerifyOtp: () => void;
  onResetPassword: (data: ResetPasswordValues) => void;
  onOtpChange: (index: number, value: string) => void;
  onOtpKeyDown: (index: number, e: React.KeyboardEvent<HTMLInputElement>) => void;
  onOtpPaste: (e: React.ClipboardEvent) => void;
  onResendStart: () => void;
  authError?: string | null;
  isAuthLoading?: boolean;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  authMode,
  forgotEmail,
  otp,
  isResending,
  onChangeMode,
  onLogin,
  onForgotPassword,
  onVerifyOtp,
  onResetPassword,
  onOtpChange,
  onOtpKeyDown,
  onOtpPaste,
  onResendStart,
  authError,
  isAuthLoading,
}) => {
  const loginForm = useForm<LoginFormValues>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const forgotForm = useForm<ForgotPasswordValues>({
    defaultValues: {
      email: forgotEmail,
    },
  });

  const resetForm = useForm<ResetPasswordValues>({
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
    },
  });

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50">
      <div className="w-full max-w-md p-8 bg-white border border-slate-200 rounded-3xl shadow-xl">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-brand-pink to-brand-purple rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-brand-pink/20">
            <span className="text-white font-bold text-2xl">M</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            {authMode === 'login' && 'MyBeautyPass Admin'}
            {authMode === 'forgot-password' && 'Forgot Password'}
            {authMode === 'verify-otp' && 'Verify OTP'}
            {authMode === 'reset-password' && 'Reset Password'}
          </h1>
          <p className="text-slate-500 mt-2 text-center">
            {authMode === 'login' && 'Enter your credentials to continue'}
            {authMode === 'forgot-password' && 'Enter your email to receive a verification code'}
            {authMode === 'verify-otp' && `We've sent a 6-digit code to ${forgotEmail}`}
            {authMode === 'reset-password' && 'Create a new strong password for your account'}
          </p>
        </div>

        {authMode === 'login' && (
          <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
              <input
                type="email"
                {...loginForm.register('email', { required: true })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-pink/50 focus:border-brand-pink transition-all outline-none"
                placeholder="admin@example.com"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-slate-700">Password</label>
                <button
                  type="button"
                  onClick={() => onChangeMode('forgot-password')}
                  className="text-xs font-semibold text-brand-pink hover:text-brand-pink/80"
                >
                  Forgot Password?
                </button>
              </div>
              <input
                type="password"
                {...loginForm.register('password', { required: true })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-pink/50 focus:border-brand-pink transition-all outline-none"
                placeholder="••••••••"
              />
            </div>
            {authError && (
              <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl flex items-start gap-2">
                <svg className="w-5 h-5 flex-shrink-0 text-red-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span>{authError}</span>
              </div>
            )}
            <button
              type="submit"
              disabled={isAuthLoading}
              className="w-full py-3 bg-gradient-to-r from-brand-pink to-brand-purple hover:opacity-90 text-white font-semibold rounded-xl transition-all shadow-lg shadow-brand-pink/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 animate-duration-300"
            >
              {isAuthLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Signing In...</span>
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        )}

        {authMode === 'forgot-password' && (
          <form onSubmit={forgotForm.handleSubmit(onForgotPassword)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
              <input
                type="email"
                {...forgotForm.register('email', { required: true })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-pink/50 focus:border-brand-pink transition-all outline-none"
                placeholder="admin@example.com"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-brand-pink to-brand-purple hover:opacity-90 text-white font-semibold rounded-xl transition-all shadow-lg shadow-brand-pink/20"
            >
              Send OTP
            </button>
            <button
              type="button"
              onClick={() => onChangeMode('login')}
              className="w-full text-sm font-semibold text-slate-500 hover:text-slate-700"
            >
              Back to Login
            </button>
          </form>
        )}

        {authMode === 'verify-otp' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onVerifyOtp();
            }}
            className="space-y-6"
          >
            <div className="flex justify-center gap-2 sm:gap-4">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  id={`otp-${idx}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onKeyDown={(e) => onOtpKeyDown(idx, e)}
                  onPaste={onOtpPaste}
                  onChange={(e) => onOtpChange(idx, e.target.value)}
                  className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl sm:text-2xl font-bold bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-pink/50 focus:border-brand-pink outline-none transition-all"
                />
              ))}
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-brand-pink to-brand-purple hover:opacity-90 text-white font-semibold rounded-xl transition-all shadow-lg shadow-brand-pink/20"
            >
              Verify Code
            </button>
            <div className="text-center">
              <p className="text-sm text-slate-500">
                Did not receive the code?{' '}
                <button
                  type="button"
                  onClick={onResendStart}
                  disabled={isResending}
                  className="font-semibold text-brand-pink hover:text-brand-pink/80 disabled:opacity-50"
                >
                  {isResending ? 'Resending...' : 'Resend'}
                </button>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onChangeMode('forgot-password')}
              className="w-full text-sm font-semibold text-slate-500 hover:text-slate-700"
            >
              Change Email
            </button>
          </form>
        )}

        {authMode === 'reset-password' && (
          <form onSubmit={resetForm.handleSubmit(onResetPassword)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">New Password</label>
              <input
                type="password"
                {...resetForm.register('newPassword', { required: true })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-pink/50 focus:border-brand-pink transition-all outline-none"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Confirm New Password</label>
              <input
                type="password"
                {...resetForm.register('confirmPassword', { required: true })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-pink/50 focus:border-brand-pink transition-all outline-none"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-brand-pink to-brand-purple hover:opacity-90 text-white font-semibold rounded-xl transition-all shadow-lg shadow-brand-pink/20"
            >
              Reset Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
