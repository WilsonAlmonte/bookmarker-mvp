import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LeagueList from '@/components/LeagueList.vue'
import type { League } from '@/core/entities/league.entity'

const leagues: League[] = [
  { idLeague: '1', strLeague: 'La Liga', strSport: 'Soccer', strLeagueAlternate: '' },
]

describe('LeagueList', () => {
  it('shows the loading state', () => {
    const wrapper = mount(LeagueList, { props: { leagues: [], loading: true } })
    expect(wrapper.text()).toContain('Loading leagues')
    expect(wrapper.findAll('li')).toHaveLength(0)
  })

  it('shows the error state over the list and empty state', () => {
    const wrapper = mount(LeagueList, { props: { leagues, error: 'Failed to fetch leagues' } })
    expect(wrapper.text()).toContain('Failed to fetch leagues')
    expect(wrapper.findAll('li')).toHaveLength(0)
  })

  it('shows the empty state when there are no leagues', () => {
    const wrapper = mount(LeagueList, { props: { leagues: [] } })
    expect(wrapper.text()).toContain('No leagues found')
  })

  it('renders a list item per league', () => {
    const wrapper = mount(LeagueList, { props: { leagues } })
    expect(wrapper.findAll('li')).toHaveLength(1)
    expect(wrapper.text()).toContain('La Liga')
  })
})
