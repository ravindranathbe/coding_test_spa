import { defineStore } from 'pinia';

interface User {
  id: number;
  name: string;
  email: string;
  roles: string[];
  permission: string[];
}

export const useAuthStore = defineStore('auth', () => {
  const token = useCookie<string | null>('token');
  const user = ref<User | null>(null);

  const isAuthenticated = computed(() => !!token.value);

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
    login,
    logout,
  };
});
