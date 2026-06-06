<script setup lang="ts"></script>

<template>
  <v-app>
    <v-container fluid class="fill-height">
      <v-row align="center" justify="center">
        <v-col cols="12" sm="8" md="6" lg="4">
          <slot />
        </v-col>
      </v-row>
    </v-container>
    <Snackbar />
  </v-app>
</template>
