<script lang="ts" setup>
import _ from 'lodash';

const userStore = useUserStore();

const headers = [
  { title: 'Name', key: 'name' },
  { title: 'Email', key: 'email', sortable: false },
  { title: 'Role', key: 'role', sortable: false },
  { title: 'Actions', key: 'actions', sortable: false },
];
const users = computed(() => userStore.users);
const paginationMeta = computed(() => userStore.userPaginationMeta);

const handlePageChange = async (options: any) => {
  await userStore.fetchUsers({
    page: options.page,
    per_page: options.itemsPerPage,
  });
};

onMounted(async () => {
  await userStore.fetchUsers();
});
</script>

<template>
  <v-data-table-server
    :headers="headers"
    :items="users"
    :items-per-page-options="[3, 5, 10, 20, 30, 50]"
    @update:options="handlePageChange"
    :page="paginationMeta?.current_page"
    :items-per-page="paginationMeta?.per_page"
    :items-length="paginationMeta?.total ?? 0"
  >
    <template #item.role="{ item }">
      {{ _.get(item, 'roles[0]') }}
    </template>
  </v-data-table-server>
</template>
