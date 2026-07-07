import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AppShell } from './components/layout';
import { AuthScreen } from './components/auth/AuthScreen';
import { useAuth } from './hooks/useAuth';
import { useDashboardData } from './hooks/useDashboardData';
import { APP_ROUTES, ROUTE_BY_TAB, TAB_BY_ROUTE } from './constants/navigation';
import type { DashboardTab } from './constants/navigation';
import { useDashboardUI } from './hooks/useDashboardUI';
import { DashboardRoutes } from './routes/DashboardRoutes';

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const auth = useAuth();
  const data = useDashboardData();
  const ui = useDashboardUI();

  const activeTab = TAB_BY_ROUTE[location.pathname] || 'Dashboard';

  if (!auth.isAuthenticated) {
    return (
      <AuthScreen
        authMode={auth.authMode}
        forgotEmail={auth.forgotEmail}
        otp={auth.otp}
        isResending={auth.isResending}
        onChangeMode={auth.setAuthMode}
        onLogin={auth.login}
        onForgotPassword={(form) => auth.submitForgotPassword(form.email)}
        onVerifyOtp={auth.verifyOtp}
        onResetPassword={(form) => {
          const result = auth.resetPassword(form.newPassword, form.confirmPassword);
          alert(result.message);
        }}
        onOtpChange={auth.handleOtpChange}
        onOtpKeyDown={auth.handleOtpKeyDown}
        onOtpPaste={auth.handleOtpPaste}
        onResendStart={auth.startResend}
        authError={auth.authError}
        isAuthLoading={auth.isAuthLoading}
      />
    );
  }

  return (
    <AppShell
      activeTab={activeTab}
      onTabChange={(tab: DashboardTab) => navigate(ROUTE_BY_TAB[tab] || APP_ROUTES.dashboard)}
      isSidebarOpen={ui.isSidebarOpen}
      onSidebarToggle={ui.setIsSidebarOpen}
      isSidebarCollapsed={ui.isSidebarCollapsed}
      onSidebarCollapse={ui.setIsSidebarCollapsed}
      isNotificationDropdownOpen={ui.isNotificationDropdownOpen}
      onNotificationToggle={ui.setIsNotificationDropdownOpen}
      onMenuToggle={ui.toggleSidebar}
      notifications={data.notifications}
      adminName={auth.adminName}
      adminEmail={auth.adminEmail}
      adminRole={auth.adminRole}
      onViewAllNotifications={() => {
        navigate(APP_ROUTES.notifications);
        ui.closeNotifications();
      }}
      onLogout={() => {
        auth.logout();
        navigate(APP_ROUTES.dashboard);
      }}
    >
      <DashboardRoutes data={data} />
    </AppShell>
  );
}
