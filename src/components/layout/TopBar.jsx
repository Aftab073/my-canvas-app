import React from 'react';
import { ChevronDown, Share2, Users, Monitor, Sun, Moon } from 'lucide-react';

const TopBar = ({ theme, toggleTheme }) => {
  const isDark = theme === 'dark';

  return (
    <div className="h-14 bg-white border-b border-slate-200 dark:bg-slate-900 dark:border-slate-700 flex items-center justify-between px-4 z-10 relative transition-colors duration-200">
      {/* Left: Branding & File Name */}
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 bg-indigo-600 rounded-md flex items-center justify-center text-white font-bold shadow-sm">
          W
        </div>
        
        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 px-2 py-1 rounded transition-colors">
          <span className="font-medium text-sm">My first canvas</span>
          <ChevronDown size={14} className="text-slate-400" />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Avatars placeholder */}
        <div className="flex -space-x-2 mr-2">
            <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white dark:border-slate-900 flex items-center justify-center text-xs text-white ring-1 ring-slate-100 dark:ring-0">JD</div>
            <div className="w-8 h-8 rounded-full bg-green-500 border-2 border-white dark:border-slate-900 flex items-center justify-center text-xs text-white ring-1 ring-slate-100 dark:ring-0">AB</div>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="flex items-center gap-1 px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          {isDark ? <Sun size={14} /> : <Moon size={14} />}
          <span className="font-medium">{isDark ? 'Light' : 'Dark'}</span>
        </button>

        <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-1"></div>

        <button className="flex items-center gap-2 px-3 py-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors text-sm">
          <Monitor size={16} />
          <span className="hidden sm:inline">Present</span>
        </button>

        <button
         className="flex items-center gap-2 px-3 py-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors text-sm">
          <Share2 size={16} />
          <span className="hidden sm:inline">Share</span>
        </button>

        <button className="flex items-center gap-2 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md transition-colors text-sm font-medium shadow-sm">
          <Users size={16} />
          Invite team
        </button>
      </div>
    </div>
  );
};

export default TopBar;