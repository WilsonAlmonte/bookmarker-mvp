<script setup lang="ts">
import LeagueItem from '@/components/LeagueItem.vue'
import { type League } from '@/core/entities/league.entity'

withDefaults(
  defineProps<{
    leagues: League[]
    loading?: boolean
    error?: string
  }>(),
  {
    loading: false,
    error: '',
  },
)
</script>
<template>
  <section class="mt-8">
    <h2 class="text-2xl mb-4">Leagues</h2>
    <p v-if="loading" class="text-gray-500">Loading leagues...</p>
    <p v-else-if="error" class="text-red-600">{{ error }}</p>
    <ul v-else-if="leagues.length" class="grid grid-cols-3 gap-5">
      <li v-for="league in leagues" :key="league.idLeague">
        <LeagueItem :league="league" />
      </li>
    </ul>
    <p v-else class="text-gray-500">No leagues found.</p>
  </section>
</template>
