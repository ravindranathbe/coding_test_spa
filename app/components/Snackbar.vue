<script setup lang="ts">
import { useSnackbarStore } from '~/stores/snackbar';
const snackbar = useSnackbarStore();
const modelValue = computed(() => snackbar.snackbar.show);
</script>

<template>
  <v-snackbar
    :color="snackbar.snackbar.color"
    variant="tonal"
    contained
    v-model="modelValue"
    :timeout="snackbar.snackbar.timeout"
    location="bottom center"
    class="mb-16"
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
