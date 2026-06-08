import type { User } from './auth';
import type { WorkLog } from './workLog';

export interface WorkLogNote {
  id: number;
  work_log_id: number;
  user_id: number;
  note: string;
  workLog: WorkLog;
  user: User;
}

export interface WorkLogNotePaginationMeta {
  current_page: number;
  from: number;
  last_page: number;
  per_page: number;
  to: number;
  total: number;
}
