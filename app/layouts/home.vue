<script setup lang="ts">
const authStore = useAuthStore();
const snackbar = useSnackbarStore();

const logout = async () => {
  try {
    await authStore.logout();
    navigateTo('/login');
  } catch (error) {
    const err = error as any;
    snackbar.showSnackbar(err.data?.message ?? 'Logout failed', 'error');
  }
};
</script>

<template>
  <v-app>
    <v-app-bar app color="primary">
      <v-toolbar-title>Coding Test</v-toolbar-title>
      <v-spacer />

      <v-btn text>{{ authStore.getUserName }}</v-btn>

      <v-btn text @click="logout">Logout</v-btn>
    </v-app-bar>
    <v-main>
      <v-container fluid class="fill-height">
        <v-row align="center" justify="center">
          <v-col cols="12" sm="8" md="6" lg="4">
            <slot />
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>
