'use strict';
'use client';

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import ControlBar from '../components/ControlBar';
import KanbanBoard from '../components/KanbanBoard';
import ListView from '../components/ListView';
import ProductivityStats from '../components/ProductivityStats';
import TaskModal from '../components/TaskModal';
import { Task, TaskCategory, TaskPriority, TaskStatus, ViewType } from '../types';

export default function Home() {
  const [currentView, setCurrentView] = useState<ViewType>('kanban');
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [defaultColStatus, setDefaultColStatus] = useState<TaskStatus>('todo');

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: 'Design Dark Mode UI System',
      description: 'Create glassmorphism tokens, CSS variables, and Figma design system components.',
      status: 'completed',
      priority: 'High',
      category: 'Design',
      dueDate: '2026-08-20',
      assignee: 'Elena Rostova',
    },
    {
      id: 2,
      title: 'Integrate Stripe Payment Webhooks',
      description: 'Handle customer subscription invoices and automatic upgrades in backend.',
      status: 'in-progress',
      priority: 'Urgent',
      category: 'Backend',
      dueDate: '2026-08-28',
      assignee: 'Marcus Brody',
    },
    {
      id: 3,
      title: 'Build Live Crypto Tracker Widget',
      description: 'Implement real-time WebSocket ticker feed and interactive sparklines.',
      status: 'in-progress',
      priority: 'High',
      category: 'Frontend',
      dueDate: '2026-08-30',
      assignee: 'Asommidin',
    },
    {
      id: 4,
      title: 'Audit Core Web Vitals & LCP',
      description: 'Optimize image payloads, font preloading, and script deferring for 95+ score.',
      status: 'todo',
      priority: 'Medium',
      category: 'Frontend',
      dueDate: '2026-09-04',
      assignee: 'Sarah Jenkins',
    },
    {
      id: 5,
      title: 'Fix Mobile Navigation Drawer Overflow',
      description: 'Prevent background scrolling on iOS Safari when hamburger drawer is opened.',
      status: 'review',
      priority: 'High',
      category: 'Bugfix',
      dueDate: '2026-08-29',
      assignee: 'Asommidin',
    },
    {
      id: 6,
      title: 'Setup Docker & CI/CD Pipeline',
      description: 'Configure automated GitHub Actions for staging deployments on push.',
      status: 'todo',
      priority: 'Low',
      category: 'DevOps',
      dueDate: '2026-09-10',
      assignee: 'Marcus Brody',
    },
  ]);

  const handleMoveStatus = (id: number, newStatus: TaskStatus) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
  };

  const handleToggleComplete = (id: number, completed: boolean) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, status: completed ? 'completed' : 'todo' } : t
      )
    );
  };

  const handleDeleteTask = (id: number) => {
    if (confirm('Delete this task?')) {
      setTasks(tasks.filter((t) => t.id !== id));
    }
  };

  const handleOpenNewTask = (status: TaskStatus = 'todo') => {
    setTaskToEdit(null);
    setDefaultColStatus(status);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = (taskData: Omit<Task, 'id'>, id?: number) => {
    if (id) {
      setTasks(tasks.map((t) => (t.id === id ? { ...t, ...taskData } : t)));
    } else {
      const newTask: Task = {
        id: Date.now(),
        ...taskData,
      };
      setTasks([newTask, ...tasks]);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setPriorityFilter('all');
    setCategoryFilter('all');
  };

  const filteredTasks = tasks.filter((t) => {
    const matchSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.description && t.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      t.assignee.toLowerCase().includes(searchQuery.toLowerCase());
    const matchPriority = priorityFilter === 'all' || t.priority === priorityFilter;
    const matchCategory = categoryFilter === 'all' || t.category === categoryFilter;
    return matchSearch && matchPriority && matchCategory;
  });

  return (
    <div className="min-h-screen bg-[#090e17] text-[#f8fafc] flex flex-col">
      <Navbar
        currentView={currentView}
        onSelectView={setCurrentView}
        onOpenNewTask={() => handleOpenNewTask('todo')}
      />

      <ControlBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        priorityFilter={priorityFilter}
        onPriorityChange={setPriorityFilter}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
        onResetFilters={handleResetFilters}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 flex-1 w-full">
        {currentView === 'kanban' && (
          <KanbanBoard
            tasks={filteredTasks}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
            onMoveStatus={handleMoveStatus}
            onOpenNewTaskWithStatus={handleOpenNewTask}
          />
        )}

        {currentView === 'list' && (
          <ListView
            tasks={filteredTasks}
            onToggleComplete={handleToggleComplete}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
          />
        )}

        {currentView === 'stats' && <ProductivityStats tasks={tasks} />}
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        taskToEdit={taskToEdit}
        defaultStatus={defaultColStatus}
        onSaveTask={handleSaveTask}
      />
    </div>
  );
}
