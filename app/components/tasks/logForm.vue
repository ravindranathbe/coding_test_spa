<script setup lang="ts">
import { useForm, useField } from 'vee-validate';
import * as yup from 'yup';
import { useSnackbarStore } from '~/stores/snackbar';
import { decimalHoursToTime } from '~/utils/time';
import type { Task } from '~/types/task';

const snackbar = useSnackbarStore();
const workLogStore = useWorkLogStore();

const props = defineProps<{
  task: Task | null;
  showLogWorkDialog: boolean;
}>();

const emit = defineEmits(['close']);

const schema = yup.object({
  note: yup.string().required('Note is required'),
  hours_worked: yup.number().required('Hours worked is required'),
});

const loading = ref(false);

const { defineField, handleSubmit, errors } = useForm({
  validationSchema: schema,
});

const [note] = defineField('note');
const [hours_worked] = defineField('hours_worked');

const resetForm = () => {
  note.value = '';
  hours_worked.value = '';
};

const submitForm = handleSubmit(async () => {
  loading.value = true;
  try {
    await workLogStore.createWorkLog({
      project_id: props.task?.project.id,
      task_id: props.task?.id,
      note: note.value,
      hours_worked: decimalHoursToTime(hours_worked.value),
    });

    snackbar.showSnackbar('Work logged successfully');
    emit('close');
    resetForm();
  } catch (error) {
    const err = error as any;
    snackbar.showSnackbar(err.data?.message ?? 'Failed to log work', 'error');
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <!-- Dialog -->
  <v-dialog v-model="props.showLogWorkDialog" max-width="700" persistent>
    <v-card class="pa-4">
      <v-card-title>Log Work for Task {{ props.task?.name }}</v-card-title>

      <v-card-text>
        <v-form>
          <v-textarea v-model="note" label="Note" type="text" />

          <div class="text-red text-caption mb-2">{{ errors.note }}</div>

          <v-text-field
            v-model="hours_worked"
            label="Hours Worked"
            type="number"
            density="compact"
            step="0.5"
            suffix="hrs"
          />

          <div class="text-red text-caption mb-2">
            {{ errors.hours_worked }}
          </div>
        </v-form>
      </v-card-text>

      <v-card-actions>
        <v-spacer />

        <v-btn variant="text" @click="emit('close')" elevation="2">
          Cancel
        </v-btn>

        <v-btn
          color="primary"
          @click="submitForm"
          :loading="loading"
          elevation="2"
          variant="flat"
        >
          Save
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
