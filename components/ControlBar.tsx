'use strict';
'use client';

import React from 'react';
import { TaskCategory, TaskPriority } from '../types';

interface ControlBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  priorityFilter: string;
  onPriorityChange: (p: string) => void;
  categoryFilter: string;
  onCategoryChange: (c: string) => void;
  onResetFilters: () => void;
}

export default function ControlBar({
  searchQuery,
  onSearchChange,
  priorityFilter,
  onPriorityChange,
  categoryFilter,
  onCategoryChange,
  onResetFilters,
}: ControlBarProps) {
  return (
    <div className="py-4 border-b border-white/10 mb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 bg-[#121a2b] border border-white/10 px-3.5 py-2 rounded-xl w-full sm:w-80">
          <span className="text-gray-400 text-sm">🔍</span>
          <input
            type="text"
            placeholder="Search tasks, tags, or assignees..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="bg-transparent border-none outline-none text-xs sm:text-sm text-white w-full placeholder-gray-500"
          />
        </div>

        <div className="flex items-center gap-2.5 flex-wrap w-full sm:w-auto">
          <select
            value={priorityFilter}
            onChange={(e) => onPriorityChange(e.target.value)}
            className="bg-[#121a2b] border border-white/10 text-xs font-semibold text-gray-300 px-3 py-2 rounded-xl outline-none"
          >
            <option value="all">All Priorities</option>
            <option value="Urgent">🔥 Urgent</option>
            <option value="High">🔴 High</option>
            <option value="Medium">🟡 Medium</option>
            <option value="Low">🟢 Low</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="bg-[#121a2b] border border-white/10 text-xs font-semibold text-gray-300 px-3 py-2 rounded-xl outline-none"
          >
            <option value="all">All Categories</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Design">UI/UX Design</option>
            <option value="Bugfix">Bug Fix</option>
            <option value="DevOps">DevOps</option>
          </select>

          <button
            onClick={onResetFilters}
            className="px-3 py-2 rounded-xl border border-white/10 text-xs font-bold text-gray-400 hover:text-white bg-[#121a2b]"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
