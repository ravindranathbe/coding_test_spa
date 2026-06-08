import type { User } from './auth';
import type { Project } from './project';
import type { Task } from './task';
import type { WorkLogNote } from './workLogNote';

export interface WorkLog {
  id: number;
  project_id: number;
  task_id: number;
  note: string;
  hours_worked: string;
  project: Project;
  task: Task;
  user: User;
  notes: WorkLogNote[];
}

export interface WorkLogPaginationMeta {
  current_page: number;
  from: number;
  last_page: number;
  per_page: number;
  to: number;
  total: number;
}
