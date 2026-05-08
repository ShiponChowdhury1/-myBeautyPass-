import { useAppDispatch, useAppSelector } from '../store';
import {
  setIsNotificationDropdownOpen,
  setIsSidebarCollapsed,
  setIsSidebarOpen,
} from '../store';

export function useDashboardUI() {
  const dispatch = useAppDispatch();
  const {
    isSidebarOpen,
    isSidebarCollapsed,
    isNotificationDropdownOpen,
  } = useAppSelector((state) => state.app);

  const toggleSidebar = () => {
    dispatch(setIsSidebarOpen(!isSidebarOpen));
  };

  const closeNotifications = () => {
    dispatch(setIsNotificationDropdownOpen(false));
  };

  return {
    isSidebarOpen,
    setIsSidebarOpen: (open: boolean) => dispatch(setIsSidebarOpen(open)),
    isSidebarCollapsed,
    setIsSidebarCollapsed: (collapsed: boolean) => dispatch(setIsSidebarCollapsed(collapsed)),
    isNotificationDropdownOpen,
    setIsNotificationDropdownOpen: (open: boolean) =>
      dispatch(setIsNotificationDropdownOpen(open)),
    toggleSidebar,
    closeNotifications,
  };
}
