<script setup>
const counterStore = useCounterStore()
</script>

<template>
  <div>
    <v-btn @click="counterStore.decrement">
      -
    </v-btn>

    <span class="mx-4">
      {{ counterStore.count }}
    </span>

    <v-btn @click="counterStore.increment">
      +
    </v-btn>
  </div>
</template>