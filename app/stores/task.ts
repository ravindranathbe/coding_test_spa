import type { Task, TaskPaginationMeta } from '~/types/task';

export const useTaskStore = defineStore('task', () => {
  const tasks = ref<Task[]>([]);
  const taskPaginationMeta = ref<TaskPaginationMeta | null>(null);

  const fetchTasks = async (params = {}) => {
    const api = useApi();
    try {
      const response: {
        data: Task[];
        meta: TaskPaginationMeta;
        links: Object;
      } = await api('/tasks', {
        method: 'GET',
        query: params,
      });
      tasks.value = response.data;
      taskPaginationMeta.value = response.meta;
    } catch (error) {
      throw error;
    }
  };

  const createTask = async (params = {}) => {
    const api = useApi();
    try {
      const response: {
        data: Task;
      } = await api('/tasks', {
        method: 'POST',
        body: params,
      });
      tasks.value.unshift(response.data);
    } catch (error) {
      throw error;
    }
  };

  return {
    tasks,
    fetchTasks,
    taskPaginationMeta,
    createTask,
  };
});
