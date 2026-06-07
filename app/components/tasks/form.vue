<script setup lang="ts">
import { useForm, useField, Form, Field } from 'vee-validate';
import * as yup from 'yup';
import { TASK_STATUS, TASK_PRIORITY } from '~/constants/task';
import { useSnackbarStore } from '~/stores/snackbar';
import { decimalHoursToTime } from '~/utils/time';

const userStore = useUserStore();
const taskStore = useTaskStore();
const projectStore = useProjectStore();
const snackbar = useSnackbarStore();

const schema = yup.object({
  name: yup.string().required('Name is required'),
  priority: yup.string().required('Priority is required'),
  status: yup.string().required('Status is required'),
});

const showCreateTaskDialog = ref(false);
const loading = ref(false);

const users = computed(() => userStore.users);
const projects = computed(() => projectStore.projects);

const { defineField, handleSubmit, errors } = useForm({
  validationSchema: schema,
});

const [name] = defineField('name');
const [description] = defineField('description');
const [priority] = defineField('priority');
const [status] = defineField('status');
const [deadline] = defineField('deadline');
const [estimated_hours] = defineField('estimated_hours');
const [assigned_employee_id] = defineField('assigned_employee_id');
const [assigned_project_id] = defineField('assigned_project_id');

const resetForm = () => {
  name.value = '';
  description.value = '';
  priority.value = '';
  status.value = '';
  deadline.value = '';
  estimated_hours.value = '';
  assigned_employee_id.value = '';
  assigned_project_id.value = '';
};

const submitForm = handleSubmit(async () => {
  loading.value = true;
  try {
    await taskStore.createTask({
      name: name.value,
      description: description.value,
      priority: priority.value,
      status: status.value,
      deadline: deadline.value,
      estimated_hours: decimalHoursToTime(estimated_hours.value),
      assigned_employee_id: assigned_employee_id.value,
      assigned_project_id: assigned_project_id.value,
      include: 'project,employee,createdBy',
    });

    snackbar.showSnackbar('Task created successfully');
    showCreateTaskDialog.value = false;
    resetForm();
  } catch (error) {
    const err = error as any;
    snackbar.showSnackbar(
      err.data?.message ?? 'Failed to create task',
      'error'
    );
  } finally {
    loading.value = false;
  }
});

const showPopupForm = () => {
  showCreateTaskDialog.value = true;
};
</script>

<template>
  <!-- Add Task Button -->
  <v-btn color="primary" @click="showPopupForm"> Add Task </v-btn>

  <!-- Dialog -->
  <v-dialog v-model="showCreateTaskDialog" max-width="700" persistent>
    <v-card class="pa-4">
      <v-card-title>Add Task</v-card-title>

      <v-card-text>
        <v-form>
          <v-text-field
            v-model="name"
            label="Task Name"
            type="text"
            density="compact"
          />

          <div class="text-red text-caption mb-2">{{ errors.name }}</div>

          <v-textarea v-model="description" label="Description" type="text" />

          <div class="text-red text-caption mb-2">
            {{ errors.description }}
          </div>

          <v-select
            v-model="priority"
            label="Priority"
            :items="TASK_PRIORITY"
            density="compact"
          />

          <div class="text-red text-caption mb-2">{{ errors.priority }}</div>

          <v-select
            v-model="status"
            label="Status"
            :items="TASK_STATUS"
            density="compact"
          />

          <div class="text-red text-caption mb-2">{{ errors.status }}</div>

          <v-text-field
            v-model="deadline"
            label="Deadline"
            type="date"
            density="compact"
          />

          <div class="text-red text-caption mb-2">
            {{ errors.deadline }}
          </div>

          <v-text-field
            v-model="estimated_hours"
            type="number"
            density="compact"
            step="0.5"
            suffix="hrs"
            label="Estimated Hours"
          />

          <div class="text-red text-caption mb-2">
            {{ errors.estimated_hours }}
          </div>

          <v-select
            v-model="assigned_employee_id"
            :items="users"
            item-value="id"
            item-title="name"
            label="Assigned Employee"
            density="compact"
          ></v-select>

          <div class="text-red text-caption mb-2">
            {{ errors.assigned_employee_id }}
          </div>

          <v-select
            v-model="assigned_project_id"
            :items="projects"
            item-value="id"
            item-title="name"
            label="Assigned Project"
            density="compact"
          ></v-select>
        </v-form>
      </v-card-text>

      <v-card-actions>
        <v-spacer />

        <v-btn
          variant="text"
          @click="showCreateTaskDialog = false"
          elevation="2"
        >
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
