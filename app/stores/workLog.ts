import type { WorkLog, WorkLogPaginationMeta } from '~/types/workLog';

export const useWorkLogStore = defineStore('workLog', () => {
  const workLogs = ref<WorkLog[]>([]);
  const workLogPaginationMeta = ref<WorkLogPaginationMeta | null>(null);

  const fetchWorkLogs = async (params = {}) => {
    const api = useApi();
    try {
      const response: {
        data: WorkLog[];
        meta: WorkLogPaginationMeta;
        links: Object;
      } = await api('/work-logs', {
        method: 'GET',
        query: params,
      });
      workLogs.value = response.data;
      workLogPaginationMeta.value = response.meta;
    } catch (error) {
      throw error;
    }
  };

  const createWorkLog = async (params = {}) => {
    const api = useApi();
    try {
      const response: {
        data: WorkLog;
      } = await api('/work-logs', {
        method: 'POST',
        body: params,
      });
      workLogs.value.unshift(response.data);
    } catch (error) {
      throw error;
    }
  };

  return {
    workLogs,
    fetchWorkLogs,
    workLogPaginationMeta,
    createWorkLog,
  };
});
