import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SelectInput, { type SelectOption } from '@/components/SelectInput.vue'

const options: SelectOption<string>[] = [
  { label: 'Soccer', value: 'soccer' },
  { label: 'Spain', value: 'spain', flagUrl: 'https://flags/es.png' },
]

describe('SelectInput', () => {
  it('shows the placeholder when nothing is selected', () => {
    const wrapper = mount(SelectInput, { props: { options, placeholder: 'Pick one' } })
    expect(wrapper.get('button').text()).toContain('Pick one')
  })

  it('only renders options once opened', async () => {
    const wrapper = mount(SelectInput, { props: { options } })
    expect(wrapper.findAll('[role="option"]')).toHaveLength(0)

    await wrapper.get('button').trigger('click')
    expect(wrapper.findAll('[role="option"]')).toHaveLength(2)
  })

  it('updates the model and closes when an option is selected', async () => {
    const wrapper = mount(SelectInput, { props: { options } })
    await wrapper.get('button').trigger('click')
    await wrapper.findAll('[role="option"]')[0]!.trigger('click')

    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['soccer'])
    expect(wrapper.findAll('[role="option"]')).toHaveLength(0)
  })

  it('renders the flag of the selected option', () => {
    const wrapper = mount(SelectInput, { props: { options, modelValue: 'spain' } })
    const img = wrapper.get('button').find('img')

    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toBe('https://flags/es.png')
  })
})
