import type { User } from '~/types/auth';
import { defineStore } from 'pinia';
import _ from 'lodash';

export const useAuthStore = defineStore('auth', () => {
  const token = useCookie<string | null>('token');
  const user = useState<User | null>('user', () => null);

  const isAuthenticated = computed(() => !!token.value);

  // const getUserName = computed(() => _.get(user.value, 'user.name', 'Guest'));
  const getUserName = computed(() => user.value?.name ?? 'Guest');

  const login = async (email: string, password: string) => {
    const api = useApi();

    try {
      const response: { token: string; user: User } = await api('/login', {
        method: 'POST',
        body: { email, password },
      });

      token.value = response.token;
      user.value = response.user;

      return response;
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    const api = useApi();
    token.value = null;
    user.value = null;

    try {
      const response: { token: string; user: User } = await api('/logout', {
        method: 'POST',
      });

      return response;
    } catch (error) {
      throw error;
    }
  };

  return {
    token,
    user,
    isAuthenticated,
    getUserName,
    login,
    logout,
  };
});
