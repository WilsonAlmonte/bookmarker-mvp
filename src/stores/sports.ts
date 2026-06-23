import { sportsClient } from '@/core/api/sports.client'
import type { Sport } from '@/core/entities/sport.entity'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSportsStore = defineStore('sports', () => {
  const sports = ref<Sport[]>([])
  const loading = ref(false)
  const errorMessage = ref('')

  async function fetchSports() {
    loading.value = true
    try {
      sports.value = await sportsClient.getSports()
    } catch (e: unknown) {
      if (e instanceof Error) errorMessage.value = e.message
    } finally {
      loading.value = false
    }
  }

  return { sports, loading, errorMessage, fetchSports }
})
