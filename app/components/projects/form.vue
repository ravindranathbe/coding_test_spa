<script setup lang="ts">
import { useForm, useField, Form, Field } from 'vee-validate';
import * as yup from 'yup';
import { PROJECT_STATUS } from '~/constants/project';
import { useSnackbarStore } from '~/stores/snackbar';

const userStore = useUserStore();
const projectStore = useProjectStore();
const snackbar = useSnackbarStore();

type SchemaObject = {
  name: any;
  assigned_project_manager_id?: any;
  start_date: any;
  end_date: any;
  status: any;
};

const schemaObject: SchemaObject = {
  name: yup.string().required('Name is required'),
  assigned_project_manager_id: yup.number().nullable(),
  start_date: yup.date().required('Start date is required'),
  end_date: yup
    .date()
    .required('End date is required')
    .min(yup.ref('start_date'), 'End date must be after start date'),
  status: yup.string().required('Status is required'),
};

const schema = yup.object(schemaObject);

const showCreateProjectDialog = ref(false);
const loading = ref(false);

const users = computed(() => userStore.users);

const { defineField, handleSubmit, errors } = useForm({
  validationSchema: schema,
});

const [name] = defineField('name');
const [description] = defineField('description');
const [start_date] = defineField('start_date');
const [end_date] = defineField('end_date');
const [status] = defineField('status');
const [assigned_project_manager_id] = defineField(
  'assigned_project_manager_id'
);

const resetForm = () => {
  name.value = '';
  description.value = '';
  start_date.value = '';
  end_date.value = '';
  status.value = '';
  assigned_project_manager_id.value = '';
};

const submitForm = handleSubmit(async () => {
  loading.value = true;
  try {
    await projectStore.createProject({
      name: name.value,
      description: description.value,
      start_date: start_date.value,
      end_date: end_date.value,
      status: status.value,
      assigned_project_manager_id: assigned_project_manager_id.value,
      include: 'projectManager',
    });

    snackbar.showSnackbar('Project created successfully');
    showCreateProjectDialog.value = false;
    resetForm();
  } catch (error) {
    const err = error as any;
    snackbar.showSnackbar(
      err.data?.message ?? 'Failed to create project',
      'error'
    );
  } finally {
    loading.value = false;
  }
});

const showPopupForm = () => {
  showCreateProjectDialog.value = true;
};
</script>

<template>
  <!-- Add Project Button -->
  <v-btn color="primary" @click="showPopupForm"> Add Project </v-btn>

  <!-- Dialog -->
  <v-dialog v-model="showCreateProjectDialog" max-width="700" persistent>
    <v-card class="pa-4">
      <v-card-title>Add Project</v-card-title>

      <v-card-text>
        <v-form>
          <v-text-field
            v-model="name"
            label="Project Name"
            type="text"
            density="compact"
          />

          <div class="text-red text-caption mb-2">{{ errors.name }}</div>

          <v-textarea v-model="description" label="Description" type="text" />

          <div class="text-red text-caption mb-2">
            {{ errors.description }}
          </div>

          <v-text-field
            v-model="start_date"
            label="Start Date"
            type="date"
            density="compact"
          />

          <div class="text-red text-caption mb-2">
            {{ errors.start_date }}
          </div>

          <v-text-field
            v-model="end_date"
            label="End Date"
            type="date"
            density="compact"
          />

          <div class="text-red text-caption mb-2">
            {{ errors.end_date }}
          </div>

          <v-select
            v-model="status"
            label="Status"
            :items="PROJECT_STATUS"
            density="compact"
          />

          <div class="text-red text-caption mb-2">
            {{ errors.status }}
          </div>

          <v-select
            v-model="assigned_project_manager_id"
            :items="users"
            item-value="id"
            item-title="name"
            label="Project Manager"
            density="compact"
          ></v-select>
        </v-form>
      </v-card-text>

      <v-card-actions>
        <v-spacer />

        <v-btn
          variant="text"
          @click="showCreateProjectDialog = false"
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
