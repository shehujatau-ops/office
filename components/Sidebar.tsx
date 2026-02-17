
import React from 'react';
import { LayoutDashboard, Users, FolderHeart, HeartHandshake, Sparkles, UserRoundCheck } from 'lucide-react';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'donors', label: 'Donors', icon: HeartHandshake },
    { id: 'projects', label: 'Projects', icon: FolderHeart },
    { id: 'beneficiaries', label: 'Beneficiaries', icon: Users },
    { id: 'staff', label: 'Staff Management', icon: UserRoundCheck },
    { id: 'ai-assistant', label: 'AI Strategy', icon: Sparkles },
  ] as const;

  return (
    <div className="w-64 bg-emerald-900 text-emerald-50 h-screen flex flex-col fixed left-0 top-0 shadow-xl z-50">
      <div className="p-6">
        <h1 className="text-xl font-bold heading-font leading-tight">
          Halima Sa'adiya <br/>
          <span className="text-emerald-400 font-normal text-sm uppercase tracking-widest">Foundation</span>
        </h1>
      </div>
      
      <nav className="flex-1 mt-4 px-3 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              currentView === item.id 
                ? 'bg-emerald-800 text-white shadow-inner' 
                : 'hover:bg-emerald-800/50 text-emerald-200'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium text-sm">{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-emerald-800">
        <div className="flex items-center space-x-3 bg-emerald-800/30 p-3 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-xs font-bold">
            AD
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Admin</p>
            <p className="text-[10px] text-emerald-400 uppercase tracking-wider">NGO Manager</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
