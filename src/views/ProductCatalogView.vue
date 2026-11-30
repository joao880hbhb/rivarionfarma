<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'
import {
  categories,
  categoryById,
  fallbackPhotoFor,
  products,
  type CategoryId,
  type Product,
} from '../data/products'

type FilterId = CategoryId | 'all'

const route = useRoute()
const router = useRouter()

const activeFilter = ref<FilterId>('all')
const search = ref('')
const selected = ref<Product | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
const lastTrigger = ref<HTMLElement | null>(null)

watch(
  () => route.query.kategori,
  (value) => {
    const id = Array.isArray(value) ? value[0] : value
    activeFilter.value = categories.some((category) => category.id === id) ? (id as CategoryId) : 'all'
  },
  { immediate: true },
)

const setFilter = (id: FilterId) => {
  activeFilter.value = id
  router.replace({ query: id === 'all' ? {} : { kategori: id } })
}

const countFor = (id: FilterId) =>
  id === 'all' ? products.length : products.filter((product) => product.category === id).length

const filteredProducts = computed(() => {
  const keyword = search.value.trim().toLowerCase()
  return products.filter((product) => {
    const matchCategory = activeFilter.value === 'all' || product.category === activeFilter.value
    const matchSearch =
      !keyword ||
      [product.name, product.type, product.description, product.composition, product.indication]
        .join(' ')
        .toLowerCase()
        .includes(keyword)
    return matchCategory && matchSearch
  })
})

const currentCategory = computed(() =>
  activeFilter.value === 'all' ? null : categoryById(activeFilter.value),
)

const detailSections = computed(() => {
  const product = selected.value
  if (!product) return []
  return [
    { icon: 'flask', label: 'Komposisi', text: product.composition },
    { icon: 'heart-pulse', label: 'Indikasi', text: product.indication },
    { icon: 'clipboard-check', label: 'Dosis & Cara Penggunaan', text: product.dosage },
    { icon: 'package', label: 'Penyimpanan', text: product.storage },
  ]
})

const onImageError = (event: Event, category: CategoryId) => {
  const img = event.target as HTMLImageElement
  const fallback = fallbackPhotoFor(category)
  if (!img.src.endsWith(fallback)) img.src = fallback
}

const openDetail = async (product: Product, event?: MouseEvent) => {
  lastTrigger.value = event?.currentTarget instanceof HTMLElement ? event.currentTarget : null
  selected.value = product
  document.body.style.overflow = 'hidden'
  await nextTick()
  closeButton.value?.focus()
}

const closeDetail = () => {
  if (!selected.value) return
  selected.value = null
  document.body.style.overflow = ''
  lastTrigger.value?.focus()
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') closeDetail()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <PageHeader
    image="/tentangkami.jpg"
    icon="package"
    eyebrow="Katalog produk"
    title="Produk Rivarion Farma"
    subtitle="Jelajahi portofolio produk kesehatan Rivarion Farma — obat resep, obat bebas dan terbatas, suplemen kesehatan, serta produk perawatan kulit."
  />

  <section class="bg-white py-16 md:py-24 max-[520px]:py-[3.5rem]" aria-labelledby="catalog-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <h2 id="catalog-title" class="sr-only">Daftar produk Rivarion Farma</h2>

      <!-- Ringkasan -->
      <div v-reveal="{ delay: 60 }" class="mb-9 flex flex-wrap items-center gap-4">
        <span class="inline-flex items-center gap-2 rounded-full bg-delft-blue px-4 py-2 text-sm font-bold text-white">
          <AppIcon name="package" :size="16" />
          {{ products.length }} produk
        </span>
        <span class="inline-flex items-center gap-2 rounded-full border border-fern-green/25 px-4 py-2 text-sm font-semibold text-fern-green">
          <AppIcon name="layers" :size="16" />
          {{ categories.length }} kategori
        </span>
        <span class="text-sm text-slate-500 max-[520px]:text-xs">
          Klik produk untuk melihat komposisi, indikasi, dosis, dan penyimpanan.
        </span>
      </div>

      <!-- Filter kategori -->
      <div v-reveal="{ delay: 100 }" class="mb-6 flex flex-wrap gap-2.5" role="group" aria-label="Filter kategori produk">
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pistachio/40"
          :class="
            activeFilter === 'all'
              ? 'border-fern-green bg-fern-green text-white shadow-lg shadow-fern-green/20'
              : 'border-slate-200 bg-white text-delft-blue hover:border-pistachio'
          "
          :aria-pressed="activeFilter === 'all'"
          @click="setFilter('all')"
        >
          <AppIcon name="sparkles" :size="16" />
          Semua Produk
          <span class="rounded-full bg-white/20 px-2 py-0.5 text-[.68rem] font-extrabold" :class="activeFilter === 'all' ? '' : 'bg-[#edf2e4] text-fern-green'">
            {{ countFor('all') }}
          </span>
        </button>

        <button
          v-for="category in categories"
          :key="category.id"
          type="button"
          class="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pistachio/40"
          :class="
            activeFilter === category.id
              ? 'border-fern-green bg-fern-green text-white shadow-lg shadow-fern-green/20'
              : 'border-slate-200 bg-white text-delft-blue hover:border-pistachio'
          "
          :aria-pressed="activeFilter === category.id"
          @click="setFilter(category.id)"
        >
          <AppIcon :name="category.icon" :size="16" />
          {{ category.short }}
          <span class="rounded-full bg-white/20 px-2 py-0.5 text-[.68rem] font-extrabold" :class="activeFilter === category.id ? '' : 'bg-[#edf2e4] text-fern-green'">
            {{ countFor(category.id) }}
          </span>
        </button>
      </div>

      <p v-if="currentCategory" class="mb-7 text-sm text-slate-600">
        {{ currentCategory.name }} — {{ currentCategory.description }}
      </p>

      <!-- Pencarian -->
      <div class="relative mb-9 max-w-md">
        <AppIcon name="search" :size="18" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          v-model="search"
          type="search"
          placeholder="Cari produk atau zat aktif..."
          aria-label="Cari produk"
          class="w-full rounded-full border border-slate-200 bg-[#f7f8f2] py-3 pl-11 pr-4 text-sm text-delft-blue outline-none transition focus:border-pistachio focus:bg-white focus:ring-4 focus:ring-pistachio/25"
        />
      </div>

      <!-- Grid produk -->
      <div v-if="filteredProducts.length" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <article
          v-for="(product, index) in filteredProducts"
          :key="product.id"
          v-reveal="{ delay: Math.min(index, 8) * 55, y: 22 }"
          class="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-delft-blue/5 transition duration-300 hover:-translate-y-1 hover:border-pistachio hover:shadow-xl hover:shadow-delft-blue/10"
        >
          <div class="h-56 overflow-hidden bg-white">
            <img
              :src="product.photo"
              :alt="product.name"
              class="size-full scale-125 object-contain object-center transition-transform duration-500 group-hover:scale-150"
              loading="lazy"
              @error="onImageError($event, product.category)"
            />
          </div>

          <div class="flex flex-1 flex-col p-5">
            <h3 class="text-base font-bold leading-snug text-delft-blue">{{ product.name }}</h3>
            <span class="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#edf2e4] px-2.5 py-1 text-[.65rem] font-extrabold uppercase tracking-[.1em] text-fern-green">
              <AppIcon
                :name="categories.find((category) => category.id === product.category)?.icon ?? 'package'"
                :size="13"
              />
              {{ product.type }}
            </span>
            <p class="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-600">
              {{ product.description }}
            </p>

            <button
              type="button"
              class="mt-5 inline-flex items-center justify-between gap-2 rounded-xl border border-fern-green/25 px-3.5 py-2.5 text-sm font-bold text-fern-green transition-colors hover:bg-fern-green hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pistachio/40"
              @click="openDetail(product, $event)"
            >
              Lihat detail
              <AppIcon name="arrow-right" :size="16" />
            </button>
          </div>
        </article>
      </div>

      <!-- Kosong -->
      <div
        v-else
        v-reveal
        class="rounded-3xl border border-dashed border-slate-300 bg-[#f7f8f2] px-6 py-16 text-center"
      >
        <span class="mx-auto grid size-14 place-items-center rounded-2xl bg-white text-fern-green shadow-sm" aria-hidden="true">
          <AppIcon name="search" :size="26" />
        </span>
        <h3 class="mt-5 text-lg font-bold text-delft-blue">Produk tidak ditemukan</h3>
        <p class="mt-2 text-sm text-slate-600">Coba kata kunci lain atau lihat semua kategori.</p>
        <button
          type="button"
          class="mt-5 rounded-full bg-fern-green px-5 py-2.5 text-sm font-bold text-white transition hover:bg-delft-blue"
          @click="search = ''; setFilter('all')"
        >
          Tampilkan semua produk
        </button>
      </div>
    </div>
  </section>

  <!-- ═════════════ DETAIL PRODUK ═════════════ -->
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="selected"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-delft-blue/70 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        @click.self="closeDetail"
      >
        <div class="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl">
          <button
            ref="closeButton"
            type="button"
            class="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-white/90 text-delft-blue shadow-md transition hover:bg-white hover:text-fern-green focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pistachio/40"
            aria-label="Tutup detail produk"
            @click="closeDetail"
          >
            <svg class="w-5 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke-linecap="round" stroke-width="1.8" />
            </svg>
          </button>

          <div class="relative h-52 overflow-hidden bg-white md:h-64">
            <img
              :src="selected.photo"
              :alt="selected.name"
              class="size-full object-contain object-bottom p-6"
              @error="onImageError($event, selected.category)"
            />
            <div class="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" aria-hidden="true"></div>
          </div>

          <div class="p-6 md:p-8">
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-flex items-center gap-1.5 rounded-full bg-[#edf2e4] px-3 py-1 text-[.68rem] font-extrabold uppercase tracking-[.12em] text-fern-green">
                <AppIcon
                  :name="categories.find((category) => category.id === selected?.category)?.icon ?? 'package'"
                  :size="13"
                />
                {{ categories.find((category) => category.id === selected?.category)?.short }}
              </span>
              <span class="rounded-full border border-slate-200 px-3 py-1 text-[.68rem] font-bold uppercase tracking-[.1em] text-slate-500">
                {{ selected.type }}
              </span>
            </div>

            <h2 id="detail-title" class="mt-4 text-[clamp(1.5rem,3vw,2.1rem)] font-extrabold leading-tight tracking-[-.04em] text-delft-blue">
              {{ selected.name }}
            </h2>
            <p class="mt-3 text-sm leading-[1.85] text-slate-600">{{ selected.description }}</p>

            <div class="mt-7 grid gap-3 sm:grid-cols-2">
              <div
                v-for="section in detailSections"
                :key="section.label"
                class="rounded-2xl border border-slate-200 bg-[#f7f8f2] p-5"
              >
                <div class="flex items-center gap-2.5">
                  <span class="grid size-9 place-items-center rounded-lg bg-white text-fern-green shadow-sm" aria-hidden="true">
                    <AppIcon :name="section.icon" :size="17" />
                  </span>
                  <h3 class="text-sm font-bold text-delft-blue">{{ section.label }}</h3>
                </div>
                <p class="mt-3 text-sm leading-relaxed text-slate-600">{{ section.text }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
