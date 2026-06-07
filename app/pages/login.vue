<script setup>
definePageMeta({
  layout: 'auth',
  middleware: ['guest'],
});
</script>

<template>
  <v-card>
    <v-card-title class="text-h5 text-center py-6"> Login </v-card-title>
    <v-card-text>
      <LoginForm />
    </v-card-text>
  </v-card>
</template>
