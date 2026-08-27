'use strict';
'use client';

import React from 'react';
import { Task, TaskStatus } from '../types';

interface ListViewProps {
  tasks: Task[];
  onToggleComplete: (id: number, completed: boolean) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: number) => void;
}

export default function ListView({
  tasks,
  onToggleComplete,
  onEditTask,
  onDeleteTask,
}: ListViewProps) {
  return (
    <div className="p-6 rounded-3xl bg-[#121a2b]/70 border border-white/10 backdrop-blur-md overflow-x-auto animate-in fade-in duration-200">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 text-xs text-gray-400 uppercase tracking-wider font-bold">
            <th className="pb-3 px-3 w-10">Done</th>
            <th className="pb-3 px-3">Task Details</th>
            <th className="pb-3 px-3">Status</th>
            <th className="pb-3 px-3">Priority</th>
            <th className="pb-3 px-3">Category</th>
            <th className="pb-3 px-3">Due Date</th>
            <th className="pb-3 px-3">Assignee</th>
            <th className="pb-3 px-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5 font-sans">
          {tasks.map((task) => (
            <tr key={task.id} className="hover:bg-white/[0.02] transition-colors">
              <td className="py-3.5 px-3">
                <input
                  type="checkbox"
                  checked={task.status === 'completed'}
                  onChange={(e) => onToggleComplete(task.id, e.target.checked)}
                  className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                />
              </td>
              <td className="py-3.5 px-3">
                <div className={`font-bold text-white ${task.status === 'completed' ? 'line-through opacity-50' : ''}`}>
                  {task.title}
                </div>
                {task.description && (
                  <div className="text-xs text-gray-400 line-clamp-1">{task.description}</div>
                )}
              </td>
              <td className="py-3.5 px-3">
                <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-white/10 text-gray-300">
                  {task.status.toUpperCase()}
                </span>
              </td>
              <td className="py-3.5 px-3">
                <span className="text-xs font-bold text-gray-300">{task.priority}</span>
              </td>
              <td className="py-3.5 px-3">
                <span className="text-xs px-2 py-0.5 rounded bg-white/5 text-gray-400">{task.category}</span>
              </td>
              <td className="py-3.5 px-3 font-mono text-xs text-gray-400">{task.dueDate || '-'}</td>
              <td className="py-3.5 px-3 text-xs font-semibold text-gray-300">{task.assignee}</td>
              <td className="py-3.5 px-3 text-right space-x-2">
                <button
                  onClick={() => onEditTask(task)}
                  className="text-xs text-gray-400 hover:text-cyan-400"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDeleteTask(task.id)}
                  className="text-xs text-gray-400 hover:text-rose-400"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
