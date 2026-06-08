<script lang="ts" setup>
import dayjs from 'dayjs';
import { formatEstimatedHours } from '~/utils/time';
import type { Task } from '~/types/task';

const authStore = useAuthStore();
const taskStore = useTaskStore();

const logTask = ref<Task | null>(null);
const showLogWorkDialog = ref(false);
const showViewLogsDialog = ref(false);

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
    ...(authStore.isEmployee && {
      'filter[assigned_employee_id]': authStore.user?.id,
    }),
    ...(authStore.isProjectManager && {
      'filter[assigned_project_manager_id]': authStore.user?.id,
    }),
  });
};

const logWork = (task: Task) => {
  logTask.value = task;
  showLogWorkDialog.value = true;
};

const closeLogWorkDialog = () => {
  showLogWorkDialog.value = false;
  logTask.value = null;
};

const viewLogs = (task: Task) => {
  logTask.value = task;
  showViewLogsDialog.value = true;
};

const closeViewLogsDialog = () => {
  showViewLogsDialog.value = false;
  logTask.value = null;
};

onMounted(async () => {
  await taskStore.fetchTasks({
    include: 'employee,project',
    ...(authStore.isEmployee && {
      'filter[assigned_employee_id]': authStore.user?.id,
    }),
    ...(authStore.isProjectManager && {
      'filter[assigned_project_manager_id]': authStore.user?.id,
    }),
  });
});
</script>

<template>
  <TasksLogForm
    :task="logTask"
    :show-log-work-dialog="showLogWorkDialog"
    @close="closeLogWorkDialog"
  />

  <TasksLogDataTable
    :task="logTask"
    :show-log-work-dialog="showViewLogsDialog"
    @close="closeViewLogsDialog"
  />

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
    <template #item.actions="{ item }">
      <v-btn
        icon
        size="small"
        title="Log work"
        color="primary"
        @click="logWork(item)"
        v-if="authStore.isEmployee"
        class="me-2"
      >
        <v-icon>mdi-clock-outline</v-icon>
      </v-btn>

      <v-btn
        icon
        size="small"
        title="View logs"
        color="primary"
        @click="viewLogs(item)"
      >
        <v-icon>mdi-eye-outline</v-icon>
      </v-btn>
    </template>
  </v-data-table-server>
</template>
