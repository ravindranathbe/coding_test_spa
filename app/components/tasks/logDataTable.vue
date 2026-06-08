<script lang="ts" setup>
import type { Task } from '~/types/task';

const workLogStore = useWorkLogStore();

const props = defineProps<{
  task: Task | null;
  showLogWorkDialog: boolean;
}>();

const emit = defineEmits(['close']);

const headers = [
  { title: 'User', key: 'user' },
  { title: 'Note', key: 'note' },
];

const workLogs = computed(() => workLogStore.workLogs);

watch(
  () => props.showLogWorkDialog,
  async (newValue) => {
    if (newValue) {
      await workLogStore.fetchWorkLogs({
        'filter[task_id]': props.task?.id,
        include: 'project,user,task,notes.user',
        paginate: false,
      });
    }
  }
);
</script>

<template>
  <v-dialog v-model="props.showLogWorkDialog" max-width="700" persistent>
    <v-card class="pa-4">
      <v-card-title>Work Logs for Task {{ props.task?.name }}</v-card-title>

      <v-card-text>
        <v-data-table :headers="headers" :items="workLogs">
          <template #item.user="{ item }">
            {{ item.user?.name }}
          </template>
          <template #item.note="{ item }">
            {{ item.notes?.map((note) => note.note).join(', ') }}
          </template>
        </v-data-table>
      </v-card-text>

      <v-card-actions>
        <v-spacer />

        <v-btn variant="text" @click="emit('close')" elevation="2">
          Close
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
