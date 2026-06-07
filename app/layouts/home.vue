<script setup lang="ts">
const authStore = useAuthStore();
const snackbar = useSnackbarStore();

const mounted = ref(false);

const logout = async () => {
  try {
    await authStore.logout();
    navigateTo('/login');
  } catch (error) {
    const err = error as any;
    snackbar.showSnackbar(err.data?.message ?? 'Logout failed', 'error');
  }
};
onMounted(() => {
  mounted.value = true;
});
</script>

<template>
  <v-app>
    <v-app-bar app color="primary">
      <v-toolbar-title>Coding Test</v-toolbar-title>
      <v-spacer />

      <v-btn text>{{ authStore.getUserName }}</v-btn>

      <v-btn text @click="logout">Logout</v-btn>
    </v-app-bar>

    <v-navigation-drawer v-if="mounted">
      <v-list nav>
        <v-list-item title="Dashboard" link to="/"></v-list-item>
        <v-list-item title="Projects" link to="/projects"></v-list-item>
        <v-list-item title="Tasks" link to="/tasks"></v-list-item>
        <v-list-item title="Users" link to="/users"></v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main>
      <v-container fluid class="fill-height">
        <v-row>
          <v-col cols="12" sm="12" md="12" lg="12">
            <slot />
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>

  <Snackbar />
</template>
