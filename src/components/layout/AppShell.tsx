import React from 'react';
import { Notification } from '../../types';
import { DashboardTab } from '../../constants/navigation';
import { Header, Sidebar } from './index';

interface AppShellProps {
  activeTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
  onLogout: () => void;
  notifications: Notification[];
  adminName?: string;
  adminEmail?: string;
  adminRole?: string;
  onViewAllNotifications: () => void;
  isSidebarOpen: boolean;
  onSidebarToggle: (open: boolean) => void;
  isSidebarCollapsed: boolean;
  onSidebarCollapse: (collapsed: boolean) => void;
  isNotificationDropdownOpen: boolean;
  onNotificationToggle: (open: boolean) => void;
  onMenuToggle: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onTabChange,
  onLogout,
  notifications,
  adminName,
  adminEmail,
  adminRole,
  onViewAllNotifications,
  isSidebarOpen,
  onSidebarToggle,
  isSidebarCollapsed,
  onSidebarCollapse,
  isNotificationDropdownOpen,
  onNotificationToggle,
  onMenuToggle,
  children,
}) => {
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar
        activeTab={activeTab}
        onTabChange={(tab) => onTabChange(tab as DashboardTab)}
        isSidebarOpen={isSidebarOpen}
        onSidebarToggle={onSidebarToggle}
        isSidebarCollapsed={isSidebarCollapsed}
        onSidebarCollapse={onSidebarCollapse}
        onLogout={onLogout}
      />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header
          onMenuToggle={onMenuToggle}
          notifications={notifications}
          isNotificationDropdownOpen={isNotificationDropdownOpen}
          onNotificationToggle={onNotificationToggle}
          onViewAllNotifications={onViewAllNotifications}
          adminName={adminName}
          adminEmail={adminEmail}
          adminRole={adminRole}
        />

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
};
