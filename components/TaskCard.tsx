'use strict';
'use client';

import React from 'react';
import { Task, TaskStatus } from '../types';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onMoveStatus: (id: number, status: TaskStatus) => void;
  onDragStart: (e: React.DragEvent, id: number) => void;
}

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  onMoveStatus,
  onDragStart,
}: TaskCardProps) {
  const columns: TaskStatus[] = ['todo', 'in-progress', 'review', 'completed'];
  const curIdx = columns.indexOf(task.status);
  const prevStatus = curIdx > 0 ? columns[curIdx - 1] : null;
  const nextStatus = curIdx < columns.length - 1 ? columns[curIdx + 1] : null;

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';

  const priorityColors = {
    Urgent: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    High: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    Medium: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
    Low: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  };

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      className="p-4 rounded-2xl bg-[#151f33] border border-white/10 hover:border-white/20 transition-all shadow-md cursor-grab active:cursor-grabbing space-y-3 group"
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white/5 text-gray-400">
          {task.category}
        </span>
        <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      <div>
        <h4 className="font-bold text-sm text-white group-hover:text-cyan-400 transition-colors">
          {task.title}
        </h4>
        {task.description && (
          <p className="text-xs text-gray-400 mt-1 line-clamp-2">{task.description}</p>
        )}
      </div>

      <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
        <span className={`font-mono text-[11px] ${isOverdue ? 'text-rose-400 font-bold' : 'text-gray-400'}`}>
          📅 {task.dueDate || 'No due date'}
        </span>

        <div className="flex items-center gap-1.5 text-gray-400">
          {prevStatus && (
            <button
              onClick={() => onMoveStatus(task.id, prevStatus)}
              title={`Move to ${prevStatus}`}
              className="hover:text-white px-1"
            >
              ◀
            </button>
          )}
          {nextStatus && (
            <button
              onClick={() => onMoveStatus(task.id, nextStatus)}
              title={`Move to ${nextStatus}`}
              className="hover:text-white px-1"
            >
              ▶
            </button>
          )}
          <button onClick={() => onEdit(task)} title="Edit" className="hover:text-cyan-400 px-1">
            ✏️
          </button>
          <button onClick={() => onDelete(task.id)} title="Delete" className="hover:text-rose-400 px-1">
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}
