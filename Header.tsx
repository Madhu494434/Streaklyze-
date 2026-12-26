
import React from 'react';
import { UserStats } from '../types';

interface HeaderProps {
  stats: UserStats;
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ stats, onToggleSidebar }) => {
  return (
    <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center space-x-4">
        <button 
          onClick={onToggleSidebar}
          className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div className="hidden md:flex flex-col">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Welcome Back</span>
          <span className="text-lg font-bold text-slate-800 leading-tight">Alex Rivera</span>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2 bg-orange-50 border border-orange-100 px-3 py-1.5 rounded-full">
          <span className="text-lg">🔥</span>
          <span className="font-bold text-orange-600">{stats.currentStreak} Day Streak</span>
        </div>
        
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-indigo-100 cursor-pointer">
          <img src="https://picsum.photos/seed/alex/100" alt="Profile" />
        </div>
      </div>
    </header>
  );
};

export default Header;
