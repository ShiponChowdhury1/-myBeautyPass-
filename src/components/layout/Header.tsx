import React from 'react';
import { Bell, Menu } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Notification } from '../../types';

interface HeaderProps {
  onMenuToggle: () => void;
  notifications: Notification[];
  isNotificationDropdownOpen: boolean;
  onNotificationToggle: (open: boolean) => void;
  onViewAllNotifications: () => void;
  adminName?: string;
  adminEmail?: string;
  adminRole?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onMenuToggle,
  notifications,
  isNotificationDropdownOpen,
  onNotificationToggle,
  onViewAllNotifications,
  adminName = 'Admin User',
  adminEmail,
  adminRole,
}) => {
  return (
    <header className="h-16 bg-white border-bottom border-slate-200 flex items-center justify-between px-3 sm:px-6 shrink-0 z-30">
      <div className="flex items-center">
        <button
          onClick={onMenuToggle}
          className="p-2 mr-4 text-slate-500 hover:bg-slate-50 rounded-lg lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => onNotificationToggle(!isNotificationDropdownOpen)}
            className={cn(
              'p-2 rounded-lg relative transition-colors',
              isNotificationDropdownOpen
                ? 'bg-brand-pink/10 text-brand-pink'
                : 'text-slate-500 hover:bg-slate-50'
            )}
          >
            <Bell className="w-5 h-5" />
            {notifications.length > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-brand-pink rounded-full border-2 border-white"></span>
            )}
          </button>

          {isNotificationDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => onNotificationToggle(false)}
              />
              <div className="absolute right-0 mt-2 w-[calc(100vw-1.5rem)] max-w-sm sm:w-80 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                <div className="px-4 py-3 border-bottom border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <h3 className="text-sm font-bold text-slate-900">
                    Recent Notifications
                  </h3>
                  <span className="text-[10px] font-bold bg-brand-pink/10 text-brand-pink px-2 py-0.5 rounded-full uppercase">
                    {notifications.length} New
                  </span>
                </div>
                <div className="max-h-80 overflow-y-auto no-scrollbar">
                  {notifications.length > 0 ? (
                    notifications.slice(0, 5).map((notif) => (
                      <div
                        key={notif.id}
                        className="px-4 py-3 hover:bg-slate-50 transition-colors border-bottom border-slate-50 last:border-0 cursor-pointer"
                        onClick={() => {
                          onViewAllNotifications();
                          onNotificationToggle(false);
                        }}
                      >
                        <p className="text-sm font-semibold text-slate-900 line-clamp-1">
                          {notif.title}
                        </p>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">
                          {notif.message}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1">
                          {notif.sentAt}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="px-4 py-8 text-center">
                      <Bell className="w-8 h-8 text-slate-200 mx-auto mb-2" />
                      <p className="text-sm text-slate-400">No notifications yet</p>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => {
                    onViewAllNotifications();
                    onNotificationToggle(false);
                  }}
                  className="w-full py-3 text-xs font-bold text-brand-pink hover:bg-brand-pink/5 transition-colors border-top border-slate-100"
                >
                  View All Notifications
                </button>
              </div>
            </>
          )}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-left border-slate-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-900 leading-none">
              {adminName}
            </p>
            {adminEmail && (
              <p className="text-[10px] text-slate-500 mt-0.5 font-light">
                {adminEmail}
              </p>
            )}
            <p className="text-[10px] text-slate-500 mt-1.5 uppercase font-bold">
              {adminRole ? adminRole.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase()) : 'Super Admin'}
            </p>
          </div>
          <div className="w-9 h-9 bg-brand-pink/10 text-brand-pink rounded-full flex items-center justify-center font-bold">
            {adminName.trim().charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
};
