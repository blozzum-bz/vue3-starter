<script setup lang="ts">
import { useProducts } from '@/composables/useProducts'
import { useUserStore } from '@/stores/user'
const { data, isLoading, error, refetch } = useProducts()
const user = useUserStore()
</script>

<template>
  <div>
    <header>
      <h2>Products</h2>
      <button @click="refetch">Refresh</button>
      <span v-if="user.isLoggedIn">Hello, {{ user.name }}</span>
    </header>

    <p v-if="isLoading">Loading…</p>
    <p v-else-if="error">Failed to load.</p>

    <ul v-else>
      <li v-for="p in data" :key="p.id">
        {{ p.title }} — {{ p.price }}
      </li>
    </ul>
  </div>
</template>
