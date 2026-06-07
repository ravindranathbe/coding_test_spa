import type { User } from '~/types/auth';

export default defineNuxtPlugin(async (nuxtApp) => {
  const token = useCookie<string | null>('token');
  const user = useState<User | null>('user', () => null);

  if (token.value) {
    try {
      const api = useApi();
      const response: { user: User } = await api('/me', {
        headers: { Authorization: `Bearer ${token.value}` },
      });
      user.value = response.user;
    } catch {
      token.value = null;
      user.value = null;
    }
  }
});
