<script lang="ts" setup>
import { canCreateTasks } from '~/utils/permission';

const userStore = useUserStore();
const projectStore = useProjectStore();
definePageMeta({
  layout: 'home',
  middleware: ['auth'],
});

onMounted(async () => {
  await Promise.all([
    userStore.fetchUsers({
      'filter[role]': 'Employee',
      paginate: false,
    }),
    projectStore.fetchProjects({
      paginate: false,
    }),
  ]);
});
</script>

<template>
  <div>
    <div class="d-flex justify-space-between align-center mb-4">
      <h1>Tasks</h1>
      <TasksForm v-if="canCreateTasks()" />
    </div>

    <TasksDataTable />
  </div>
</template>
