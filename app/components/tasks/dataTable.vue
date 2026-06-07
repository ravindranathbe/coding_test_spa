<script lang="ts" setup>
import dayjs from 'dayjs';
import { formatEstimatedHours } from '~/utils/time';

const taskStore = useTaskStore();

const headers = [
  { title: 'Name', key: 'name' },
  { title: 'Priority', key: 'priority', sortable: false },
  { title: 'Status', key: 'status', sortable: false },
  { title: 'Deadline', key: 'deadline', sortable: false },
  { title: 'Assigned Employee', key: 'assigned_employee', sortable: false },
  { title: 'Assigned Project', key: 'assigned_project', sortable: false },
  { title: 'Estimated Hours', key: 'estimated_hours', sortable: false },
  { title: 'Actions', key: 'actions', sortable: false },
];
const tasks = computed(() => taskStore.tasks);
const paginationMeta = computed(() => taskStore.taskPaginationMeta);

const handlePageChange = async (options: any) => {
  await taskStore.fetchTasks({
    include: 'employee,project',
    page: options.page,
    per_page: options.itemsPerPage,
  });
};

onMounted(async () => {
  await taskStore.fetchTasks({
    include: 'employee,project',
  });
});
</script>

<template>
  <v-data-table-server
    :headers="headers"
    :items="tasks"
    :items-per-page-options="[3, 5, 10, 20, 30, 50]"
    @update:options="handlePageChange"
    :page="paginationMeta?.current_page"
    :items-per-page="paginationMeta?.per_page"
    :items-length="paginationMeta?.total ?? 0"
  >
    <template #item.deadline="{ item }">
      {{ dayjs(item.deadline).format('MMMM D, YYYY') }}
    </template>
    <template #item.assigned_employee="{ item }">
      {{ item.employee?.name }}
    </template>
    <template #item.assigned_project="{ item }">
      {{ item.project?.name }}
    </template>
    <template #item.estimated_hours="{ item }">
      {{ formatEstimatedHours(item.estimated_hours) }}
    </template>
  </v-data-table-server>
</template>
