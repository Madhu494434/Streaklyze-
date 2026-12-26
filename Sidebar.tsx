
import React from 'react';
import { AppSection } from '../types';

interface SidebarProps {
  activeSection: AppSection;
  setActiveSection: (section: AppSection) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection, isOpen }) => {
  const menuItems = [
    { id: AppSection.Dashboard, label: 'Dashboard', icon: '📊' },
    { id: AppSection.Scheduler, label: 'Smart Scheduler', icon: '📅' },
    { id: AppSection.Insights, label: 'Well-being Insights', icon: '🧠' },
    { id: AppSection.Recovery, label: 'Recovery Hub', icon: '🩹' },
  ];

  if (!isOpen) return null;

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col transition-all duration-300 ease-in-out border-r border-slate-800">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-500/20">
          S
        </div>
        <h1 className="text-xl font-bold tracking-tight">Streaklyze</h1>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              activeSection === item.id 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800 rounded-lg p-4">
          <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider mb-2">Core Intelligence</p>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-slate-200 font-medium">Gemini 3 Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
