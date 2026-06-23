import type { Season, SeasonResponseDto } from '../entities/season.entity'
import { API_BASE_URL } from './constants'

const cache = new Map<string, Season[]>()

async function getSeasonsByLeague(leagueId: string): Promise<Season[]> {
  if (cache.has(leagueId)) {
    return cache.get(leagueId)!
  }

  try {
    const response = await fetch(`${API_BASE_URL}/search_all_seasons.php?badge=1&id=${leagueId}`)
    const data: SeasonResponseDto = await response.json()
    const seasons = data.seasons ?? []
    cache.set(leagueId, seasons)
    return seasons
  } catch (error) {
    throw new Error('Failed to fetch seasons')
  }
}

export const seasonsClient = {
  getSeasonsByLeague,
}
