<script setup>
import Counter from '~/components/Counter.vue'
const counterStore = useCounterStore()
</script>

<template>
  <Counter />

  {{ counterStore.getCount }}
</template>