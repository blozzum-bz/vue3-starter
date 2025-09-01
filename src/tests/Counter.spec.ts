import { mount } from '@vue/test-utils'
import Counter from '../components/Counter.vue'

it('increments on click', async () => {
  const w = mount(Counter)
  await w.trigger('click')
  expect(w.text()).toContain('Count: 1')
})
