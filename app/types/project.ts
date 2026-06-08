import type { User } from './auth';

export interface Project {
  id: number;
  name: string;
  description: string;
  start_date: string;
  end_date: string;
  status: string;
  assigned_project_manager_id: number;
  project_manager: User;
  created_at: string;
  updated_at: string;
}

export interface ProjectPaginationMeta {
  current_page: number;
  from: number;
  last_page: number;
  per_page: number;
  to: number;
  total: number;
}
