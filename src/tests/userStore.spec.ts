import { setActivePinia, createPinia } from 'pinia'
import { useUserStore } from '../stores/user'

beforeEach(() => setActivePinia(createPinia()))

it('logs in and out', () => {
  const u = useUserStore()
  u.login('t','boss@example.com')
  expect(u.isLoggedIn).toBe(true)
  u.logout()
  expect(u.isLoggedIn).toBe(false)
})
