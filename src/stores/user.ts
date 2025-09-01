import { defineStore } from 'pinia'
export const useUserStore = defineStore('user', {
  state: () => ({ token: '' as string, name: '' as string }),
  getters: { isLoggedIn: s => !!s.token },
  actions: {
    login(token: string, name: string) { this.token = token; this.name = name },
    logout() { this.token = ''; this.name = '' }
  }
})
