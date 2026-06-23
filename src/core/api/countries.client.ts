import type { Country, CountryResponseDto } from '../entities/country.entity'
import { API_BASE_URL } from './constants'

async function getCountries(): Promise<Country[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/all_countries.php`)
    const data: CountryResponseDto = await response.json()
    return data.countries.map(({ flag_url_32: flagUrl, name_en: name }) => ({
      flagUrl,
      name,
    }))
  } catch (error) {
    throw new Error('Failed to fetch countries')
  }
}

export const countriesClient = {
  getCountries,
}
