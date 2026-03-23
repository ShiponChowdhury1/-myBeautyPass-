import React from 'react';
import { cn } from '../../lib/utils';

interface SidebarItemProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active: boolean;
  onClick: () => void;
  collapsed?: boolean;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick, 
  collapsed 
}) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center w-full px-4 py-3 text-sm font-medium transition-all duration-200 rounded-lg group relative",
      active 
        ? "bg-brand-pink/10 text-brand-pink" 
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
      collapsed && "justify-center px-0"
    )}
  >
    <Icon className={cn(
      "w-5 h-5 shrink-0 transition-all",
      !collapsed && "mr-3",
      active ? "text-brand-pink" : "text-slate-400 group-hover:text-slate-600"
    )} />
    {!collapsed && <span className="truncate">{label}</span>}
    {collapsed && (
      <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 whitespace-nowrap z-[100] shadow-xl">
        <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 border-4 border-transparent border-r-slate-900" />
        {label}
      </div>
    )}
  </button>
);
