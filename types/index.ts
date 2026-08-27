export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'completed';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type TaskCategory = 'Frontend' | 'Backend' | 'Design' | 'Bugfix' | 'DevOps';

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  category: TaskCategory;
  dueDate?: string;
  assignee: string;
}

export type ViewType = 'kanban' | 'list' | 'stats';
