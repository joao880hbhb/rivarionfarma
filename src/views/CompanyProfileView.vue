<script setup>
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'

const highlights = [
  {
    icon: 'calendar',
    label: 'Berdiri sejak',
    value: '2017',
    note: 'Tumbuh bersama kebutuhan kesehatan masyarakat Indonesia.',
  },
  {
    icon: 'flask',
    label: 'Fokus pengembangan',
    value: 'Formulasi & teknologi sediaan',
    note: 'Memperluas portofolio sekaligus meningkatkan kemampuan produksi.',
  },
  {
    icon: 'shield-check',
    label: 'Fondasi mutu',
    value: 'CPOB',
    note: 'Cara Pembuatan Obat yang Baik diterapkan di setiap tahapan proses.',
  },
]

const capabilities = [
  { label: 'Tablet', icon: 'tablet' },
  { label: 'Tablet salut', icon: 'coated' },
  { label: 'Kapsul', icon: 'capsule' },
  { label: 'Sirup', icon: 'bottle' },
  { label: 'Suspensi', icon: 'beaker' },
  { label: 'Sediaan topikal', icon: 'tube' },
  { label: 'Antikoagulan', icon: 'heart-pulse' },
  { label: 'Alat kesehatan', icon: 'stethoscope' },
]

const functions = [
  {
    code: 'PROD',
    icon: 'factory',
    name: 'Produksi',
    description: 'Mengelola proses pembuatan sediaan farmasi sesuai standar dan jadwal yang terkendali.',
  },
  {
    code: 'QA',
    icon: 'clipboard-check',
    name: 'Quality Assurance',
    description: 'Memastikan sistem dan prosedur mutu dijalankan secara konsisten di seluruh lini.',
  },
  {
    code: 'QC',
    icon: 'test-tube',
    name: 'Quality Control',
    description: 'Menguji bahan baku, proses, dan produk jadi agar memenuhi spesifikasi yang ditetapkan.',
  },
  {
    code: 'R&D',
    icon: 'flask',
    name: 'Research & Development',
    description: 'Mengembangkan formulasi baru serta menyempurnakan teknologi sediaan yang ada.',
  },
]
</script>

<template>
  <PageHeader
    image="/tentangkami.jpg"
    icon="building"
    eyebrow="Tentang kami"
    title="Company Profile"
    subtitle="Sekilas Tentang Rivarion Farma — perusahaan farmasi yang menghadirkan produk kesehatan bermutu, aman, dan efektif melalui pengembangan formulasi dan sistem manajemen mutu."
  />

  <section class="bg-white py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="profile-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <div class="grid gap-10 md:grid-cols-[.9fr_1.1fr] md:gap-14">
        <div v-reveal="{ x: -18 }">
          <p class="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
            <AppIcon name="building" :size="15" />
            Sekilas tentang kami
          </p>
          <h2
            id="profile-title"
            class="text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[1.15] tracking-[-.045em] text-delft-blue max-[520px]:text-[2.15rem]"
          >
            <span class="text-fern-green">Sekilas Tentang</span> Rivarion Farma
          </h2>
          <p class="mt-5 text-sm leading-[1.9] text-slate-600">
            PT Rivarion Farma merupakan perusahaan farmasi yang berdiri sejak tahun 2017 dengan
            komitmen untuk menghadirkan produk kesehatan yang bermutu, aman, dan efektif. Berawal dari
            pengembangan sediaan tablet, Rivarion Farma terus memperluas portofolio produk serta
            mengembangkan kemampuan formulasi dan teknologi sediaan farmasi.
          </p>
          <p class="mt-4 text-sm leading-[1.9] text-slate-600">
            Komitmen tersebut diwujudkan melalui penerapan Cara Pembuatan Obat yang Baik (CPOB) dan
            sistem manajemen mutu yang terintegrasi, mulai dari pengembangan formulasi, pengendalian
            proses, hingga produk siap didistribusikan.
          </p>
        </div>

        <div class="grid gap-4">
          <article
            v-for="(item, index) in highlights"
            :key="item.label"
            v-reveal="{ delay: index * 90, x: 18 }"
            class="group flex gap-5 rounded-2xl border border-slate-200 bg-[#f7f8f2] p-5 transition-colors hover:border-pistachio max-[520px]:gap-4 max-[520px]:p-4"
          >
            <span
              class="grid size-11 shrink-0 place-items-center rounded-xl bg-[#edf2e4] text-fern-green transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              <AppIcon :name="item.icon" :size="21" />
            </span>
            <div>
              <p class="text-[.68rem] font-extrabold uppercase tracking-[.13em] text-fern-green">
                {{ String(index + 1).padStart(2, '0') }} · {{ item.label }}
              </p>
              <h3 class="mt-1 text-lg font-bold leading-snug text-delft-blue">{{ item.value }}</h3>
              <p class="mt-1.5 text-sm leading-relaxed text-slate-600">{{ item.note }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-[#f7f8f2] py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="capability-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="mx-auto mb-12 max-w-[680px] text-center">
        <p class="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
          <AppIcon name="layers" :size="15" />
          Kapabilitas perusahaan
        </p>
        <h2
          id="capability-title"
          class="text-[clamp(2rem,3.4vw,2.8rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue"
        >
          Portofolio <span class="text-fern-green">& Fungsi Pendukung</span>
        </h2>
        <p class="mt-4 text-[.95rem] leading-relaxed text-slate-600">
          Berbagai sediaan farmasi dikembangkan dan diproduksi dengan dukungan fungsi yang menjaga
          mutu di setiap tahapan.
        </p>
      </header>

      <div v-reveal="{ y: 20 }" class="flex flex-wrap justify-center gap-2.5">
        <span
          v-for="item in capabilities"
          :key="item.label"
          class="inline-flex items-center gap-2 rounded-full border border-fern-green/20 bg-white px-4 py-2 text-sm font-semibold text-delft-blue shadow-sm shadow-delft-blue/5 transition-colors hover:border-pistachio hover:text-fern-green"
        >
          <AppIcon :name="item.icon" :size="15" class="text-fern-green" />
          {{ item.label }}
        </span>
      </div>

      <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="(fn, index) in functions"
          :key="fn.code"
          v-reveal="{ delay: index * 80, y: 22 }"
          class="group rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-delft-blue/5 transition-colors hover:border-pistachio"
        >
          <div class="flex items-center justify-between gap-3">
            <span
              class="grid size-11 place-items-center rounded-xl bg-[#edf2e4] text-fern-green transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              <AppIcon :name="fn.icon" :size="21" />
            </span>
            <span
              class="inline-grid h-7 place-items-center rounded-full bg-[#e9edf7] px-2.5 text-[.65rem] font-extrabold tracking-wide text-delft-blue"
            >
              {{ fn.code }}
            </span>
          </div>
          <h3 class="mt-4 text-base font-bold text-delft-blue">{{ fn.name }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ fn.description }}</p>
        </article>
      </div>

      <div v-reveal class="mt-12 flex flex-wrap justify-center gap-4">
        <RouterLink
          to="/our-history"
          class="inline-flex items-center gap-2.5 rounded-[.65rem] bg-fern-green px-5 py-3 text-sm font-bold text-white shadow-lg shadow-fern-green/20 transition hover:-translate-y-0.5 hover:bg-delft-blue"
        >
          Lihat sejarah perusahaan
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
        <RouterLink
          to="/vision-mission"
          class="inline-flex items-center gap-2.5 rounded-[.65rem] border border-fern-green/30 px-5 py-3 text-sm font-bold text-fern-green transition hover:bg-fern-green hover:text-white"
        >
          <AppIcon name="compass" :size="16" />
          Visi & Misi
        </RouterLink>
        <RouterLink
          to="/logo-philosophy"
          class="inline-flex items-center gap-2.5 rounded-[.65rem] border border-fern-green/30 px-5 py-3 text-sm font-bold text-fern-green transition hover:bg-fern-green hover:text-white"
        >
          <AppIcon name="palette" :size="16" />
          Filosofi Logo
        </RouterLink>
      </div>
    </div>
  </section>
</template>
