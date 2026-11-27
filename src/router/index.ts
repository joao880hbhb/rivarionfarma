import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CompanyProfileView from '../views/CompanyProfileView.vue'
import OurHistoryView from '../views/OurHistoryView.vue'
import VisionMissionView from '../views/VisionMissionView.vue'
import OrganizationView from '../views/OrganizationView.vue'

const productCategoryIds = ['obat-resep', 'obat-bebas', 'suplemen-kesehatan', 'perawatan-kulit']

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/company-profile', component: CompanyProfileView },
    { path: '/our-history', component: OurHistoryView },
    { path: '/vision-mission', component: VisionMissionView },
    { path: '/struktur-organisasi', component: OrganizationView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = reduceMotion ? 'auto' : 'smooth'

    if (to.hash) {
      const target = productCategoryIds.includes(to.hash.slice(1))
        ? '#product-categories'
        : to.hash
      return { el: target, top: 88, behavior }
    }
    return { top: 0, behavior }
  },
})

export default router
