<script setup lang="ts">
import { useForm } from 'vee-validate';
import * as yup from 'yup';
import { useSnackbarStore } from '~/stores/snackbar';
const snackbar = useSnackbarStore();
const config = useRuntimeConfig();

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().required('Password is required'),
});

const { defineField, handleSubmit, errors } = useForm({
  validationSchema: schema,
});

const [email] = defineField('email');
const [password] = defineField('password');

const submit = handleSubmit(async () => {
  try {
    await authStore.login(email.value, password.value);
    navigateTo('/');
  } catch (error) {
    const err = error as any;
    snackbar.showSnackbar(err.data?.message ?? 'Login failed', 'error');
  }
});

// const email = ref('');
// const password = ref('');
const router = useRouter();
const authStore = useAuthStore();

const login = () => {};
</script>

<template>
  <form @submit.prevent="submit">
    <div>
      <v-text-field
        label="Email"
        type="email"
        v-model="email"
        prepend-inner-icon="mdi-email"
        variant="outlined"
        density="comfortable"
      ></v-text-field>
      <div class="text-red text-caption mb-2">{{ errors.email }}</div>

      <v-text-field
        label="Password"
        type="password"
        v-model="password"
        prepend-inner-icon="mdi-lock"
        variant="outlined"
        density="comfortable"
      ></v-text-field>
      <div class="text-red text-caption mb-2">{{ errors.password }}</div>
      <v-btn color="primary" type="submit" block>Login</v-btn>
    </div>
  </form>
</template>
