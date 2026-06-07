<script lang="ts" setup>
definePageMeta({
  layout: 'home',
  middleware: ['auth'],
});
</script>

<template>
  <div>
    <div class="d-flex justify-space-between align-center mb-4">
      <h1>Users</h1>
      <UsersForm />
    </div>

    <UsersDataTable />
  </div>
</template>
