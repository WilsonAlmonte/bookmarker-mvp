import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import SearchInput from '@/components/SearchInput.vue'

describe('SearchInput', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('debounces the model update and search event', async () => {
    const wrapper = mount(SearchInput, { props: { debounce: 300 } })
    await wrapper.get('input').setValue('liga')

    expect(wrapper.emitted('search')).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()

    vi.advanceTimersByTime(300)

    expect(wrapper.emitted('search')?.[0]).toEqual(['liga'])
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['liga'])
  })

  it('only emits once for rapid input as the timer resets', async () => {
    const wrapper = mount(SearchInput, { props: { debounce: 300 } })
    const input = wrapper.get('input')

    await input.setValue('a')
    vi.advanceTimersByTime(200)
    await input.setValue('ab')
    vi.advanceTimersByTime(200)
    await input.setValue('abc')
    vi.advanceTimersByTime(300)

    expect(wrapper.emitted('search')).toHaveLength(1)
    expect(wrapper.emitted('search')?.[0]).toEqual(['abc'])
  })

  it('updates immediately when debounce is 0', async () => {
    const wrapper = mount(SearchInput, { props: { debounce: 0 } })
    await wrapper.get('input').setValue('x')

    expect(wrapper.emitted('search')?.[0]).toEqual(['x'])
  })
})
