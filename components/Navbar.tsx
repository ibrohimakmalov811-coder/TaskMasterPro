'use strict';
'use client';

import React from 'react';
import { ViewType } from '../types';

interface NavbarProps {
  currentView: ViewType;
  onSelectView: (view: ViewType) => void;
  onOpenNewTask: () => void;
}

export default function Navbar({
  currentView,
  onSelectView,
  onOpenNewTask,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#121a2b]/85 backdrop-blur-md border-b border-white/10 py-3.5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/25">
            ✓
          </div>
          <span className="text-xl font-extrabold text-white tracking-tight">
            TaskMaster<span className="text-cyan-400">Pro</span>
          </span>
        </div>

        <nav className="flex items-center gap-1.5 bg-[#090e17] border border-white/10 p-1 rounded-xl">
          <button
            onClick={() => onSelectView('kanban')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
              currentView === 'kanban'
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            📌 Kanban
          </button>
          <button
            onClick={() => onSelectView('list')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
              currentView === 'list'
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            📋 List
          </button>
          <button
            onClick={() => onSelectView('stats')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
              currentView === 'stats'
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            📊 Analytics
          </button>
        </nav>

        <button
          onClick={onOpenNewTask}
          className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-lg shadow-cyan-500/25 transition-all"
        >
          + New Task
        </button>
      </div>
    </header>
  );
}
