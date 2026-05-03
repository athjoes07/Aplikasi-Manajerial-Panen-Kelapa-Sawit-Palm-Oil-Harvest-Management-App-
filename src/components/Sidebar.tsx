import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Sprout, 
  Package, 
  DollarSign, 
  ClipboardList, 
  CloudSun, 
  MessageSquare, 
  BarChart3, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';

interface SidebarItemProps {
  icon: any;
  label: string;
  active?: boolean;
  onClick: () => void;
  collapsed?: boolean;
  key?: string;
}

const SidebarItem = ({ icon: Icon, label, active, onClick, collapsed }: SidebarItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 transition-colors duration-200 group relative",
      active 
        ? "bg-black text-white" 
        : "text-zinc-500 hover:bg-zinc-100 hover:text-black",
      collapsed && "justify-center px-0"
    )}
  >
    <Icon className="w-5 h-5 flex-shrink-0" />
    {!collapsed && <span className="font-medium text-sm">{label}</span>}
    {collapsed && (
      <div className="absolute left-full ml-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none z-50 whitespace-nowrap">
        {label}
      </div>
    )}
  </button>
);

export const Sidebar = ({ activePage, onPageChange }: { activePage: string, onPageChange: (page: string) => void }) => {
  const { t } = useTranslation();
  const { logout, profile } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: t('dashboard') },
    { id: 'harvest', icon: Sprout, label: t('harvest') },
    { id: 'inventory', icon: Package, label: t('inventory') },
    { id: 'tasks', icon: ClipboardList, label: t('tasks') },
    { id: 'costs', icon: DollarSign, label: t('costs') },
    { id: 'weather', icon: CloudSun, label: t('weather') },
    { id: 'chat', icon: MessageSquare, label: t('chat') },
    { id: 'reports', icon: BarChart3, label: t('reports') },
  ];

  return (
    <div className={cn(
      "h-screen bg-white border-r border-zinc-200 flex flex-col transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      <div className="p-4 border-b border-zinc-200 flex items-center justify-between">
        {!collapsed && (
          <div className="font-bold text-xl tracking-tight">
            SAWIT<span className="text-zinc-400">PRO</span>
          </div>
        )}
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 hover:bg-zinc-100 rounded"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pt-4">
        {menuItems.map((item) => (
          <SidebarItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            active={activePage === item.id}
            onClick={() => onPageChange(item.id)}
            collapsed={collapsed}
          />
        ))}
      </div>

      <div className="border-t border-zinc-200 pt-2">
        <SidebarItem
          icon={Settings}
          label={t('settings')}
          active={activePage === 'settings'}
          onClick={() => onPageChange('settings')}
          collapsed={collapsed}
        />
        <SidebarItem
          icon={LogOut}
          label={t('logout')}
          onClick={logout}
          collapsed={collapsed}
        />
        {!collapsed && profile && (
          <div className="p-4 bg-zinc-50 flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold">
               {profile.name.charAt(0)}
             </div>
             <div className="flex-1 min-w-0">
               <div className="text-sm font-bold truncate">{profile.name}</div>
               <div className="text-xs text-zinc-500 truncate">{profile.role}</div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};
