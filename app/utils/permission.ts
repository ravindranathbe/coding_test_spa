import { useAuthStore } from '~/stores/auth';
import * as Permission from '~/constants/permission';

export const canCreateProjects = computed(() => {
  const authStore = useAuthStore();
  return authStore.userPermissions.includes(Permission.CREATE_PROJECTS);
});
