import React from 'react';
import { LayoutDashboard, Calendar, Users, Settings, LogOut, ShieldCheck, Edit2, MessageSquare } from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: User | null;
  onLogout: () => void;
  onEditProfile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, user, onLogout, onEditProfile }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'community', label: 'Community', icon: MessageSquare }, // New Tab
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="hidden lg:flex w-64 bg-slate-900 border-r border-slate-800 flex-col fixed h-full z-20">
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <ShieldCheck className="text-white w-5 h-5" />
        </div>
        <div>
          <h1 className="text-white font-bold text-lg leading-none">CrewCover</h1>
          <p className="text-slate-500 text-xs">Workforce Admin</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
              activeTab === item.id
                ? 'bg-slate-800 text-blue-400 border-l-4 border-blue-500'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-blue-400' : 'text-slate-400'}`} />
            {item.label}
          </button>
        ))}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center justify-between mb-4 group relative">
            <div className="flex items-center gap-3">
                <div className="relative">
                    <img 
                    src={user?.avatar} 
                    alt={user?.name}
                    className="w-10 h-10 rounded-full border-2 border-slate-700" 
                    />
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900"></div>
                </div>
                <div className="text-left">
                    <p className="text-white text-sm font-bold truncate w-24">{user?.name}</p>
                    <p className="text-slate-500 text-xs">{user?.role}</p>
                </div>
            </div>
            <button 
                onClick={onEditProfile}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-slate-500 hover:text-white rounded-full hover:bg-slate-800 opacity-0 group-hover:opacity-100 transition-opacity" title="Edit Profile">
                <Edit2 className="w-4 h-4" />
            </button>
        </div>
        <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 text-slate-400 hover:text-red-400 text-xs py-2 hover:bg-red-500/10 rounded transition-colors"
        >
            <LogOut className="w-3 h-3" />
            Sign Out
        </button>
      </div>
    </aside>
  );
};