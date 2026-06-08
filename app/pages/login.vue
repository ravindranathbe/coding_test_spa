<script setup>
definePageMeta({
  layout: 'auth',
  middleware: ['guest'],
});
</script>

<template>
  <v-row class="h-screen d-flex justify-center align-center">
    <v-col cols="12">
      <v-card elevation="8">
        <v-card-title class="text-h5 text-center py-6"> Login </v-card-title>
        <v-card-text>
          <LoginForm />
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>
