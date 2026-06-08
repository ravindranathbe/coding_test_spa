<script lang="ts" setup>
import dayjs from 'dayjs';
const authStore = useAuthStore();
const projectStore = useProjectStore();

const headers = [
  { title: 'Name', key: 'name' },
  { title: 'Start date', key: 'start_date', sortable: false },
  { title: 'End date', key: 'end_date', sortable: false },
  { title: 'Status', key: 'status', sortable: false },
  { title: 'Project Manager', key: 'project_manager', sortable: false },
  { title: 'Actions', key: 'actions', sortable: false },
];
const projects = computed(() => projectStore.projects);
const paginationMeta = computed(() => projectStore.projectPaginationMeta);

const handlePageChange = async (options: any) => {
  await projectStore.fetchProjects({
    include: 'projectManager',
    page: options.page,
    per_page: options.itemsPerPage,
    ...(authStore.isProjectManager && {
      'filter[assigned_project_manager_id]': authStore.user?.id,
    }),
  });
};

onMounted(async () => {
  await projectStore.fetchProjects({
    include: 'projectManager',
    ...(authStore.isProjectManager && {
      'filter[assigned_project_manager_id]': authStore.user?.id,
    }),
  });
});
</script>

<template>
  <v-data-table-server
    :headers="headers"
    :items="projects"
    :items-per-page-options="[3, 5, 10, 20, 30, 50]"
    @update:options="handlePageChange"
    :page="paginationMeta?.current_page"
    :items-per-page="paginationMeta?.per_page"
    :items-length="paginationMeta?.total ?? 0"
  >
    <template #item.start_date="{ item }">
      {{ dayjs(item.start_date).format('MMMM D, YYYY') }}
    </template>
    <template #item.end_date="{ item }">
      {{ dayjs(item.end_date).format('MMMM D, YYYY') }}
    </template>
    <template #item.project_manager="{ item }">
      {{ item.project_manager?.name }}
    </template>
  </v-data-table-server>
</template>
