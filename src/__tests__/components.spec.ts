import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import StoreButtons from '@/components/shared/StoreButtons.vue'
import ImagePlaceholder from '@/components/shared/ImagePlaceholder.vue'

describe('Shared UI components', () => {
  it('renders Google Play and App Store links with explicit dimensions and labels', () => {
    const wrapper = mount(StoreButtons, {
      props: {
        playStoreUrl: 'https://play.google.com/store/apps/details?id=com.axislabs.counter',
        appStoreUrl: 'https://apps.apple.com/app/id6819355505',
        groupLabel: 'Download Counter',
        androidLabel: 'Get it on Google Play',
        iosLabel: 'Download on the App Store',
      },
    })

    const links = wrapper.findAll('a')
    expect(links).toHaveLength(2)
    expect(links[0]?.attributes('href')).toContain('com.axislabs.counter')
    expect(links[1]?.attributes('href')).toContain('id6819355505')
  })

  it('renders ImagePlaceholder with dimensions and description', () => {
    const wrapper = mount(ImagePlaceholder, {
      props: {
        width: 800,
        height: 600,
        description: 'Person counting gym reps with Counter widget',
        suggestedFile: 'src/assets/lifestyle-gym.webp',
      },
    })

    expect(wrapper.text()).toContain('800 × 600 px')
    expect(wrapper.text()).toContain('Person counting gym reps with Counter widget')
    expect(wrapper.text()).toContain('src/assets/lifestyle-gym.webp')
  })
})
