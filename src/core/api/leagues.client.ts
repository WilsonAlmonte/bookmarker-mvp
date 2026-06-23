import type { League } from '../entities/league.entity'
import { API_BASE_URL } from './constants'

const cache = new Map<string, League[]>()

//Using search_leagues instead of all_leagues due to limitations in responses for the free API, just returning "Soccer"
async function getLeaguesByCountryAndSport(country: string, sport: string): Promise<League[]> {
  const cacheKey = `${country}-${sport}`
  const cachedLeagues = cache.get(cacheKey)
  if (cachedLeagues) {
    return cachedLeagues
  }
  try {
    const response = await fetch(`${API_BASE_URL}/search_all_leagues.php?c=${country}&s=${sport}`)
    const data = await response.json()
    const leagues = (data.countries ?? []) as League[]
    cache.set(cacheKey, leagues)
    return leagues
  } catch (error) {
    throw new Error('Failed to fetch leagues')
  }
}

export const leaguesClient = {
  getLeaguesByCountryAndSport,
}
