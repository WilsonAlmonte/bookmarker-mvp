import { countriesClient } from '@/core/api/countries.client'
import type { Country } from '@/core/entities/country.entity'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCountriesStore = defineStore('countries', () => {
  const countries = ref<Country[]>([])
  const loading = ref(false)
  const errorMessage = ref('')

  async function fetchCountries() {
    loading.value = true
    try {
      countries.value = await countriesClient.getCountries()
    } catch (e: unknown) {
      if (e instanceof Error) errorMessage.value = e.message
    } finally {
      loading.value = false
    }
  }

  return { countries, loading, errorMessage, fetchCountries }
})
