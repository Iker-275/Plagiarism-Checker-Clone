import React from 'react';
import { Menu, LogIn, Moon } from 'lucide-react';

export const MobileNav: React.FC = () => {
  return (
    <nav className="lg:hidden sticky top-0 z-50 bg-white dark:bg-gradient-to-r dark:from-[#1e1b4b] dark:to-[#0f172a] shadow-md border-b border-slate-200 dark:border-indigo-900/50">
      <div className="px-4">
        <div className="flex items-center justify-between h-16">
          <a className="flex-shrink-0 transition-transform duration-300 hover:scale-105" href="/">
            <img
              className="h-[50px] w-[100px] object-contain"
              alt="OriginalityPro Logo"
              src="https://originalitypro.com/static/media/logoonly.6146e3ff8f712f6ac6d2.png"
            />
          </a>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-200">
                <span className="text-xs font-bold text-slate-600 dark:text-indigo-200">EN</span>
              </button>
            </div>
            <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-300">
              <Moon size={20} />
            </button>
            <a
              className="flex items-center gap-1.5 bg-gradient-to-r from-violet-500 to-indigo-600 text-white px-3 py-2 rounded-lg text-xs font-medium transition-all duration-300 hover:from-violet-600 hover:to-indigo-700 whitespace-nowrap shadow-lg shadow-violet-500/20"
              href="/login"
            >
              <LogIn size={16} />
              <span>Login</span>
            </a>
            <button className="bg-slate-100 dark:bg-white/10 p-2 rounded-md text-slate-600 dark:text-indigo-200 hover:bg-slate-200 dark:hover:bg-white/20 transition-all duration-200">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>
      <div className="fixed inset-x-0 top-[64px] z-40 transition-all duration-500 ease-out opacity-0 -translate-y-4 pointer-events-none">
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm h-screen"></div>
        <div className="relative mx-4 mt-2 bg-white dark:bg-gradient-to-b dark:from-[#1e1b4b] dark:to-[#0f172a] rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-indigo-700/30">
          <div className="p-4 space-y-2 max-h-[60vh] overflow-y-auto">
            <a
              className="relative flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-300 ease-out bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-lg transform scale-[1.02]"
              href="/"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">🏠</span>
                <span>Home</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};