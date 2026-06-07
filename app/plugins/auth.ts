import type { User } from '~/types/auth';

export default defineNuxtPlugin(async (nuxtApp) => {
  const token = useCookie<string | null>('token');
  const auth = useAuthStore();

  if (token.value) {
    try {
      const api = useApi();
      const response: { user: User } = await api('/me', {
        headers: { Authorization: `Bearer ${token.value}` },
      });
      auth.setUser(response.user);
    } catch {
      auth.logout();
    }
  }
});
