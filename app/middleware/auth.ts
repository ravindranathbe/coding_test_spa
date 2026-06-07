export default defineNuxtRouteMiddleware(() => {
  const authStore = useAuthStore();
  console.log(authStore.user);

  if (!authStore.isAuthenticated) {
    return navigateTo('/login');
  }
});
