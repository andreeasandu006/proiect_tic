import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/animals',
    },
    {
      path: '/animals',
      name: 'animals',
      component: () => import('../views/AnimalsView.vue'),
    },
    {
      path: '/shelters',
      name: 'shelters',
      component: () => import('../views/SheltersView.vue'),
    },
  ],
})

export default router
