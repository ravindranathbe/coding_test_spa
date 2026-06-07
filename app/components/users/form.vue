<script setup lang="ts">
import { useForm, useField, Form, Field } from 'vee-validate';
import * as yup from 'yup';
import { USER_ROLES } from '~/constants/user';
import { useSnackbarStore } from '~/stores/snackbar';

const userStore = useUserStore();
const snackbar = useSnackbarStore();

const schema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().required('Email is required').email('Email is invalid'),
  role: yup.string().required('Role is required'),
  password: yup
    .string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
  password_confirmation: yup
    .string()
    .required('Confirm Password is required')
    .oneOf([yup.ref('password')], 'Passwords must match'),
});

const showCreateUserDialog = ref(false);
const loading = ref(false);

const { defineField, handleSubmit, errors } = useForm({
  validationSchema: schema,
});

const [name] = defineField('name');
const [email] = defineField('email');
const [role] = defineField('role');
const [password] = defineField('password');
const [password_confirmation] = defineField('password_confirmation');

const resetForm = () => {
  name.value = '';
  email.value = '';
  role.value = '';
  password.value = '';
  password_confirmation.value = '';
};

const submitForm = handleSubmit(async () => {
  loading.value = true;
  try {
    await userStore.createUser({
      name: name.value,
      email: email.value,
      role: role.value,
      password: password.value,
    });

    snackbar.showSnackbar('User created successfully');
    showCreateUserDialog.value = false;
    resetForm();
  } catch (error) {
    const err = error as any;
    snackbar.showSnackbar(
      err.data?.message ?? 'Failed to create user',
      'error'
    );
  } finally {
    loading.value = false;
  }
});

const showPopupForm = () => {
  showCreateUserDialog.value = true;
};
</script>

<template>
  <!-- Add User Button -->
  <v-btn color="primary" @click="showPopupForm"> Add User </v-btn>

  <!-- Dialog -->
  <v-dialog v-model="showCreateUserDialog" max-width="700" persistent>
    <v-card class="pa-4">
      <v-card-title>Add User</v-card-title>

      <v-card-text>
        <v-form>
          <v-text-field
            v-model="name"
            label="User Name"
            type="text"
            density="compact"
          />

          <div class="text-red text-caption mb-2">{{ errors.name }}</div>

          <v-text-field
            v-model="email"
            label="Email"
            type="email"
            density="compact"
          />

          <div class="text-red text-caption mb-2">{{ errors.email }}</div>

          <v-select
            v-model="role"
            label="Role"
            :items="USER_ROLES"
            density="compact"
          />

          <div class="text-red text-caption mb-2">{{ errors.role }}</div>

          <v-text-field
            v-model="password"
            label="Password"
            type="password"
            density="compact"
          />

          <div class="text-red text-caption mb-2">
            {{ errors.password }}
          </div>

          <v-text-field
            v-model="password_confirmation"
            label="Confirm Password"
            type="password"
            density="compact"
          />

          <div class="text-red text-caption mb-2">
            {{ errors.password_confirmation }}
          </div>
        </v-form>
      </v-card-text>

      <v-card-actions>
        <v-spacer />

        <v-btn
          variant="text"
          @click="showCreateUserDialog = false"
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
