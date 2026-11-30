<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

interface SubMenuItem {
  title: string
  to: string
}

interface MenuItem {
  title: string
  to?: string
  children?: SubMenuItem[]
}

const menuItems: MenuItem[] = [
  { title: 'Home', to: '/#home' },
  {
    title: 'About',
    children: [
      { title: 'Company Profile', to: '/company-profile' },
      { title: 'Filosofi Logo', to: '/logo-philosophy' },
      { title: 'Struktur Organisasi', to: '/struktur-organisasi' },
      { title: 'Our History', to: '/our-history' },
      { title: 'Vision & Mission', to: '/vision-mission' },
    ],
  },
  {
    title: 'Produk',
    children: [
      { title: 'Semua Produk', to: '/products' },
      { title: 'Obat Resep', to: '/products?kategori=ethical' },
      { title: 'Obat Bebas & Terbatas', to: '/products?kategori=otc' },
      { title: 'Suplemen Kesehatan', to: '/products?kategori=supplements' },
      { title: 'Perawatan Kulit', to: '/products?kategori=skincare' },
    ],
  },
  {
    title: 'Services',
    children: [
      { title: 'All Services', to: '/services' },
      { title: 'Contract Manufacturing', to: '/services#contract-manufacturing' },
      { title: 'Export Solution', to: '/services#export-solution' },
      { title: 'MAH Service', to: '/services#mah-service' },
    ],
  },
  { title: 'CSR', to: '/csr' },
  { title: 'Contact', to: '/contact' },
]

const route = useRoute()

const activeDropdown = ref<string | null>(null)
const mobileMenuOpen = ref(false)
const activeMobileDropdown = ref<string | null>(null)

const isActive = (to?: string) => {
  if (!to) return false

  const [pathWithQuery = '', hash = ''] = to.split('#')
  const [path = '', queryString = ''] = pathWithQuery.split('?')

  if (path && path !== route.path) return false

  if (hash) {
    const hashMatches = route.hash === `#${hash}`
    if (!hashMatches && !(path === '/' && !route.hash && hash === 'home')) return false
  }

  // Filter katalog memakai query `kategori`; beda kategori tidak dianggap aktif.
  const expectedKategori = queryString ? new URLSearchParams(queryString).get('kategori') : null
  const currentKategori = Array.isArray(route.query.kategori)
    ? route.query.kategori[0]
    : route.query.kategori
  if (expectedKategori !== currentKategori) return false

  return true
}

const isParentActive = (item: MenuItem) => !!item.children?.some((child) => isActive(child.to))

const toggleMobileDropdown = (title: string) => {
  activeMobileDropdown.value = activeMobileDropdown.value === title ? null : title
}

const setActive = () => {
  mobileMenuOpen.value = false
  activeDropdown.value = null
  activeMobileDropdown.value = null
}

const scrollProgress = ref(0)
const showBackToTop = ref(false)

const onScroll = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0
  showBackToTop.value = window.scrollY > 600
}

const scrollToTop = () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header class="sticky top-0 z-50 w-full border-b border-slate-200 bg-white relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo & Company Name -->
        <RouterLink
          to="/#home"
          class="flex items-center gap-2.5 focus:outline-none"
          @click="setActive"
        >
          <span class="relative block size-10 shrink-0 overflow-hidden rounded-lg bg-white">
            <img
              src="/logo.png"
              alt=""
              class="absolute left-1/2 top-[60%] h-[200%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
            />
          </span>
          <span class="text-lg font-bold tracking-tight text-delft-blue">
            Rivarion <span class="text-fern-green">Farma</span>
          </span>
        </RouterLink>

        <!-- Desktop Navigation -->
        <nav class="hidden lg:flex items-center gap-6">
          <template v-for="item in menuItems" :key="item.title">
            <!-- Dropdown -->
            <div
              v-if="item.children"
              class="relative"
              @mouseenter="activeDropdown = item.title"
              @mouseleave="activeDropdown = null"
            >
              <button
                type="button"
                class="flex items-center gap-1 py-5 text-sm transition-colors cursor-pointer border-b-2 -mb-px"
                :class="[
                  isParentActive(item)
                    ? 'text-fern-green font-semibold border-fern-green'
                    : 'text-delft-blue/80 hover:text-fern-green font-medium border-transparent',
                ]"
              >
                <span>{{ item.title }}</span>
                <svg
                  class="w-3.5 h-3.5 transition-transform duration-200 text-slate-400"
                  :class="[
                    activeDropdown === item.title ? 'rotate-180 text-fern-green' : '',
                    isParentActive(item) ? 'text-fern-green' : '',
                  ]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <transition
                enter-active-class="transition duration-150 ease-out"
                enter-from-class="opacity-0 translate-y-1"
                enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition duration-100 ease-in"
                leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 translate-y-1"
              >
                <div
                  v-if="activeDropdown === item.title"
                  class="absolute left-0 mt-0 w-56 rounded-lg bg-white p-1.5 shadow-lg border border-slate-100 z-50"
                >
                  <RouterLink
                    v-for="subItem in item.children"
                    :key="subItem.title"
                    :to="subItem.to"
                    class="block px-3 py-2 text-sm rounded-md transition-colors"
                    :class="[
                      isActive(subItem.to)
                        ? 'text-fern-green font-semibold bg-beige/40'
                        : 'text-delft-blue/80 hover:text-fern-green hover:bg-slate-50 font-medium',
                    ]"
                    @click="setActive"
                  >
                    {{ subItem.title }}
                  </RouterLink>
                </div>
              </transition>
            </div>

            <!-- Single Link (Home, CSR) -->
            <RouterLink
              v-else-if="item.title !== 'Contact'"
              :to="item.to!"
              class="py-5 text-sm transition-colors border-b-2 -mb-px"
              :class="[
                isActive(item.to)
                  ? 'text-fern-green font-semibold border-fern-green'
                  : 'text-delft-blue/80 hover:text-fern-green font-medium border-transparent',
              ]"
              @click="setActive"
            >
              {{ item.title }}
            </RouterLink>

            <!-- Contact Link -->
            <RouterLink
              v-else
              :to="item.to!"
              class="px-4 py-2 text-sm rounded-lg transition-colors font-medium"
              :class="[
                isActive(item.to)
                  ? 'bg-delft-blue text-white font-semibold'
                  : 'bg-fern-green hover:bg-delft-blue text-white',
              ]"
              @click="setActive"
            >
              {{ item.title }}
            </RouterLink>
          </template>
        </nav>

        <!-- Mobile Toggle Button -->
        <button
          type="button"
          class="lg:hidden p-2 text-delft-blue hover:text-fern-green focus:outline-none"
          aria-label="Toggle Menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg
            v-if="!mobileMenuOpen"
            class="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg
            v-else
            class="w-6 h-6 text-fern-green"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu Drawer -->
    <div
      v-if="mobileMenuOpen"
      class="lg:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-1 shadow-lg"
    >
      <template v-for="item in menuItems" :key="item.title">
        <div v-if="item.children" class="border-b border-slate-50 pb-1">
          <button
            type="button"
            class="w-full flex items-center justify-between py-2 text-sm font-medium text-delft-blue hover:text-fern-green"
            :class="{ 'text-fern-green font-semibold': isParentActive(item) }"
            @click="toggleMobileDropdown(item.title)"
          >
            <span>{{ item.title }}</span>
            <svg
              class="w-4 h-4 transition-transform text-slate-400"
              :class="{ 'rotate-180 text-fern-green': activeMobileDropdown === item.title }"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <div
            v-show="activeMobileDropdown === item.title"
            class="pl-3 py-1 space-y-1 bg-slate-50/70 rounded-md my-1"
          >
            <RouterLink
              v-for="subItem in item.children"
              :key="subItem.title"
              :to="subItem.to"
              class="block py-1.5 px-2 text-sm rounded transition-colors"
              :class="[
                isActive(subItem.to)
                  ? 'text-fern-green font-semibold bg-white'
                  : 'text-delft-blue/70 hover:text-fern-green',
              ]"
              @click="setActive"
            >
              {{ subItem.title }}
            </RouterLink>
          </div>
        </div>

        <RouterLink
          v-else-if="item.title !== 'Contact'"
          :to="item.to!"
          class="block py-2 text-sm transition-colors border-b border-slate-50"
          :class="[
            isActive(item.to)
              ? 'text-fern-green font-semibold'
              : 'text-delft-blue/80 hover:text-fern-green font-medium',
          ]"
          @click="setActive"
        >
          {{ item.title }}
        </RouterLink>

        <div v-else class="pt-2">
          <RouterLink
            :to="item.to!"
            class="block w-full text-center py-2 text-sm rounded-lg font-medium transition-colors"
            :class="[
              isActive(item.to)
                ? 'bg-delft-blue text-white font-semibold'
                : 'bg-fern-green text-white hover:bg-delft-blue',
            ]"
            @click="setActive"
          >
            {{ item.title }}
          </RouterLink>
        </div>
      </template>
    </div>

    <!-- Indikator progres baca -->
    <div class="pointer-events-none absolute inset-x-0 bottom-0 h-0.5" aria-hidden="true">
      <div
        class="h-full bg-fern-green transition-[width] duration-150 ease-out"
        :style="{ width: scrollProgress + '%' }"
      ></div>
    </div>
  </header>

  <!-- Kembali ke atas -->
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0 translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-2"
  >
    <button
      v-if="showBackToTop"
      type="button"
      aria-label="Kembali ke bagian atas"
      class="fixed bottom-6 right-6 z-50 grid size-11 place-items-center rounded-full bg-delft-blue text-white shadow-lg shadow-delft-blue/25 transition-colors hover:bg-fern-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pistachio/40 max-[520px]:bottom-4 max-[520px]:right-4"
      @click="scrollToTop"
    >
      <svg class="w-5 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" />
      </svg>
    </button>
  </Transition>
</template>
