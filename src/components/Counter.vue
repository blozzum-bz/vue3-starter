<script setup lang="ts">
import { ref } from 'vue'
const n = ref(0)
</script>
<template>
  <button @click="n++">Count: {{ n }}</button>
</template>
