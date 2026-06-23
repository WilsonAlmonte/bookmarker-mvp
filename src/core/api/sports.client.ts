import type { Sport } from '../entities/sport.entity'
import { API_BASE_URL } from './constants'

async function getSports(): Promise<Sport[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/all_sports.php`)
    const data = await response.json()
    return data.sports as Sport[]
  } catch (error) {
    throw new Error('Failed to fetch sports')
  }
}

export const sportsClient = {
  getSports,
}
