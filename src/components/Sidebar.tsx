import React from 'react';
import { Home, Languages, Moon, LogIn } from 'lucide-react';

export const Sidebar: React.FC = () => {
  return (
    <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-screen z-50 w-20 bg-white dark:bg-gradient-to-b dark:from-[#1e1b4b] dark:to-[#0f172a] border-r border-slate-200 dark:border-indigo-900/50 shadow-xl overflow-visible">
      <div className="p-3 border-b border-slate-200 dark:border-indigo-800/30 flex justify-center">
        <a className="transition-transform duration-300 hover:scale-105" href="/">
          <img
            className="h-10 w-10 object-contain"
            alt="OriginalityPro Logo"
            src="https://originalitypro.com/static/media/logoonly.6146e3ff8f712f6ac6d2.png"
          />
        </a>
      </div>
      
      <nav className="flex-1 p-3 space-y-2 overflow-visible">
        <a
          className="relative flex items-center justify-center p-3 rounded-xl text-sm font-medium transition-all duration-300 ease-out group bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-lg shadow-violet-500/30"
          href="/"
        >
          <span className="text-lg text-white transition-colors">
            <Home size={20} />
          </span>
          <div className="absolute left-full ml-3 px-3 py-2 bg-gray-900 dark:bg-slate-800 text-white text-sm font-medium rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-xl">
            Home
            <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 border-4 border-transparent border-r-gray-900 dark:border-r-slate-800"></div>
          </div>
        </a>
      </nav>

      <div className="p-3 border-t border-slate-200 dark:border-indigo-800/30 space-y-2">
        <div className="relative flex justify-center">
          <button className="relative group p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-200 text-slate-600 dark:text-indigo-300">
            <Languages size={20} />
            <div className="absolute left-full ml-3 px-3 py-2 bg-gray-900 dark:bg-slate-800 text-white text-sm font-medium rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-xl">
              English
              <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 border-4 border-transparent border-r-gray-900 dark:border-r-slate-800"></div>
            </div>
          </button>
        </div>
        <div className="flex justify-center">
          <button className="relative group p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-300 text-slate-600 dark:text-indigo-300">
            <Moon size={20} />
            <div className="absolute left-full ml-3 px-3 py-2 bg-gray-900 dark:bg-slate-800 text-white text-sm font-medium rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-xl">
              Dark Mode
              <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 border-4 border-transparent border-r-gray-900 dark:border-r-slate-800"></div>
            </div>
          </button>
        </div>
        <div className="flex justify-center">
          <a
            className="relative group p-3 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600 text-white hover:from-violet-600 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-violet-500/20"
            href="/login"
          >
            <LogIn size={20} />
            <div className="absolute left-full ml-3 px-3 py-2 bg-gray-900 dark:bg-slate-800 text-white text-sm font-medium rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-xl">
              Login | Register
              <div className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 border-4 border-transparent border-r-gray-900 dark:border-r-slate-800"></div>
            </div>
          </a>
        </div>
      </div>
    </aside>
  );
};