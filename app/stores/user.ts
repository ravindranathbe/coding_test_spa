import type { User, UserPaginationMeta } from '~/types/auth';

export const useUserStore = defineStore('user', () => {
  const users = ref<User[]>([]);
  const userPaginationMeta = ref<UserPaginationMeta | null>(null);

  const fetchUsers = async (params = {}) => {
    const api = useApi();
    try {
      const response: {
        data: User[];
        meta: UserPaginationMeta;
        links: Object;
      } = await api('/users', {
        method: 'GET',
        query: params,
      });
      users.value = response.data;
      userPaginationMeta.value = response.meta;
    } catch (error) {
      throw error;
    }
  };

  const createUser = async (params = {}) => {
    const api = useApi();
    try {
      const response: {
        data: User;
      } = await api('/users', {
        method: 'POST',
        body: params,
      });
      users.value.unshift(response.data);
    } catch (error) {
      throw error;
    }
  };

  return {
    users,
    fetchUsers,
    userPaginationMeta,
    createUser,
  };
});
