<script setup>
import { reactive, ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
// import DistributionMap from '../components/DistributionMap.vue'

/* ───────── Struktur organisasi ───────── */
const board = {
  role: 'Pengawas Perusahaan',
  name: 'Dewan Komisaris',
  description:
    'Mengawasi kebijakan, kinerja, dan tata kelola perusahaan serta memberikan arahan strategis kepada Direktur Utama.',
  photo: '/organisasi/komisaris.jpg',
}

const president = {
  role: 'Direksi Perusahaan',
  name: 'Direktur Utama',
  description:
    'Memimpin strategi, kebijakan, dan seluruh kegiatan perusahaan serta mengoordinasikan setiap direktorat.',
  photo: '/organisasi/dirut.jpg',
}

const directors = [
  {
    name: 'Direktur Teknik & Operasional',
    description: 'Pengembangan, produksi, dan pengawasan mutu.',
    photo: '/organisasi/dir%20teknik.jpg',
    accent: 'bg-fern-green',
    photoBg: 'bg-[#eaf0dc]',
  },
  {
    name: 'Direktur Komersial',
    description: 'Pemasaran, pengadaan, penjualan, dan distribusi.',
    photo: '/organisasi/dir%20kom.jpg',
    accent: 'bg-delft-blue',
    photoBg: 'bg-[#e8eef5]',
  },
  {
    name: 'Direktur Keuangan & Umum',
    description: 'Keuangan, legalitas, SDM, dan administrasi.',
    photo: '/organisasi/dir%20uang.jpg',
    accent: 'bg-carolina-blue',
    photoBg: 'bg-beige',
  },
]

/* ───────── Kategori produk ───────── */
const products = [
  {
    id: 'obat-resep',
    name: 'Obat Resep (Ethical Products)',
    short: 'Produk resep untuk kebutuhan terapi',
    description:
      'Obat resep yang dikembangkan dan diproduksi dengan memperhatikan mutu, keamanan, dan efektivitas untuk mendukung kebutuhan terapi pasien.',
    points: [
      'Diproduksi sesuai standar mutu',
      'Mendukung kebutuhan terapi',
      'Pengawasan proses yang konsisten',
    ],
    icon: 'm8 4 12 12a4.2 4.2 0 0 1-6 6L2 10a4.2 4.2 0 0 1 6-6ZM7 15l6-6M5 8l3-3M16 19l3-3',
    tabClass: 'bg-[#edf2e4] text-fern-green',
  },
  {
    id: 'obat-bebas',
    name: 'Obat Bebas dan Obat Bebas Terbatas (OTC Products)',
    short: 'Kesehatan sehari-hari yang mudah diakses',
    description:
      'Produk obat bebas dan obat bebas terbatas untuk perawatan sehari-hari, lengkap dengan informasi penggunaan yang jelas.',
    points: [
      'Mudah ditemukan dan digunakan',
      'Untuk perawatan sehari-hari',
      'Informasi penggunaan yang jelas',
    ],
    icon: 'M7 3h10v4l2 2v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9l2-2V3ZM7 7h10M9 13h6M12 10v6',
    tabClass: 'bg-beige text-[#82762c]',
  },
  {
    id: 'suplemen-kesehatan',
    name: 'Produk Suplemen Kesehatan (Health Supplements)',
    short: 'Dukungan asupan untuk hidup sehat',
    description:
      'Suplemen kesehatan untuk melengkapi asupan harian, dikembangkan dengan perhatian pada mutu dan kenyamanan penggunaan.',
    points: [
      'Melengkapi kebutuhan harian',
      'Mutu dan kandungan terjaga',
      'Panduan penggunaan yang jelas',
    ],
    icon: 'M12 21s-7-4.2-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.8-7 10-7 10ZM9 12h6M12 9v6',
    tabClass: 'bg-[#e9edf7] text-delft-blue',
  },
  {
    id: 'perawatan-kulit',
    name: 'Produk Perawatan Kulit (Personal Care & Skincare)',
    short: 'Perawatan kulit dengan pendekatan farmasi',
    description:
      'Produk personal care dan skincare yang diformulasikan untuk mendukung perawatan kulit dengan memperhatikan keamanan dan kenyamanan.',
    points: [
      'Diformulasikan untuk kulit',
      'Memperhatikan keamanan produk',
      'Kenyamanan penggunaan harian',
    ],
    icon: 'M12 3s6 6.2 6 10a6 6 0 0 1-12 0c0-3.8 6-10 6-10ZM9 13a3 3 0 0 0 3 3',
    tabClass: 'bg-[#e8eef5] text-[#45698d]',
  },
]
const activeProductId = ref('obat-resep')
const activeProduct = computed(() => products.find((p) => p.id === activeProductId.value))

/* Kategori di beranda memakai anchor, katalog memakai query `kategori`. */
const catalogCategoryByHomeId = {
  'obat-resep': 'ethical',
  'obat-bebas': 'otc',
  'suplemen-kesehatan': 'supplements',
  'perawatan-kulit': 'skincare',
}
const catalogPath = computed(
  () => `/products?kategori=${catalogCategoryByHomeId[activeProductId.value]}`,
)

const route = useRoute()

watch(
  () => route.hash,
  (hash) => {
    const selectedProduct = products.find((product) => `#${product.id}` === hash)
    if (selectedProduct) activeProductId.value = selectedProduct.id
  },
  { immediate: true },
)

const statsSection = ref(null)
const statsProgress = ref(0)
let statsObserver
let statsAnimationFrame

onMounted(() => {
  if (!statsSection.value) return

  if (
    typeof IntersectionObserver === 'undefined' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    statsProgress.value = 1
    return
  }

  statsObserver = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return

      const startTime = performance.now()
      const duration = 1400
      const updateProgress = (time) => {
        const progress = Math.min((time - startTime) / duration, 1)
        statsProgress.value = 1 - Math.pow(1 - progress, 3)

        if (progress < 1) statsAnimationFrame = requestAnimationFrame(updateProgress)
      }

      statsAnimationFrame = requestAnimationFrame(updateProgress)
      statsObserver.disconnect()
    },
    { threshold: 0.3 },
  )

  statsObserver.observe(statsSection.value)
})

onUnmounted(() => {
  statsObserver?.disconnect()
  if (statsAnimationFrame) cancelAnimationFrame(statsAnimationFrame)
})

/* ───────── CSR ───────── */
const initiatives = [
  {
    title: 'Edukasi Kesehatan',
    description:
      'Mendorong pemahaman masyarakat tentang kesehatan dan penggunaan produk secara bijak.',
    image: '/home/Edukasi%20Kesehatan.jpg',
    icon: 'M4 5h16v12H4zM8 21h8M12 17v4M8 9h8M8 13h5',
  },
  {
    title: 'Kepedulian Masyarakat',
    description: 'Membangun kolaborasi yang memberi dampak positif bagi komunitas di sekitar.',
    image: '/home/Kepedulian%20Masyarakat.png',
    icon: 'M12 21s-7-4.2-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.8-7 10-7 10ZM9 12h6M12 9v6',
  },
  {
    title: 'Lingkungan Berkelanjutan',
    description:
      'Mengupayakan kebiasaan dan proses yang lebih bertanggung jawab terhadap lingkungan.',
    image: '/home/Lingkungan%20Berkelanjutan.png',
    icon: 'M19.5 4.5c-8 0-13 3.5-13 9a6 6 0 0 0 6 6c5.5 0 7-7 7-15ZM4 21c2-5 5-8 10-11',
  },
]

/* ───────── Komitmen & tautan footer ───────── */
const commitments = [
  { label: 'Mutu', icon: 'clipboard-check' },
  { label: 'Keamanan', icon: 'shield-check' },
  { label: 'Efektivitas', icon: 'trending-up' },
]

/* ───────── Form kontak ───────── */
const topics = [
  'Obat Resep',
  'Obat Bebas & Terbatas',
  'Suplemen Kesehatan',
  'Perawatan Kulit',
  'Kerja sama',
  'Lainnya',
]
const form = reactive({ name: '', email: '', phone: '', topic: 'Obat Resep', message: '' })
const status = ref('idle') // idle | sending | sent

const fieldClass =
  'w-full rounded-xl border border-slate-200 bg-[#fbfcf8] px-4 py-3 text-sm text-delft-blue placeholder:text-slate-400 outline-none transition focus:border-fern-green focus:bg-white focus:ring-4 focus:ring-pistachio/25'

function askAbout(name) {
  form.topic = name
}

async function submitForm() {
  status.value = 'sending'
  // TODO: ganti dengan request ke API / email service milik Rivarion Farma
  await new Promise((resolve) => setTimeout(resolve, 900))
  status.value = 'sent'
}

function resetForm() {
  Object.assign(form, { name: '', email: '', phone: '', topic: 'Obat Resep', message: '' })
  status.value = 'idle'
}
</script>

<template>
  <!-- ═════════════ HERO ═════════════ -->
  <main id="home" class="relative isolate overflow-hidden bg-[#f7f8f2]">
    <div
      class="absolute -right-56 -top-72 -z-10 size-[42rem] rounded-full border border-fern-green/10"
      aria-hidden="true"
    ></div>

    <div
      class="mx-auto grid min-h-[min(760px,calc(100svh_-_4rem))] w-full max-w-[1240px] grid-cols-1 items-center gap-8 px-6 py-12 lg:grid-cols-2 xl:min-h-[780px] max-[520px]:px-4 max-[520px]:pt-13"
    >
      <section
        v-reveal="{ y: 16 }"
        class="relative z-10 py-4 max-[900px]:text-center"
        aria-labelledby="home-title"
      >
        <p
          class="mb-5 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[.13em] text-fern-green"
        >
          <span
            class="size-2 rounded-full bg-pistachio ring-4 ring-pistachio/20"
            aria-hidden="true"
          ></span>
          Perusahaan farmasi sejak 2017
        </p>

        <h1
          id="home-title"
          class="max-w-[700px] text-[clamp(2.6rem,4.8vw,4rem)] font-extrabold leading-[1.06] tracking-[-.05em] text-delft-blue max-[520px]:text-[clamp(2.35rem,10.5vw,3.1rem)]"
        >
          Selamat datang di
          <span class="block">PT Rivarion Farma</span>
        </h1>

        <p
          class="mt-6 max-w-[610px] text-[clamp(.95rem,1.15vw,1.05rem)] leading-[1.8] text-slate-600 max-[900px]:mx-auto max-[520px]:mt-4 max-[520px]:text-sm"
        >
          Kami merupakan perusahaan farmasi yang berorientasi pada pengembangan dan penyediaan
          produk kesehatan dengan memperhatikan mutu, keamanan, dan efektivitas. Melalui
          pengembangan formulasi, pengendalian proses, serta penerapan sistem manajemen mutu,
          Rivarion Farma berupaya menghadirkan produk yang sesuai dengan kebutuhan masyarakat.
        </p>
        <p
          class="mt-4 max-w-[610px] text-[clamp(.9rem,1.05vw,1rem)] leading-[1.75] text-slate-600 max-[900px]:mx-auto max-[520px]:text-sm"
        >
          Jelajahi informasi perusahaan, katalog produk, komitmen mutu, berita, dan kanal layanan
          pelanggan melalui menu website kami.
        </p>

        <div
          class="mt-7 flex flex-wrap items-center gap-6 max-[900px]:justify-center max-[520px]:mt-5 max-[520px]:gap-4"
        >
          <RouterLink
            to="/products"
            class="inline-flex min-h-[3.15rem] items-center justify-center gap-3 rounded-[.65rem] bg-fern-green px-5 py-3 text-sm font-bold text-white shadow-lg shadow-fern-green/20 transition duration-200 hover:-translate-y-0.5 hover:bg-delft-blue"
          >
            Jelajahi Produk
            <svg
              class="w-[1.1rem] stroke-current"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.7"
              />
            </svg>
          </RouterLink>
          <RouterLink
            to="/#company-profile"
            class="inline-flex items-center gap-2.5 text-sm font-semibold text-delft-blue"
          >
            <span
              class="grid size-8 place-items-center rounded-full border border-fern-green/25 text-fern-green transition hover:bg-fern-green hover:text-white"
              aria-hidden="true"
            >
              <AppIcon name="building" :size="16" />
            </span>
            Tentang Kami
          </RouterLink>
        </div>

        <div
          class="mt-9 flex flex-wrap items-center gap-2.5 max-[900px]:justify-center max-[520px]:mt-6"
        >
          <span
            v-for="value in commitments"
            :key="value.label"
            class="inline-flex items-center gap-2 rounded-full border border-fern-green/20 bg-white/70 px-3 py-1.5 text-[.72rem] font-semibold text-delft-blue shadow-sm shadow-delft-blue/5"
          >
            <AppIcon :name="value.icon" :size="14" class="text-fern-green" />
            {{ value.label }}
          </span>
        </div>
      </section>

      <section
        v-reveal="{ delay: 120, y: 28 }"
        class="relative grid min-h-[570px] place-items-[end_center] max-[900px]:min-h-[500px] max-[520px]:-mx-1 max-[520px]:min-h-[390px]"
        aria-label="Tenaga kesehatan profesional"
      >
        <div
          class="absolute left-1/2 top-1/2 aspect-square w-[min(78%,440px)] -translate-x-1/2 -translate-y-[48%] rounded-full bg-gradient-to-br from-[#e6edda] to-[#d7e3c4]"
          aria-hidden="true"
        ></div>
        <div
          class="absolute left-1/2 top-1/2 aspect-square w-[min(94%,535px)] -translate-x-1/2 -translate-y-[48%] rounded-full border border-fern-green/20"
          aria-hidden="true"
        ></div>
        <div
          class="absolute left-1/2 top-1/2 aspect-square w-[min(67%,380px)] -translate-x-1/2 -translate-y-[48%] rounded-full border border-dashed border-fern-green/30"
          aria-hidden="true"
        ></div>
        <div
          class="absolute right-[22%] top-[17%] size-3 rounded-full bg-pistachio shadow-[0_0_0_.35rem_rgb(175_208_110_/_18%)]"
          aria-hidden="true"
        ></div>
        <div
          class="absolute bottom-[29%] left-[10%] size-2 rounded-full bg-carolina-blue shadow-[0_0_0_.3rem_rgb(135_174_206_/_18%)]"
          aria-hidden="true"
        ></div>

        <img
          class="relative z-10 block aspect-square w-full max-w-[540px] rounded-full object-cover object-[68%_center] drop-shadow-[0_1.2rem_1.3rem_rgb(29_42_98_/_9%)] animate-doctor-float motion-reduce:animate-none"
          src="/home/utama.jpg"
          alt="Dokter tersenyum mengenakan jas putih"
        />

        <div
          class="absolute left-[-3%] top-[23%] z-20 flex min-w-[200px] items-center gap-3 rounded-[.85rem] border border-white/90 bg-white/95 px-4 py-3 shadow-xl shadow-delft-blue/10 backdrop-blur animate-info-float motion-reduce:animate-none [animation-delay:-2s] max-[900px]:left-[2%] max-[520px]:left-0 max-[520px]:top-[17%] max-[520px]:min-w-0 max-[520px]:gap-2 max-[520px]:px-3 max-[520px]:py-2.5"
        >
          <span
            class="grid size-[2.35rem] shrink-0 place-items-center rounded-xl bg-[#edf3df] text-fern-green max-[520px]:size-[1.9rem]"
          >
            <svg class="w-5 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke-linecap="round" stroke-width="1.8" />
            </svg>
          </span>
          <span>
            <strong
              class="block text-[.78rem] leading-snug text-delft-blue max-[520px]:text-[.68rem]"
              >Produk Berkualitas</strong
            >
            <small
              class="mt-1 block text-[.65rem] leading-snug text-slate-500 max-[520px]:text-[.56rem]"
              >Untuk kebutuhan kesehatan</small
            >
          </span>
        </div>

        <div
          class="absolute bottom-[17%] right-[-2%] z-20 flex min-w-[200px] items-center gap-3 rounded-[.85rem] border border-white/90 bg-white/95 px-4 py-3 shadow-xl shadow-delft-blue/10 backdrop-blur animate-info-float motion-reduce:animate-none [animation-delay:-4s] max-[900px]:right-[2%] max-[520px]:right-0 max-[520px]:bottom-[11%] max-[520px]:min-w-0 max-[520px]:gap-2 max-[520px]:px-3 max-[520px]:py-2.5"
        >
          <span
            class="grid size-[2.35rem] shrink-0 place-items-center rounded-xl bg-[#e8eef5] text-[#45698d] max-[520px]:size-[1.9rem]"
          >
            <svg class="w-5 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 19.5h16M6.5 16V9.5a5.5 5.5 0 0 1 11 0V16M9.5 9.5h5M9.5 12.5h5"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.8"
              />
            </svg>
          </span>
          <span>
            <strong
              class="block text-[.78rem] leading-snug text-delft-blue max-[520px]:text-[.68rem]"
              >Layanan Terpadu</strong
            >
            <small
              class="mt-1 block text-[.65rem] leading-snug text-slate-500 max-[520px]:text-[.56rem]"
              >Didukung tenaga profesional</small
            >
          </span>
        </div>
      </section>
    </div>
  </main>

  <!-- ═════════════ RINGKASAN RIVARION FARMA ═════════════ -->
  <section
    id="company-highlights"
    ref="statsSection"
    class="bg-[#eef3f8] py-16 md:py-20"
    aria-labelledby="highlights-title"
  >
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="mx-auto mb-10 max-w-[680px] text-center max-[520px]:mb-8">
        <p class="mb-3 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
          Rivarion Farma dalam angka
        </p>
        <h2
          id="highlights-title"
          class="text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue max-[520px]:text-[2.1rem]"
        >
          Inovasi untuk Kesehatan yang Lebih Baik
        </h2>
        <p class="mt-4 text-[.95rem] leading-relaxed text-slate-600">
          PT Rivarion Farma berkomitmen menghadirkan produk kesehatan yang bermutu, aman, efektif,
          dan terjangkau melalui inovasi berkelanjutan.
        </p>
      </header>

      <div class="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        <article
          v-reveal="{ delay: 0, y: 16 }"
          class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-delft-blue/5 max-[520px]:p-4"
        >
          <span class="grid size-11 place-items-center rounded-xl bg-[#edf2e4] text-fern-green">
            <AppIcon name="calendar" :size="21" />
          </span>
          <p class="mt-5 text-3xl font-extrabold tracking-tight text-delft-blue">
            {{ Math.floor(9 * statsProgress) }}+
          </p>
          <h3 class="mt-1 text-sm font-semibold text-slate-600">Tahun Perjalanan</h3>
        </article>

        <article
          v-reveal="{ delay: 80, y: 16 }"
          class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-delft-blue/5 max-[520px]:p-4"
        >
          <span class="grid size-11 place-items-center rounded-xl bg-beige text-[#82762c]">
            <AppIcon name="layers" :size="21" />
          </span>
          <p class="mt-5 text-3xl font-extrabold tracking-tight text-delft-blue">
            {{ Math.floor(3 * statsProgress) }}
          </p>
          <h3 class="mt-1 text-sm font-semibold text-slate-600">Kategori Sediaan</h3>
        </article>

        <article
          v-reveal="{ delay: 160, y: 16 }"
          class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-delft-blue/5 max-[520px]:p-4"
        >
          <span class="grid size-11 place-items-center rounded-xl bg-[#e8eef5] text-[#45698d]">
            <AppIcon name="network" :size="21" />
          </span>
          <p class="mt-5 text-3xl font-extrabold tracking-tight text-delft-blue">
            {{ Math.floor(50 * statsProgress) }}
          </p>
          <h3 class="mt-1 text-sm font-semibold text-slate-600">Mitra Distribusi</h3>
        </article>

        <article
          v-reveal="{ delay: 240, y: 16 }"
          class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-delft-blue/5 max-[520px]:p-4"
        >
          <span class="grid size-11 place-items-center rounded-xl bg-[#edf2e4] text-fern-green">
            <AppIcon name="shield-check" :size="21" />
          </span>
          <p class="mt-5 text-3xl font-extrabold tracking-tight text-delft-blue">CPOB</p>
          <h3 class="mt-1 text-sm font-semibold text-slate-600">Komitmen Mutu</h3>
        </article>
      </div>

      <div v-reveal="{ delay: 120 }" class="mt-8 flex justify-center">
        <RouterLink
          to="/products"
          class="inline-flex items-center gap-2.5 rounded-[.65rem] bg-fern-green px-5 py-3 text-sm font-bold text-white shadow-lg shadow-fern-green/20 transition hover:bg-delft-blue"
        >
          Lihat Katalog Lengkap
          <AppIcon name="arrow-right" :size="17" />
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- Peta distribusi dinonaktifkan sementara, kode dipertahankan untuk digunakan kembali.
  <section
    id="distribution-reach"
    class="bg-white py-20 md:py-24 max-[520px]:py-[4.5rem]"
    aria-labelledby="distribution-title"
  >
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="mx-auto mb-10 max-w-[720px] text-center max-[520px]:mb-8">
        <p class="mb-3 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
          Jangkauan distribusi kami
        </p>
        <h2
          id="distribution-title"
          class="text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue max-[520px]:text-[2.1rem]"
        >
          Menjangkau Lebih Luas,
          <span class="text-fern-green">Melayani Lebih Dekat</span>
        </h2>
        <p class="mt-4 text-[.95rem] leading-relaxed text-slate-600">
          Melalui kemitraan dan jaringan distribusi yang terus berkembang, Rivarion Farma berupaya
          memperluas jangkauan produk ke berbagai wilayah Indonesia.
        </p>
      </header>

      <div
        v-reveal="{ y: 20 }"
        class="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-2 shadow-2xl shadow-delft-blue/10"
      >
        <DistributionMap />

        <div
          class="pointer-events-none absolute left-5 top-5 z-[500] rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-lg shadow-delft-blue/10 backdrop-blur max-[520px]:left-4 max-[520px]:top-4 max-[520px]:px-3 max-[520px]:py-2.5"
        >
          <p class="text-xs font-bold text-delft-blue">Contoh sebaran Indonesia</p>
          <p class="mt-1 text-[.68rem] text-slate-500">Pusat di Indralaya, Sumatera Selatan</p>
        </div>

        <div
          class="absolute bottom-5 left-5 z-[500] flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-white/80 bg-white/95 px-4 py-2.5 text-[.68rem] font-semibold text-delft-blue shadow-lg shadow-delft-blue/10 backdrop-blur max-[520px]:bottom-4 max-[520px]:left-4"
        >
          <span class="inline-flex items-center gap-2">
            <span class="size-2.5 rounded-full bg-[#d946ef] ring-2 ring-[#d946ef]/20"></span>
            Kantor pusat
          </span>
          <span class="inline-flex items-center gap-2">
            <span class="size-2.5 rounded-full bg-[#0f9eaa] ring-2 ring-[#0f9eaa]/20"></span>
            Contoh area distribusi
          </span>
        </div>
      </div>

      <p class="mt-4 text-center text-xs leading-relaxed text-slate-500">
        Titik kota merupakan ilustrasi jangkauan, bukan daftar alamat mitra distribusi aktual.
      </p>
    </div>
  </section>
  -->

  <!-- ═════════════ SEKILAS TENTANG RIVARION FARMA ═════════════ -->
  <section id="company-profile" class="scroll-mt-[5.5rem] overflow-hidden bg-white" aria-labelledby="about-title">
    <div
      class="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-10 px-6 py-20 md:grid-cols-[.9fr_1.1fr] md:gap-12 md:py-24 max-[520px]:px-4"
    >
      <div
        v-reveal="{ x: -22, y: 0 }"
        class="relative grid min-h-[500px] place-items-[end_center] max-md:min-h-[420px] max-[520px]:min-h-[360px]"
      >
        <div
          class="absolute inset-[5%_7%_3%] overflow-hidden rounded-[46%_46%_30%_30%_/_32%_32%_20%_20%] bg-gradient-to-br from-pistachio via-beige to-[#dce8c8]"
          aria-hidden="true"
        ></div>
        <div
          class="absolute inset-[2%_4%_0] rounded-[46%_46%_30%_30%_/_32%_32%_20%_20%] border-2 border-dashed border-fern-green/40"
          aria-hidden="true"
        ></div>
        <img
          class="relative z-10 w-[90%] max-h-[520px] object-contain object-bottom drop-shadow-[0_1rem_1.2rem_rgb(29_42_98_/_12%)] animate-doctor-float motion-reduce:animate-none max-[520px]:w-[88%] max-[520px]:max-h-[390px]"
          src="/home/header.png"
          alt="Dokter sebagai ilustrasi layanan kesehatan Rivarion Farma"
          loading="lazy"
        />
        <div
          class="absolute bottom-[10%] right-0 z-20 flex items-center gap-3 rounded-[.85rem] border border-white/90 bg-white/95 px-4 py-3 shadow-xl shadow-delft-blue/10 max-[520px]:right-[1%] max-[520px]:bottom-[8%]"
        >
          <span
            class="grid size-[2.4rem] place-items-center rounded-xl bg-[#edf3df] text-fern-green"
          >
            <svg class="w-5 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke-linecap="round" stroke-width="2" />
            </svg>
          </span>
          <span>
            <strong class="block text-[.82rem] text-delft-blue">Rivarion Farma</strong>
            <small class="mt-1 block text-[.68rem] text-slate-500">Mitra kesehatan Anda</small>
          </span>
        </div>
      </div>

      <div v-reveal="{ delay: 100 }">
        <p class="mb-3 text-xs font-extrabold uppercase tracking-[.13em] text-fern-green">
          Profil perusahaan
        </p>
        <h2
          id="about-title"
          class="text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[1.15] tracking-[-.045em] text-delft-blue max-[520px]:text-[2.2rem]"
        >
          <span class="text-fern-green">Sekilas Tentang</span> Rivarion Farma
        </h2>
        <p class="mt-4 mb-7 text-[.95rem] leading-[1.8] text-slate-600">
          PT Rivarion Farma merupakan perusahaan farmasi yang berdiri sejak tahun 2017 dengan
          komitmen untuk menghadirkan produk kesehatan yang bermutu, aman, dan efektif. Berawal dari
          pengembangan sediaan tablet, Rivarion Farma terus memperluas portofolio produk serta
          mengembangkan kemampuan formulasi dan teknologi sediaan farmasi.
        </p>

        <div class="grid gap-5 max-[520px]:gap-4">
          <article class="flex items-center gap-4 max-[520px]:gap-3">
            <span
              class="grid size-[3.1rem] shrink-0 place-items-center rounded-full bg-[#eaf0dc] text-fern-green max-[520px]:size-11"
            >
              <svg class="w-6 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 3.5 19 6v5.3c0 4.2-2.8 7.7-7 9.2-4.2-1.5-7-5-7-9.2V6l7-2.5Z"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.7"
                />
                <path
                  d="m9 12 2 2 4-4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.7"
                />
              </svg>
            </span>
            <span>
              <strong class="block text-[.95rem] leading-snug text-delft-blue max-[520px]:text-sm"
                >Produk Farmasi Terpercaya</strong
              >
              <small class="mt-1 block text-xs leading-relaxed text-slate-600"
                >Pilihan produk untuk beragam kebutuhan kesehatan.</small
              >
            </span>
          </article>

          <article class="flex items-center gap-4 max-[520px]:gap-3">
            <span
              class="grid size-[3.1rem] shrink-0 place-items-center rounded-full bg-[#e8eef5] text-[#45698d] max-[520px]:size-11"
            >
              <svg class="w-6 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 7.5h16v13H4zM8 7.5V5h8v2.5M8 12h8M8 16h5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.7"
                />
              </svg>
            </span>
            <span>
              <strong class="block text-[.95rem] leading-snug text-delft-blue max-[520px]:text-sm"
                >Solusi Farmasi Terpadu</strong
              >
              <small class="mt-1 block text-xs leading-relaxed text-slate-600"
                >Produk dan layanan yang mendukung kebutuhan mitra.</small
              >
            </span>
          </article>

          <article class="flex items-center gap-4 max-[520px]:gap-3">
            <span
              class="grid size-[3.1rem] shrink-0 place-items-center rounded-full bg-beige text-[#8d7e31] max-[520px]:size-11"
            >
              <svg class="w-6 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 20s-7-4.2-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.8-7 10-7 10Z"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.7"
                />
                <path
                  d="M8.5 12h2l1-2 1.5 4 1-2h1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.7"
                />
              </svg>
            </span>
            <span>
              <strong class="block text-[.95rem] leading-snug text-delft-blue max-[520px]:text-sm"
                >Layanan Profesional</strong
              >
              <small class="mt-1 block text-xs leading-relaxed text-slate-600"
                >Didukung pendekatan yang mengutamakan kebutuhan Anda.</small
              >
            </span>
          </article>

          <article class="flex items-center gap-4 max-[520px]:gap-3">
            <span
              class="grid size-[3.1rem] shrink-0 place-items-center rounded-full bg-[#eaf0dc] text-fern-green max-[520px]:size-11"
            >
              <svg class="w-6 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="m12 3 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8L12 3Z"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.7"
                />
              </svg>
            </span>
            <span>
              <strong class="block text-[.95rem] leading-snug text-delft-blue max-[520px]:text-sm"
                >Komitmen pada Kualitas</strong
              >
              <small class="mt-1 block text-xs leading-relaxed text-slate-600"
                >Membangun kepercayaan melalui layanan yang bertanggung jawab.</small
              >
            </span>
          </article>
        </div>
      </div>
    </div>
  </section>

  <!-- ═════════════ STRUKTUR ORGANISASI (baru) ═════════════ -->
  <section
    id="struktur-organisasi"
    class="relative scroll-mt-[5.5rem] overflow-hidden bg-[#f7f8f2] py-20 md:py-28 max-[520px]:py-[4.5rem]"
    aria-labelledby="org-title"
  >
    <!-- dekorasi lingkaran, senada dengan hero -->
    <div
      class="pointer-events-none absolute -left-40 top-24 size-[30rem] rounded-full border border-fern-green/10"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute -right-24 bottom-10 size-72 rounded-full border border-dashed border-fern-green/20"
      aria-hidden="true"
    ></div>

    <div class="relative mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="mx-auto mb-14 max-w-[680px] text-center max-[520px]:mb-9">
        <p class="mb-3 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
          Tata kelola perusahaan
        </p>
        <h2
          id="org-title"
          class="text-[clamp(2.1rem,4vw,3rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue max-[520px]:text-[2.15rem]"
        >
          Struktur <span class="text-fern-green">Organisasi</span>
        </h2>
        <p class="mt-4 text-[.95rem] leading-relaxed text-slate-600">
          Dewan Komisaris, Direktur Utama, dan tiga direktur bekerja dalam satu alur pengawasan dan
          pengelolaan perusahaan.
        </p>
      </header>

      <div aria-label="Bagan struktur organisasi Rivarion Farma">
        <!-- Dewan Komisaris -->
        <div v-reveal class="mx-auto max-w-[720px]">
          <article
            class="flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-delft-blue/5 sm:flex-row sm:items-center sm:p-7"
          >
            <div class="mx-auto shrink-0 sm:mx-0">
              <div
                class="grid size-24 place-items-center overflow-hidden rounded-full bg-[#eaf0dc] ring-4 ring-pistachio/25"
              >
                <img
                  class="size-full object-cover object-top"
                  :src="board.photo"
                  :alt="'Foto ' + board.name"
                />
              </div>
            </div>
            <div class="text-center sm:text-left">
              <p class="text-[.7rem] font-extrabold uppercase tracking-[.14em] text-fern-green">
                {{ board.role }}
              </p>
              <h3 class="mt-1 text-xl font-bold text-delft-blue">{{ board.name }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ board.description }}</p>
            </div>
          </article>
        </div>

        <div
          class="mx-auto h-10 w-px bg-gradient-to-b from-fern-green/50 to-fern-green/20"
          aria-hidden="true"
        ></div>

        <!-- Direktur Utama -->
        <div v-reveal="{ delay: 90 }" class="mx-auto max-w-[720px]">
          <article
            class="flex flex-col gap-5 rounded-3xl bg-delft-blue p-6 text-white shadow-xl shadow-delft-blue/20 sm:flex-row sm:items-center sm:p-7"
          >
            <div class="mx-auto shrink-0 sm:mx-0">
              <div
                class="grid size-24 place-items-center overflow-hidden rounded-full bg-white/10 ring-4 ring-pistachio/20"
              >
                <img
                  class="size-full object-cover object-top"
                  :src="president.photo"
                  :alt="'Foto ' + president.name"
                />
              </div>
            </div>
            <div class="text-center sm:text-left">
              <p class="text-[.7rem] font-extrabold uppercase tracking-[.14em] text-pistachio">
                {{ president.role }}
              </p>
              <h3 class="mt-1 text-xl font-bold">{{ president.name }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-white/75">{{ president.description }}</p>
            </div>
          </article>
        </div>

        <div
          class="mx-auto h-10 w-px bg-gradient-to-b from-fern-green/50 to-fern-green/20"
          aria-hidden="true"
        ></div>

        <!-- Tiga direktur -->
        <div
          class="relative grid grid-cols-1 gap-6 md:grid-cols-3 lg:pt-10 lg:before:absolute lg:before:left-[16.66%] lg:before:right-[16.66%] lg:before:top-0 lg:before:h-px lg:before:bg-fern-green/30 lg:before:content-['']"
        >
          <article
            v-for="(director, index) in directors"
            :key="director.name"
            v-reveal="{ delay: index * 90, y: 26 }"
            class="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-lg shadow-delft-blue/5 lg:before:absolute lg:before:-top-10 lg:before:left-1/2 lg:before:h-10 lg:before:w-px lg:before:bg-fern-green/30 lg:before:content-[''] lg:overflow-visible"
          >
            <div
              class="mx-auto grid size-24 place-items-center overflow-hidden rounded-full ring-4 ring-pistachio/20"
              :class="director.photoBg"
            >
              <img
                class="size-full object-cover object-top"
                :src="director.photo"
                :alt="'Foto ' + director.name"
              />
            </div>
            <div class="mt-5">
              <div class="mx-auto mb-4 h-1 w-12 rounded-full" :class="director.accent"></div>
              <h3 class="text-lg font-bold leading-snug text-delft-blue">{{ director.name }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ director.description }}</p>
            </div>
          </article>
        </div>

        <div v-reveal class="mt-10 flex justify-center">
          <RouterLink
            to="/struktur-organisasi"
            class="inline-flex items-center gap-2.5 rounded-[.65rem] border border-fern-green/30 bg-white px-5 py-3 text-sm font-bold text-fern-green transition hover:bg-fern-green hover:text-white"
          >
            Lihat struktur organisasi lengkap
            <svg class="w-4 stroke-current" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
            </svg>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>

  <!-- ═════════════ KATEGORI PRODUK (baru: tab interaktif) ═════════════ -->
  <section
    id="product-categories"
    class="scroll-mt-[5.5rem] bg-white py-20 md:py-28 max-[520px]:py-[4.5rem]"
    aria-labelledby="products-title"
  >
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="mx-auto mb-12 max-w-[680px] text-center max-[520px]:mb-8">
        <p class="mb-3 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
          Pilihan produk
        </p>
        <h2
          id="products-title"
          class="text-[clamp(2.1rem,4vw,3rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue max-[520px]:text-[2.15rem]"
        >
          Kategori <span class="text-fern-green">Produk</span>
        </h2>
        <p class="mt-4 text-[.95rem] leading-relaxed text-slate-600">
          Pilih kategori untuk melihat produk Rivarion Farma yang sesuai dengan kebutuhan Anda.
        </p>
      </header>

      <div class="grid items-stretch gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <!-- Daftar kategori -->
        <div
          v-reveal="{ x: -16 }"
          class="flex flex-col gap-3"
          role="tablist"
          aria-label="Kategori produk"
          aria-orientation="vertical"
        >
          <button
            v-for="p in products"
            :id="p.id"
            :key="p.id"
            type="button"
            role="tab"
            :aria-selected="activeProductId === p.id"
            :aria-controls="'panel-' + p.id"
            class="group flex scroll-mt-[5.5rem] items-center gap-4 rounded-2xl border p-4 text-left transition duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pistachio/40"
            :class="
              activeProductId === p.id
                ? 'border-fern-green bg-[#edf2e4] text-delft-blue shadow-md shadow-fern-green/10'
                : 'border-slate-200 bg-[#f7f8f2] text-delft-blue hover:border-pistachio hover:bg-white'
            "
            @click="activeProductId = p.id"
          >
            <span
              class="grid size-14 shrink-0 place-items-center rounded-2xl transition"
              :class="p.tabClass"
              aria-hidden="true"
            >
              <svg class="w-7 stroke-current" viewBox="0 0 24 24" fill="none">
                <path
                  :d="p.icon"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.7"
                />
              </svg>
            </span>
            <span class="min-w-0 flex-1">
              <strong class="block text-[.95rem] leading-snug">{{ p.name }}</strong>
              <small
                class="mt-0.5 block text-xs"
                :class="activeProductId === p.id ? 'text-delft-blue/70' : 'text-slate-500'"
              >
                {{ p.short }}
              </small>
            </span>
            <svg
              class="w-5 shrink-0 -translate-x-1 stroke-current opacity-0 transition-transform duration-200 group-hover:translate-x-0 group-hover:opacity-60 group-focus-visible:translate-x-0 group-focus-visible:opacity-60"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.7"
              />
            </svg>
          </button>
        </div>

        <!-- Panel detail -->
        <div
          :id="'panel-' + activeProduct.id"
          :key="activeProduct.id"
          role="tabpanel"
          :aria-labelledby="activeProduct.id"
          class="relative isolate grid min-h-[380px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#eef3e2] via-[#f7f8f2] to-[#e4ecf4] p-8 md:grid-cols-[1.1fr_.9fr] md:p-10 max-[520px]:p-6"
        >
          <div class="relative z-10 flex flex-col">
            <p class="mb-2 text-xs font-bold text-fern-green">Kategori terpilih</p>
            <h3
              class="text-[clamp(1.7rem,3vw,2.3rem)] font-extrabold leading-tight tracking-[-.035em] text-delft-blue"
            >
              {{ activeProduct.name }}
            </h3>
            <p class="mt-3 text-sm leading-[1.8] text-slate-600">{{ activeProduct.description }}</p>

            <ul class="mt-5 grid gap-2.5">
              <li
                v-for="point in activeProduct.points"
                :key="point"
                class="flex items-start gap-2.5 text-sm text-delft-blue"
              >
                <span
                  class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-fern-green text-white"
                >
                  <svg
                    class="w-3 stroke-current"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="m5 12.5 4.5 4.5L19 7.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="3"
                    />
                  </svg>
                </span>
                {{ point }}
              </li>
            </ul>

            <div class="mt-10 flex flex-wrap items-center gap-4">
              <RouterLink
                :to="catalogPath"
                class="inline-flex w-fit items-center gap-2.5 rounded-[.65rem] bg-fern-green px-5 py-3 text-sm font-bold text-white shadow-lg shadow-fern-green/20 transition duration-200 hover:-translate-y-0.5 hover:bg-delft-blue"
              >
                Lihat produk di katalog
                <AppIcon name="arrow-right" :size="16" />
              </RouterLink>
              <a
                href="#contact"
                class="inline-flex w-fit items-center gap-2.5 text-sm font-semibold text-delft-blue transition hover:text-fern-green"
                @click="askAbout(activeProduct.name)"
              >
                Tanyakan {{ activeProduct.name }}
                <AppIcon name="arrow-right" :size="16" />
              </a>
            </div>
          </div>

          <!-- ilustrasi: ikon besar dengan cincin orbit -->
          <div
            class="relative z-0 order-first mb-6 grid min-h-[180px] place-items-center md:order-none md:mb-0"
            aria-hidden="true"
          >
            <div
              class="absolute aspect-square w-[min(100%,300px)] rounded-full border border-dashed border-fern-green/30"
            ></div>
            <div
              class="absolute aspect-square w-[min(72%,215px)] rounded-full border border-fern-green/20"
            ></div>
            <div
              class="absolute aspect-square w-[min(48%,140px)] rounded-full bg-white/70 shadow-xl shadow-delft-blue/10"
            ></div>
            <svg class="relative w-16 stroke-fern-green md:w-20" viewBox="0 0 24 24" fill="none">
              <path
                :d="activeProduct.icon"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.3"
              />
            </svg>
            <span
              class="absolute right-[14%] top-[10%] size-3 rounded-full bg-pistachio shadow-[0_0_0_.35rem_rgb(175_208_110_/_18%)]"
            ></span>
            <span
              class="absolute bottom-[12%] left-[12%] size-2 rounded-full bg-carolina-blue shadow-[0_0_0_.3rem_rgb(135_174_206_/_18%)]"
            ></span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ═════════════ CSR (baru: judul sticky + garis waktu) ═════════════ -->
  <section
    id="csr"
    class="relative scroll-mt-[5.5rem] overflow-hidden bg-delft-blue py-20 md:py-28 max-[520px]:py-[4.5rem]"
    aria-labelledby="csr-title"
  >
    <div
      class="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full border border-white/10"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute -right-10 -top-10 size-[17rem] rounded-full border border-dashed border-pistachio/25"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute -bottom-40 -left-24 size-[24rem] rounded-full bg-carolina-blue/10 blur-2xl"
      aria-hidden="true"
    ></div>

    <div
      class="relative mx-auto grid w-full max-w-[1180px] gap-12 px-6 lg:grid-cols-[.85fr_1.15fr] lg:gap-16 max-[520px]:px-4"
    >
      <div v-reveal="{ x: -18 }" class="lg:sticky lg:top-28 lg:self-start">
        <p class="mb-3 text-xs font-extrabold uppercase tracking-[.14em] text-pistachio">
          Bertumbuh bersama
        </p>
        <h2
          id="csr-title"
          class="text-[clamp(2.1rem,4vw,3rem)] font-extrabold leading-tight tracking-[-.045em] text-white max-[520px]:text-[2.15rem]"
        >
          Corporate Social <span class="text-pistachio">Responsibility</span>
        </h2>
        <p class="mt-4 max-w-[460px] text-[.95rem] leading-relaxed text-white/75">
          Rivarion Farma percaya bahwa kepedulian terhadap kesehatan, masyarakat, dan lingkungan
          adalah bagian dari perjalanan menuju masa depan yang lebih baik.
        </p>

        <figure class="mt-8 max-w-[460px] rounded-2xl border border-white/15 bg-white/[.06] p-5">
          <svg class="mb-3 w-7 fill-pistachio/70" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M7.2 6C4.8 7.6 3.5 9.9 3.5 12.8V18h6v-6h-3c0-1.7.8-3 2.4-4L7.2 6Zm9.5 0c-2.4 1.6-3.7 3.9-3.7 6.8V18h6v-6h-3c0-1.7.8-3 2.4-4L16.700 6Z"
            />
          </svg>
          <blockquote class="text-sm leading-relaxed text-white/85">
            Produk yang baik seharusnya tidak berhenti di apotek. Ia juga harus ikut membuat
            lingkungan sekitarnya lebih sehat.
          </blockquote>
        </figure>
      </div>

      <ol
        class="relative grid gap-6 before:absolute before:bottom-6 before:left-[1.65rem] before:top-6 before:w-px before:bg-gradient-to-b before:from-pistachio/70 before:via-pistachio/30 before:to-transparent before:content-['']"
      >
        <li
          v-for="(item, index) in initiatives"
          :key="item.title"
          v-reveal="{ delay: index * 90, x: 18 }"
          class="group relative flex gap-5"
        >
          <span
            class="relative z-10 grid size-[3.4rem] shrink-0 place-items-center rounded-full border border-pistachio/40 bg-delft-blue text-pistachio ring-8 ring-delft-blue"
          >
            <svg class="w-6 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                :d="item.icon"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.7"
              />
            </svg>
          </span>
          <div
            class="flex-1 overflow-hidden rounded-2xl border border-white/15 bg-white/[.07] p-6 transition duration-200 hover:border-pistachio/40 hover:bg-white/[.1] max-[520px]:p-5"
          >
            <div
              class="relative mb-5 h-44 overflow-hidden rounded-xl border border-white/10 bg-white/5 max-[520px]:h-40"
            >
              <img
                :src="item.image"
                :alt="`Dokumentasi kegiatan ${item.title}`"
                loading="lazy"
                class="size-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span
                class="pointer-events-none absolute inset-0 bg-gradient-to-t from-delft-blue/65 via-delft-blue/5 to-transparent"
                aria-hidden="true"
              ></span>
            </div>
            <h3 class="text-lg font-bold text-white">{{ item.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-white/75">{{ item.description }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <!-- ═════════════ KONTAK (baru: form pesan) ═════════════ -->
  <section
    id="contact"
    class="relative scroll-mt-[5.5rem] overflow-hidden bg-[#f7f8f2] py-20 md:py-28 max-[520px]:py-[4.5rem]"
    aria-labelledby="contact-title"
  >
    <div
      class="pointer-events-none absolute -left-44 -top-44 size-[34rem] rounded-full border border-fern-green/10"
      aria-hidden="true"
    ></div>

    <div class="relative mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="mx-auto mb-12 max-w-[680px] text-center max-[520px]:mb-8">
        <p class="mb-3 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
          Kami siap membantu
        </p>
        <h2
          id="contact-title"
          class="text-[clamp(2.1rem,4vw,3rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue max-[520px]:text-[2.15rem]"
        >
          Mari terhubung dengan <span class="text-fern-green">Rivarion Farma</span>
        </h2>
        <p class="mt-4 text-[.95rem] leading-relaxed text-slate-600">
          Tulis pertanyaan Anda tentang produk, layanan, atau peluang kerja sama. Kami akan membalas
          lewat email.
        </p>
      </header>

      <div
        class="grid overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-delft-blue/10 lg:grid-cols-[.8fr_1.2fr]"
      >
        <!-- Panel info + peta -->
        <aside
          v-reveal="{ x: -18 }"
          class="relative isolate flex flex-col gap-5 overflow-hidden bg-delft-blue p-8 text-white max-[520px]:p-6"
        >
          <div
            class="pointer-events-none absolute -right-20 -top-20 -z-10 size-64 rounded-full border border-white/10"
            aria-hidden="true"
          ></div>
          <div
            class="pointer-events-none absolute -bottom-24 -left-16 -z-10 size-64 rounded-full bg-fern-green/25 blur-2xl"
            aria-hidden="true"
          ></div>

          <div>
            <h3 class="text-xl font-bold">Hubungi langsung</h3>
            <p class="mt-2 text-sm leading-relaxed text-white/70">
              Lebih suka mengobrol? Email atau telepon tim kami.
            </p>
          </div>

          <a
            class="group flex items-center gap-4 text-inherit no-underline"
            href="mailto:halo@rivarionfarma.example"
          >
            <span
              class="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-pistachio transition group-hover:bg-pistachio group-hover:text-delft-blue"
            >
              <svg class="w-5 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 6h16v12H4zM4 7l8 6 8-6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.7"
                />
              </svg>
            </span>
            <span>
              <small class="block text-[.7rem] text-white/60">Email</small>
              <strong class="block break-all text-sm">halo@rivarionfarma.example</strong>
            </span>
          </a>

          <a
            class="group flex items-center gap-4 text-inherit no-underline"
            href="tel:+622100000000"
          >
            <span
              class="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-pistachio transition group-hover:bg-pistachio group-hover:text-delft-blue"
            >
              <svg class="w-5 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a14 14 0 0 1-7-7l3-2-2-6Z"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.7"
                />
              </svg>
            </span>
            <span>
              <small class="block text-[.7rem] text-white/60">Telepon</small>
              <strong class="block text-sm">+62 21 0000 0000</strong>
            </span>
          </a>

          <div class="flex items-center gap-4">
            <span
              class="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-pistachio"
            >
              <svg class="w-5 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.7"
                />
                <circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="1.7" />
              </svg>
            </span>
            <span>
              <small class="block text-[.7rem] text-white/60">Lokasi Rivarion Farma</small>
              <strong class="block text-sm">Lihat titik lokasi di peta</strong>
            </span>
          </div>

          <div
            class="relative mt-auto min-h-[190px] overflow-hidden rounded-2xl border border-white/15"
          >
            <iframe
              class="block h-full min-h-[190px] w-full border-0"
              title="Peta lokasi Rivarion Farma"
              src="https://maps.google.com/maps?q=-3.207805%2C104.654861&output=embed"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
            <a
              href="https://maps.app.goo.gl/ZW4rt2DNpqugiz5G6"
              target="_blank"
              rel="noopener noreferrer"
              class="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-[.7rem] font-bold text-delft-blue shadow-lg transition hover:bg-pistachio"
            >
              Buka di Google Maps
            </a>
          </div>

          <p class="text-[.7rem] leading-relaxed text-white/50">
            Email dan nomor telepon masih berupa data demo.
          </p>
        </aside>

        <!-- Form -->
        <div v-reveal="{ delay: 100 }" class="p-8 md:p-10 max-[520px]:p-6">
          <!-- Terkirim -->
          <div
            v-if="status === 'sent'"
            class="grid min-h-[460px] place-items-center text-center"
            role="status"
            aria-live="polite"
          >
            <div class="max-w-[360px]">
              <span
                class="mx-auto grid size-20 place-items-center rounded-full bg-[#edf2e4] ring-8 ring-pistachio/20"
              >
                <svg
                  class="w-9 stroke-fern-green"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="m5 12.5 4.5 4.5L19 7.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.2"
                  />
                </svg>
              </span>
              <h3 class="mt-6 text-2xl font-extrabold tracking-[-.03em] text-delft-blue">
                Pesan terkirim
              </h3>
              <p class="mt-3 text-sm leading-relaxed text-slate-600">
                Terima kasih, {{ form.name }}. Tim Rivarion Farma akan membalas ke
                {{ form.email }} secepatnya.
              </p>
              <button
                type="button"
                class="mt-7 inline-flex items-center rounded-[.65rem] border border-fern-green/30 px-5 py-3 text-sm font-bold text-fern-green transition hover:bg-fern-green hover:text-white"
                @click="resetForm"
              >
                Kirim pesan lain
              </button>
            </div>
          </div>

          <!-- Form kosong -->
          <form v-else class="grid gap-5" @submit.prevent="submitForm">
            <div>
              <h3 class="text-xl font-bold text-delft-blue">Kirim pesan</h3>
              <p class="mt-1 text-sm text-slate-500">Kolom bertanda * wajib diisi.</p>
            </div>

            <div class="grid gap-5 sm:grid-cols-2">
              <label class="grid gap-2 text-sm font-semibold text-delft-blue">
                Nama lengkap *
                <input
                  v-model.trim="form.name"
                  :class="fieldClass"
                  type="text"
                  name="name"
                  autocomplete="name"
                  required
                  placeholder="Contoh: Rina Wulandari"
                />
              </label>
              <label class="grid gap-2 text-sm font-semibold text-delft-blue">
                Email *
                <input
                  v-model.trim="form.email"
                  :class="fieldClass"
                  type="email"
                  name="email"
                  autocomplete="email"
                  required
                  placeholder="nama@perusahaan.com"
                />
              </label>
            </div>

            <label class="grid gap-2 text-sm font-semibold text-delft-blue">
              Nomor telepon <span class="font-normal text-slate-400">(opsional)</span>
              <input
                v-model.trim="form.phone"
                :class="fieldClass"
                type="tel"
                name="phone"
                autocomplete="tel"
                placeholder="+62 812 0000 0000"
              />
            </label>

            <fieldset class="grid gap-2">
              <legend class="mb-2 text-sm font-semibold text-delft-blue">
                Apa yang ingin Anda tanyakan?
              </legend>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="topic in topics"
                  :key="topic"
                  type="button"
                  :aria-pressed="form.topic === topic"
                  class="rounded-full border px-4 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pistachio/40"
                  :class="
                    form.topic === topic
                      ? 'border-fern-green bg-fern-green text-white shadow-md shadow-fern-green/20'
                      : 'border-slate-200 bg-white text-delft-blue hover:border-pistachio'
                  "
                  @click="form.topic = topic"
                >
                  {{ topic }}
                </button>
              </div>
            </fieldset>

            <label class="grid gap-2 text-sm font-semibold text-delft-blue">
              Pesan *
              <textarea
                v-model.trim="form.message"
                :class="fieldClass"
                class="min-h-[140px] resize-y"
                name="message"
                required
                minlength="10"
                placeholder="Ceritakan kebutuhan Anda, misalnya produk yang dicari atau rencana kerja sama."
              ></textarea>
            </label>

            <div class="flex flex-wrap items-center justify-between gap-4">
              <p class="max-w-[260px] text-xs leading-relaxed text-slate-500">
                Data Anda hanya dipakai untuk membalas pesan ini.
              </p>
              <button
                type="submit"
                :disabled="status === 'sending'"
                class="inline-flex min-h-[3.15rem] items-center justify-center gap-3 rounded-[.65rem] bg-fern-green px-6 py-3 text-sm font-bold text-white shadow-lg shadow-fern-green/20 transition duration-200 hover:-translate-y-0.5 hover:bg-delft-blue disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {{ status === 'sending' ? 'Mengirim…' : 'Kirim pesan' }}
                <svg
                  v-if="status !== 'sending'"
                  class="w-[1.1rem] stroke-current"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.7"
                  />
                </svg>
                <svg
                  v-else
                  class="size-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="currentColor"
                    stroke-opacity=".3"
                    stroke-width="3"
                  />
                  <path
                    d="M21 12a9 9 0 0 0-9-9"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-width="3"
                  />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>

</template>
