import { useAuthStore } from '~/stores/auth';
import * as Permission from '~/constants/permission';

export const canCreateProjects = () => {
  const authStore = useAuthStore();
  return authStore.userPermissions.includes(Permission.CREATE_PROJECTS);
};

export const canCreateTasks = () => {
  const authStore = useAuthStore();
  return authStore.userPermissions.includes(Permission.CREATE_TASKS);
};
