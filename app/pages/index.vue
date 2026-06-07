<script setup lang="ts">
import _ from 'lodash';
const authStore = useAuthStore();

definePageMeta({
  layout: 'home',
  middleware: ['auth'],
});
</script>

<template>
  <div>
    <h1>Home</h1>
  </div>
</template>
