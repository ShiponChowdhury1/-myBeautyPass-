import React from 'react';
import {
  LayoutDashboard,
  Users,
  Handshake,
  UserPlus,
  Tag,
  CreditCard,
  Bell,
  LogOut,
  Settings,
  Cpu,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { SidebarItem } from '../common';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isSidebarOpen: boolean;
  onSidebarToggle: (open: boolean) => void;
  isSidebarCollapsed: boolean;
  onSidebarCollapse: (collapsed: boolean) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  isSidebarOpen,
  onSidebarToggle,
  isSidebarCollapsed,
  onSidebarCollapse,
  onLogout,
}) => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', id: 'Dashboard' },
    { icon: Users, label: 'Users', id: 'Users' },
    { icon: Handshake, label: 'Partners', id: 'Partners' },
    { icon: UserPlus, label: 'Partnership Requests', id: 'Requests' },
    { icon: Tag, label: 'Offers', id: 'Offers' },
    { icon: CreditCard, label: 'Subscriptions', id: 'Subscriptions' },
    { icon: Bell, label: 'Notifications', id: 'Notifications' },
    { icon: Cpu, label: 'AI Salon Detection', id: 'AISalonDetection' },
    { icon: Settings, label: 'Settings', id: 'Settings' },
  ];

  return (
    <>
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 bg-white border-right border-slate-200 transition-all duration-300 transform lg:relative lg:translate-x-0',
          !isSidebarOpen && '-translate-x-full',
          isSidebarCollapsed ? 'w-20' : 'w-64'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div
            className={cn(
              'flex items-center h-16 border-bottom border-slate-100 transition-all duration-300',
              isSidebarCollapsed ? 'px-0 justify-center' : 'px-6 justify-between'
            )}
          >
            {!isSidebarCollapsed && (
              <div className="flex items-center overflow-hidden">
                <div className="w-8 h-8 bg-gradient-to-br from-brand-pink to-brand-purple rounded-lg flex items-center justify-center mr-3 shrink-0">
                  <span className="text-white font-bold text-lg">M</span>
                </div>
                <span className="text-lg font-bold text-slate-900 truncate">
                  MyBeautyPass
                </span>
              </div>
            )}
            {isSidebarCollapsed && (
              <div className="w-8 h-8 bg-gradient-to-br from-brand-pink to-brand-purple rounded-lg flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-lg">M</span>
              </div>
            )}
          </div>

          {/* Navigation */}
          <nav
            className={cn(
              'flex-1 py-6 space-y-1 transition-all no-scrollbar',
              isSidebarCollapsed ? 'px-2 overflow-visible' : 'px-4 overflow-y-auto'
            )}
          >
            {menuItems.map((item) => (
              <SidebarItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={activeTab === item.id}
                onClick={() => onTabChange(item.id)}
                collapsed={isSidebarCollapsed}
              />
            ))}
          </nav>

          {/* Logout Button */}
          <div className={cn('p-4 border-top border-slate-100 transition-all', isSidebarCollapsed ? 'px-2' : 'px-4')}>
            <button
              onClick={onLogout}
              className={cn(
                'flex items-center w-full py-3 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-all group relative',
                isSidebarCollapsed ? 'justify-center px-0' : 'px-4'
              )}
            >
              <LogOut className={cn('w-5 h-5 shrink-0 transition-all', !isSidebarCollapsed && 'mr-3')} />
              {!isSidebarCollapsed && <span>Sign Out</span>}
              {isSidebarCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                  Sign Out
                </div>
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Sidebar Collapse Toggle */}
      <button
        onClick={() => onSidebarCollapse(!isSidebarCollapsed)}
        className={cn(
          'fixed top-4 z-50 p-1.5 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-brand-pink hover:border-brand-pink/30 shadow-sm transition-all duration-300 hidden lg:flex items-center justify-center',
          isSidebarCollapsed ? 'left-[72px]' : 'left-[248px]'
        )}
      >
        {isSidebarCollapsed ? (
          <PanelLeftOpen className="w-4 h-4" />
        ) : (
          <PanelLeftClose className="w-4 h-4" />
        )}
      </button>
    </>
  );
};
