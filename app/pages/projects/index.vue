<script lang="ts" setup>
import { canCreateProjects } from '~/utils/permission';

const userStore = useUserStore();
definePageMeta({
  layout: 'home',
  middleware: ['auth'],
});

onMounted(async () => {
  await userStore.fetchUsers({
    'filter[role]': 'Project Manager',
    paginate: false,
  });
});
</script>

<template>
  <div>
    <div class="d-flex justify-space-between align-center mb-4">
      <h1>Projects</h1>
      <ProjectsForm v-if="canCreateProjects()" />
    </div>

    <ProjectsDataTable />
  </div>
</template>
