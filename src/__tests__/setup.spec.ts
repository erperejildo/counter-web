import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import PageRoot from '@/views/PageRoot.vue'

describe('PageRoot baseline', () => {
  it('renders English and Spanish pre-render roots with a single h1 and main landmark', () => {
    const enWrapper = mount(PageRoot, { props: { pageKey: 'home', locale: 'en' } })
    expect(enWrapper.find('main#main-content').exists()).toBe(true)
    expect(enWrapper.findAll('h1')).toHaveLength(1)
    expect(enWrapper.text()).toContain('Counter')

    const esWrapper = mount(PageRoot, { props: { pageKey: 'home', locale: 'es' } })
    expect(esWrapper.find('main#main-content').exists()).toBe(true)
    expect(esWrapper.findAll('h1')).toHaveLength(1)
    expect(esWrapper.text()).toContain('Contador')
  })
})
