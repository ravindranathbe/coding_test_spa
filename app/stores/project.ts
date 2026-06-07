import type { Project, ProjectPaginationMeta } from '~/types/project';

export const useProjectStore = defineStore('project', () => {
  const projects = ref<Project[]>([]);
  const projectPaginationMeta = ref<ProjectPaginationMeta | null>(null);

  const fetchProjects = async (params = {}) => {
    const api = useApi();
    try {
      const response: {
        data: Project[];
        meta: ProjectPaginationMeta;
        links: Object;
      } = await api('/projects', {
        method: 'GET',
        query: params,
      });
      projects.value = response.data;
      projectPaginationMeta.value = response.meta;
    } catch (error) {
      throw error;
    }
  };

  const createProject = async (params = {}) => {
    const api = useApi();
    try {
      const response: {
        data: Project;
      } = await api('/projects', {
        method: 'POST',
        body: params,
      });
      projects.value.unshift(response.data);
    } catch (error) {
      throw error;
    }
  };

  return {
    projects,
    fetchProjects,
    projectPaginationMeta,
    createProject,
  };
});
