import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import HomeLanding from '@/components/sections/HomeLanding.vue'

describe('HomeLanding', () => {
  it('embeds the English promo video on en and Spanish promo video on es', () => {
    const enWrapper = mount(HomeLanding, { props: { locale: 'en' } })
    expect(enWrapper.find('iframe').attributes('src')).toContain('RvqCQKURz6o')

    const esWrapper = mount(HomeLanding, { props: { locale: 'es' } })
    expect(esWrapper.find('iframe').attributes('src')).toContain('3-H1Y6SVTg4')
  })

  it('toggles FAQ accordion items accessibly', async () => {
    const wrapper = mount(HomeLanding, { props: { locale: 'en' } })
    const trigger = wrapper.find('.accordion-item__trigger')
    expect(trigger.attributes('aria-expanded')).toBe('false')

    await trigger.trigger('click')
    expect(trigger.attributes('aria-expanded')).toBe('true')
  })
})
