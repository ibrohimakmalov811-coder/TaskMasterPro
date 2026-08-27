'use strict';
'use client';

import React, { useState } from 'react';
import { Task, TaskStatus } from '../types';
import TaskCard from './TaskCard';

interface KanbanBoardProps {
  tasks: Task[];
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: number) => void;
  onMoveStatus: (id: number, status: TaskStatus) => void;
  onOpenNewTaskWithStatus: (status: TaskStatus) => void;
}

export default function KanbanBoard({
  tasks,
  onEditTask,
  onDeleteTask,
  onMoveStatus,
  onOpenNewTaskWithStatus,
}: KanbanBoardProps) {
  const [draggedId, setDraggedId] = useState<number | null>(null);
  const [dragOverCol, setDragOverCol] = useState<TaskStatus | null>(null);

  const cols: { id: TaskStatus; label: string; dotColor: string }[] = [
    { id: 'todo', label: 'To Do', dotColor: 'bg-amber-400' },
    { id: 'in-progress', label: 'In Progress', dotColor: 'bg-cyan-400' },
    { id: 'review', label: 'Review / QA', dotColor: 'bg-purple-400' },
    { id: 'completed', label: 'Completed', dotColor: 'bg-emerald-400' },
  ];

  const handleDragStart = (e: React.DragEvent, id: number) => {
    setDraggedId(id);
    e.dataTransfer.setData('text/plain', id.toString());
  };

  const handleDrop = (status: TaskStatus) => {
    if (draggedId) {
      onMoveStatus(draggedId, status);
      setDraggedId(null);
      setDragOverCol(null);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 animate-in fade-in duration-200">
      {cols.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.id);
        const isOver = dragOverCol === col.id;

        return (
          <div
            key={col.id}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOverCol(col.id);
            }}
            onDragLeave={() => setDragOverCol(null)}
            onDrop={() => handleDrop(col.id)}
            className={`p-4 rounded-3xl bg-[#121a2b]/70 border transition-all flex flex-col min-h-[550px] ${
              isOver ? 'border-cyan-500 bg-cyan-500/5' : 'border-white/10'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${col.dotColor}`}></span>
                <h3 className="font-bold text-sm text-white">{col.label}</h3>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-gray-300">
                  {colTasks.length}
                </span>
              </div>
              <button
                onClick={() => onOpenNewTaskWithStatus(col.id)}
                className="w-6 h-6 rounded-lg bg-white/5 hover:bg-cyan-500 hover:text-white text-gray-400 flex items-center justify-center text-sm font-bold transition-colors"
              >
                +
              </button>
            </div>

            <div className="flex-1 space-y-3">
              {colTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={onEditTask}
                  onDelete={onDeleteTask}
                  onMoveStatus={onMoveStatus}
                  onDragStart={handleDragStart}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
