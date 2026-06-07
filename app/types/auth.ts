export interface User {
  id: number;
  name: string;
  email: string;
  roles: string[];
  permission: string[];
}

export interface UserPaginationMeta {
  current_page: number;
  from: number;
  last_page: number;
  per_page: number;
  to: number;
  total: number;
}
