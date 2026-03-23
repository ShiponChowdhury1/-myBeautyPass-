export const APP_ROUTES = {
  dashboard: '/dashboard',
  users: '/users',
  partners: '/partners',
  requests: '/requests',
  offers: '/offers',
  subscriptions: '/subscriptions',
  notifications: '/notifications',
  aiSalonDetection: '/ai-salon-detection',
  settings: '/settings',
} as const;

export type DashboardTab =
  | 'Dashboard'
  | 'Users'
  | 'Partners'
  | 'Requests'
  | 'Offers'
  | 'Subscriptions'
  | 'Notifications'
  | 'AISalonDetection'
  | 'Settings';

export const ROUTE_BY_TAB: Record<DashboardTab, string> = {
  Dashboard: APP_ROUTES.dashboard,
  Users: APP_ROUTES.users,
  Partners: APP_ROUTES.partners,
  Requests: APP_ROUTES.requests,
  Offers: APP_ROUTES.offers,
  Subscriptions: APP_ROUTES.subscriptions,
  Notifications: APP_ROUTES.notifications,
  AISalonDetection: APP_ROUTES.aiSalonDetection,
  Settings: APP_ROUTES.settings,
};

export const TAB_BY_ROUTE: Record<string, DashboardTab> = {
  [APP_ROUTES.dashboard]: 'Dashboard',
  [APP_ROUTES.users]: 'Users',
  [APP_ROUTES.partners]: 'Partners',
  [APP_ROUTES.requests]: 'Requests',
  [APP_ROUTES.offers]: 'Offers',
  [APP_ROUTES.subscriptions]: 'Subscriptions',
  [APP_ROUTES.notifications]: 'Notifications',
  [APP_ROUTES.aiSalonDetection]: 'AISalonDetection',
  [APP_ROUTES.settings]: 'Settings',
};
