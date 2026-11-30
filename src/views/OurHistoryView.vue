<script setup>
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'

const milestones = [
  {
    icon: 'flag',
    year: '2017',
    label: 'Awal berdiri',
    title: 'Langkah pertama Rivarion Farma',
    body: 'PT Rivarion Farma berdiri dengan semangat inovasi dan komitmen menyediakan produk kesehatan yang bermutu, aman, dan efektif bagi masyarakat.',
  },
  {
    icon: 'layers',
    label: 'Penguatan kapabilitas',
    title: 'Formulasi, produksi, dan diversifikasi',
    body: 'Perusahaan terus mengembangkan kapabilitas melalui pengembangan formulasi, teknologi produksi, serta diversifikasi produk untuk menjawab kebutuhan kesehatan yang semakin beragam.',
  },
  {
    icon: 'shield-check',
    label: 'Komitmen mutu',
    title: 'CPOB sebagai fondasi kerja',
    body: 'Dengan mengedepankan Cara Pembuatan Obat yang Baik (CPOB), mutu ditempatkan sebagai prioritas dalam setiap tahapan pengembangan dan proses produksi.',
  },
  {
    icon: 'network',
    label: 'Sistem terintegrasi',
    title: 'Pengawasan di setiap tahapan',
    body: 'Sistem manajemen mutu dikembangkan secara terintegrasi melalui pengawasan dan pengendalian proses, didukung oleh fungsi Produksi, Quality Assurance, Quality Control, serta Research and Development.',
  },
  {
    icon: 'trending-up',
    label: 'Langkah ke depan',
    title: 'Kapasitas, kompetensi, dan jangkauan',
    body: 'Rivarion Farma memperkuat kapasitas produksi, mengembangkan kompetensi sumber daya manusia, serta memperluas jangkauan distribusi agar produk kesehatan lebih mudah diakses.',
  },
]

const portfolio = [
  { label: 'Tablet', icon: 'tablet' },
  { label: 'Tablet salut', icon: 'coated' },
  { label: 'Kapsul', icon: 'capsule' },
  { label: 'Sirup', icon: 'bottle' },
  { label: 'Suspensi', icon: 'beaker' },
  { label: 'Sediaan topikal', icon: 'tube' },
  { label: 'Produk antikoagulan', icon: 'heart-pulse' },
  { label: 'Perawatan kulit', icon: 'sparkles' },
]
</script>

<template>
  <PageHeader
    image="/tentangkami.jpg"
    icon="history"
    eyebrow="Perjalanan perusahaan"
    title="Our History"
    subtitle="Sejarah PT Rivarion Farma — dari pengembangan sediaan tablet menuju portofolio produk farmasi yang terus berkembang dengan mutu sebagai prioritas."
  />

  <section class="bg-white py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="history-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="mx-auto mb-14 max-w-[700px] text-center">
        <p class="mb-3 inline-flex items-center justify-center gap-2.5 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
          <AppIcon name="history" :size="15" />
          Sejarah Rivarion Farma
        </p>
        <h2
          id="history-title"
          class="text-[clamp(2rem,3.4vw,2.9rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue"
        >
          Dari satu sediaan menuju <span class="text-fern-green">ragan solusi kesehatan</span>
        </h2>
        <p class="mt-4 text-[.95rem] leading-relaxed text-slate-600">
          Setiap tahapan perjalanan kami berangkat dari kebutuhan masyarakat dan dijalankan dengan
          komitmen terhadap mutu, inovasi, dan integritas.
        </p>
      </header>

      <ol
        class="relative grid gap-8 before:absolute before:bottom-8 before:left-[1.6rem] before:top-4 before:w-px before:bg-gradient-to-b before:from-fern-green/40 before:to-fern-green/5 before:content-[''] md:gap-10"
      >
        <li
          v-for="(item, index) in milestones"
          :key="item.title"
          v-reveal="{ delay: index * 80, x: 16 }"
          class="relative flex gap-5 md:gap-7"
        >
          <span
            class="relative z-10 grid size-[3.25rem] shrink-0 place-items-center rounded-full border border-fern-green/30 bg-white text-fern-green ring-8 ring-white"
            aria-hidden="true"
          >
            <AppIcon :name="item.icon" :size="22" />
          </span>
          <div class="group flex-1 rounded-2xl border border-slate-200 bg-[#f7f8f2] p-6 transition-colors hover:border-pistachio max-[520px]:p-5">
            <p class="inline-flex items-center gap-2.5 text-[.68rem] font-extrabold uppercase tracking-[.13em] text-fern-green">
              <span class="rounded-full bg-[#edf2e4] px-2 py-0.5 text-[.62rem] tracking-normal">
                {{ item.year ?? String(index + 1).padStart(2, '0') }}
              </span>
              {{ item.label }}
            </p>
            <h3 class="mt-2 text-lg font-bold leading-snug text-delft-blue">{{ item.title }}</h3>
            <p class="mt-2.5 text-sm leading-relaxed text-slate-600">{{ item.body }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <section class="bg-[#f7f8f2] py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="portfolio-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <div class="grid gap-10 md:grid-cols-[.9fr_1.1fr] md:gap-14">
        <div v-reveal="{ x: -18 }">
          <p class="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
            <AppIcon name="layers" :size="15" />
            Portofolio produk
          </p>
          <h2
            id="portfolio-title"
            class="text-[clamp(2rem,3.4vw,2.8rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue"
          >
            Ragam sediaan, <span class="text-fern-green">satu komitmen mutu</span>
          </h2>
          <p class="mt-4 text-sm leading-[1.9] text-slate-600">
            Portofolio perusahaan mencakup berbagai produk farmasi, mulai dari tablet, tablet salut,
            kapsul, sirup, suspensi, hingga sediaan topikal, serta pengembangan produk antikoagulan dan
            lini perawatan kulit.
          </p>
          <p class="mt-4 text-sm leading-[1.9] text-slate-600">
            Melalui inovasi, integritas, dan komitmen terhadap mutu, Rivarion Farma terus melangkah
            untuk menjadi perusahaan farmasi yang terpercaya dan berdaya saing dalam mendukung
            peningkatan kesehatan masyarakat Indonesia.
          </p>
        </div>

        <div
          v-reveal="{ delay: 100 }"
          class="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div
            v-for="(item, index) in portfolio"
            :key="item.label"
            class="flex min-h-[130px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-center text-sm font-semibold leading-snug text-delft-blue shadow-sm shadow-delft-blue/5 transition hover:border-pistachio hover:-translate-y-0.5"
            :style="{ transitionDelay: `${index * 25}ms` }"
          >
            <span class="grid size-10 place-items-center rounded-xl bg-[#edf2e4] text-fern-green" aria-hidden="true">
              <AppIcon :name="item.icon" :size="19" />
            </span>
            {{ item.label }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
