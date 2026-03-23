import { useState } from 'react';

export function useDashboardUI() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isNotificationDropdownOpen, setIsNotificationDropdownOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const closeNotifications = () => {
    setIsNotificationDropdownOpen(false);
  };

  return {
    isSidebarOpen,
    setIsSidebarOpen,
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    isNotificationDropdownOpen,
    setIsNotificationDropdownOpen,
    toggleSidebar,
    closeNotifications,
  };
}
