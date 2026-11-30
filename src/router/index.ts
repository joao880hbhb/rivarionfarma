import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CompanyProfileView from '../views/CompanyProfileView.vue'
import LogoPhilosophyView from '../views/LogoPhilosophyView.vue'
import OurHistoryView from '../views/OurHistoryView.vue'
import VisionMissionView from '../views/VisionMissionView.vue'
import OrganizationView from '../views/OrganizationView.vue'
import CsrView from '../views/CsrView.vue'
import ServicesView from '../views/ServicesView.vue'
import ContactView from '../views/ContactView.vue'
import ProductCatalogView from '../views/ProductCatalogView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/company-profile', component: CompanyProfileView },
    { path: '/logo-philosophy', component: LogoPhilosophyView },
    { path: '/our-history', component: OurHistoryView },
    { path: '/vision-mission', component: VisionMissionView },
    { path: '/struktur-organisasi', component: OrganizationView },
    { path: '/products', component: ProductCatalogView },
    { path: '/csr', component: CsrView },
    { path: '/services', component: ServicesView },
    { path: '/contact', component: ContactView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition

    // Ganti filter kategori cuma mengubah query — jangan lompat ke atas.
    if (to.path === from.path && to.hash === from.hash) return false

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = reduceMotion ? 'auto' : 'smooth'

    if (to.hash) return { el: to.hash, top: 88, behavior }
    return { top: 0, behavior }
  },
})

export default router
