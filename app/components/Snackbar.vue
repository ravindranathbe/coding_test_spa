<script setup lang="ts">
import { useSnackbarStore } from '~/stores/snackbar';
const snackbar = useSnackbarStore();
</script>

<template>
  <v-snackbar
    :color="snackbar.snackbar.color"
    variant="tonal"
    contained
    v-model="snackbar.snackbar.show"
    :timeout="snackbar.snackbar.timeout"
    location="bottom center"
    class="mb-16"
    style="position: fixed !important"
  >
    {{ snackbar.snackbar.message }}
    <template #actions>
      <v-btn
        text
        @click="snackbar.hideSnackbar"
        color="white"
        variant="tonal"
        class="rounded-pill"
      >
        Close
      </v-btn>
    </template>
  </v-snackbar>
</template>
