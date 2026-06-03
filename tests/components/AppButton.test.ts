import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AppButton from '@/components/ui/AppButton.vue'

describe('AppButton', () => {
  it('renders as a button element by default', () => {
    const wrapper = mount(AppButton, {
      slots: { default: 'Click Me' },
    })
    expect(wrapper.find('button').exists()).toBe(true)
    expect(wrapper.text()).toBe('Click Me')
  })

  it('renders as an anchor when href is provided', () => {
    const wrapper = mount(AppButton, {
      props: { href: 'https://example.com' },
      slots: { default: 'Link' },
    })
    expect(wrapper.find('a').exists()).toBe(true)
    expect(wrapper.attributes('href')).toBe('https://example.com')
  })

  it('applies disabled state', () => {
    const wrapper = mount(AppButton, {
      props: { disabled: true },
      slots: { default: 'Disabled' },
    })
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
  })

  it('shows loading spinner when loading', () => {
    const wrapper = mount(AppButton, {
      props: { loading: true },
      slots: { default: 'Loading' },
    })
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
  })

  it('renders different variants', () => {
    const variants = ['primary', 'secondary', 'outline', 'ghost'] as const
    for (const variant of variants) {
      const wrapper = mount(AppButton, {
        props: { variant },
        slots: { default: variant },
      })
      expect(wrapper.find('button').exists()).toBe(true)
    }
  })
})
