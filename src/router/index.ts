import { createRouter, createWebHistory } from 'vue-router'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: () => import('../features/products/ProductsPage.vue') },
    { path: '/login', component: () => import('../features/auth/LoginForm.vue') }
  ]
})
