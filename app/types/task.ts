import type { User } from './auth';
import type { Project } from './project';

export interface Task {
  id: number;
  name: string;
  description: string;
  priority: string;
  status: string;
  deadline: string;
  estimated_hours: string;
  employee: User;
  project: Project;
  created_by: User;
}

export interface TaskPaginationMeta {
  current_page: number;
  from: number;
  last_page: number;
  per_page: number;
  to: number;
  total: number;
}
