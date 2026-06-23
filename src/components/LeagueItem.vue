<script setup lang="ts">
import { type League } from '@/core/entities/league.entity'
import { useSeasons } from '@/composables/useSeasons'
import { ref } from 'vue'

const props = defineProps<{
  league: League
}>()

const DEFAULT_BADGE = '/default-badge.svg'

const { seasons, seasonsLoading, errorMessage, fetchSeasons } = useSeasons()
const open = ref(false)

async function toggle() {
  open.value = !open.value
  if (open.value && !seasons.value.length) {
    await fetchSeasons(props.league.idLeague)
  }
}

function onBadgeError(event: Event) {
  ;(event.target as HTMLImageElement).src = DEFAULT_BADGE
}
</script>
<template>
  <div
    class="h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm cursor-pointer"
    @click="toggle"
  >
    <p class="text-lg font-semibold text-gray-900">{{ league.strLeague }}</p>
    <p class="mt-1 text-sm text-blue-600">{{ league.strSport }}</p>
    <p class="mt-2 text-sm text-gray-500">{{ league.strLeagueAlternate }}</p>
    <div v-if="open" class="mt-4">
      <p v-if="seasonsLoading" class="text-sm text-gray-400">Loading badges...</p>
      <p v-else-if="errorMessage" class="text-sm text-red-600">{{ errorMessage }}</p>
      <div v-else-if="seasons.length" class="grid grid-cols-3 gap-3">
        <div
          v-for="season in seasons"
          :key="season.strSeason"
          class="flex flex-col items-center gap-1"
        >
          <img
            :src="season.strBadge || DEFAULT_BADGE"
            :alt="season.strSeason"
            class="h-16 w-16 object-contain"
            @error="onBadgeError"
          />
          <span class="text-xs text-gray-500">{{ season.strSeason }}</span>
        </div>
      </div>
      <p v-else class="text-sm text-gray-400">No seasons found.</p>
    </div>
  </div>
</template>
