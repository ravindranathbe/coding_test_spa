const authStore = useAuthStore();

export const showProjects = computed(() => {
  if (authStore.isAdmin || authStore.isProjectManager) {
    return true;
  }
  return false;
});

export const showTasks = computed(() => {
  if (authStore.isAdmin || authStore.isEmployee || authStore.isProjectManager) {
    return true;
  }
  return false;
});

export const showUsers = computed(() => {
  if (authStore.isAdmin) {
    return true;
  }
  return false;
});
