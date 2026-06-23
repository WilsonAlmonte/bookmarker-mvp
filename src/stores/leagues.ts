import { leaguesClient } from '@/core/api/leagues.client'
import type { League } from '@/core/entities/league.entity'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useLeaguesStore = defineStore('leagues', () => {
  const leagues = ref<League[]>([])
  const loading = ref(false)
  const errorMessage = ref('')

  let lastQuery = ''

  async function fetchLeagues(sport: string, country: string) {
    const query = `${sport}|${country}`
    if (query === lastQuery) return
    lastQuery = query
    loading.value = true
    try {
      const res = await leaguesClient.getLeaguesByCountryAndSport(country, sport)
      leagues.value = res ?? []
    } catch (e: unknown) {
      if (e instanceof Error) errorMessage.value = e.message
    } finally {
      loading.value = false
    }
  }

  return { leagues, loading, errorMessage, fetchLeagues }
})
