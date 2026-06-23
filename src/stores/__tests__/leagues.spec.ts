import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useLeaguesStore } from '@/stores/leagues'
import { leaguesClient } from '@/core/api/leagues.client'

vi.mock('@/core/api/leagues.client', () => ({
  leaguesClient: { getLeaguesByCountryAndSport: vi.fn() },
}))

const mockedFetch = vi.mocked(leaguesClient.getLeaguesByCountryAndSport)

describe('useLeaguesStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    mockedFetch.mockReset()
  })

  it('loads leagues and toggles loading, forwarding country then sport to the client', async () => {
    mockedFetch.mockResolvedValue([
      { idLeague: '1', strLeague: 'La Liga', strSport: 'Soccer', strLeagueAlternate: '' },
    ])
    const store = useLeaguesStore()

    const promise = store.fetchLeagues('Soccer', 'Spain')
    expect(store.loading).toBe(true)

    await promise
    expect(store.loading).toBe(false)
    expect(store.leagues).toHaveLength(1)
    expect(mockedFetch).toHaveBeenCalledWith('Spain', 'Soccer')
  })

  it('clears leagues to an empty array when the API returns null', async () => {
    mockedFetch.mockResolvedValue(null as never)
    const store = useLeaguesStore()

    await store.fetchLeagues('Soccer', 'Spain')
    expect(store.leagues).toEqual([])
  })

  it('dedupes identical consecutive queries but refetches when they change', async () => {
    mockedFetch.mockResolvedValue([])
    const store = useLeaguesStore()

    await store.fetchLeagues('Soccer', 'Spain')
    await store.fetchLeagues('Soccer', 'Spain')
    expect(mockedFetch).toHaveBeenCalledTimes(1)

    await store.fetchLeagues('Soccer', 'England')
    expect(mockedFetch).toHaveBeenCalledTimes(2)
  })

  it('captures the error message and resets loading on failure', async () => {
    mockedFetch.mockRejectedValue(new Error('Failed to fetch leagues'))
    const store = useLeaguesStore()

    await store.fetchLeagues('Soccer', 'Spain')
    expect(store.errorMessage).toBe('Failed to fetch leagues')
    expect(store.loading).toBe(false)
  })
})
