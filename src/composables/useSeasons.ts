import { seasonsClient } from '@/core/api/seasons.client'
import type { Season } from '@/core/entities/season.entity'
import { ref } from 'vue'

export function useSeasons() {
  const seasons = ref<Season[]>([])
  const seasonsLoading = ref(false)
  const errorMessage = ref<string>('')

  async function fetchSeasons(leagueId: string) {
    seasonsLoading.value = true
    try {
      const res = await seasonsClient.getSeasonsByLeague(leagueId)
      seasons.value = res ?? []
    } catch (e: unknown) {
      if (e instanceof Error) errorMessage.value = e.message
    } finally {
      seasonsLoading.value = false
    }
  }

  return {
    errorMessage,
    seasons,
    seasonsLoading,
    fetchSeasons,
  }
}
