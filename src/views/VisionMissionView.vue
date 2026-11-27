<script setup>
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'

const vision =
  'Menjadi perusahaan farmasi yang terpercaya, inovatif, dan berdaya saing tinggi di Indonesia dalam menghasilkan produk kesehatan yang bermutu, aman, efektif, serta terjangkau untuk meningkatkan kualitas hidup masyarakat.'

const missions = [
  {
    icon: 'factory',
    text: 'Memproduksi berbagai sediaan farmasi yang bermutu, aman, dan efektif sesuai dengan standar Cara Pembuatan Obat yang Baik (CPOB) serta ketentuan regulasi yang berlaku.',
  },
  {
    icon: 'lightbulb',
    text: 'Mengembangkan formulasi, teknologi, dan inovasi produk farmasi secara berkelanjutan untuk memenuhi kebutuhan kesehatan masyarakat yang terus berkembang.',
  },
  {
    icon: 'truck',
    text: 'Menjamin ketersediaan dan keterjangkauan produk farmasi melalui sistem produksi dan distribusi yang efektif serta menjangkau berbagai wilayah Indonesia.',
  },
  {
    icon: 'graduation-cap',
    text: 'Meningkatkan kompetensi sumber daya manusia melalui pendidikan, pelatihan, dan pengembangan profesionalisme yang berorientasi pada mutu dan keselamatan pasien.',
  },
  {
    icon: 'shield-check',
    text: 'Menerapkan sistem manajemen mutu secara konsisten pada seluruh aspek operasional perusahaan guna menjamin kualitas produk dan kepuasan konsumen.',
  },
  {
    icon: 'leaf',
    text: 'Menjalankan kegiatan usaha secara etis, transparan, dan bertanggung jawab dengan memperhatikan aspek sosial serta kelestarian lingkungan.',
  },
]

const values = [
  {
    icon: 'shield-check',
    title: 'Mutu',
    description: 'Standar kualitas dijaga di setiap tahap, dari formulasi hingga produk sampai ke masyarakat.',
  },
  {
    icon: 'lightbulb',
    title: 'Inovasi',
    description: 'Pengembangan formulasi dan teknologi dilakukan secara berkelanjutan untuk menjawab kebutuhan yang berubah.',
  },
  {
    icon: 'scale',
    title: 'Integritas',
    description: 'Kegiatan usaha dijalankan secara etis, transparan, dan bertanggung jawab.',
  },
  {
    icon: 'leaf',
    title: 'Keberlanjutan',
    description: 'Pertumbuhan perusahaan diimbangi dengan kepedulian sosial dan kelestarian lingkungan.',
  },
]
</script>

<template>
  <PageHeader
    image="/tentangkami.jpg"
    icon="compass"
    eyebrow="Arah perusahaan"
    title="Visi & Misi"
    subtitle="Visi dan misi PT Rivarion Farma menjadi pedoman dalam menghadirkan produk kesehatan yang bermutu, aman, efektif, dan terjangkau bagi masyarakat Indonesia."
  />

  <section class="bg-white py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="vision-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <div class="grid gap-6 lg:grid-cols-[.85fr_1.15fr] lg:gap-10">
        <article
          v-reveal="{ x: -18 }"
          class="relative isolate overflow-hidden rounded-[2rem] bg-delft-blue p-8 text-white shadow-xl shadow-delft-blue/15 md:p-10"
        >
          <div
            class="pointer-events-none absolute -right-24 -top-24 -z-10 size-72 rounded-full border border-white/10"
            aria-hidden="true"
          ></div>
          <div class="flex items-center gap-3">
            <span class="grid size-9 place-items-center rounded-xl bg-white/10 text-pistachio" aria-hidden="true">
              <AppIcon name="eye" :size="18" />
            </span>
            <p class="text-xs font-extrabold uppercase tracking-[.14em] text-pistachio">Visi</p>
          </div>
          <svg class="mt-6 w-9 fill-pistachio/50" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9.5 5C6.5 6.8 5 9.2 5 12.2V18h6v-6H8.2c0-1.8.8-3.2 2.5-4.4L9.5 5Zm9 0c-3 1.8-4.5 4.2-4.5 7.2V18h6v-6h-2.8c0-1.8.8-3.2 2.5-4.4L18.5 5Z" />
          </svg>
          <h2
            id="vision-title"
            class="mt-5 text-[clamp(1.5rem,2.6vw,2.15rem)] font-bold leading-[1.35] tracking-[-.03em]"
          >
            {{ vision }}
          </h2>
        </article>

        <div v-reveal="{ delay: 100 }">
          <p class="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
            <AppIcon name="check" :size="15" />
            Komitmen kami
          </p>
          <h2
            class="text-[clamp(1.9rem,3vw,2.6rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue"
          >
            Misi <span class="text-fern-green">Perusahaan</span>
          </h2>
          <ol class="mt-6 grid gap-3">
            <li
              v-for="(item, index) in missions"
              :key="index"
              class="group flex gap-4 rounded-2xl border border-slate-200 bg-[#f7f8f2] p-5 transition-colors hover:border-pistachio"
            >
              <span
                class="grid size-10 shrink-0 place-items-center rounded-xl bg-[#edf2e4] text-fern-green transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                <AppIcon :name="item.icon" :size="19" />
              </span>
              <div>
                <p class="text-[.62rem] font-extrabold uppercase tracking-[.13em] text-fern-green/80">
                  Misi {{ String(index + 1).padStart(2, '0') }}
                </p>
                <p class="mt-1 text-sm leading-relaxed text-slate-600">{{ item.text }}</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-[#f7f8f2] py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="values-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="mx-auto mb-12 max-w-[680px] text-center">
        <p class="mb-3 inline-flex items-center justify-center gap-2.5 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
          <AppIcon name="sparkles" :size="15" />
          Nilai yang kami jaga
        </p>
        <h2
          id="values-title"
          class="text-[clamp(2rem,3.4vw,2.8rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue"
        >
          Prinsip dalam <span class="text-fern-green">setiap langkah</span>
        </h2>
      </header>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="(value, index) in values"
          :key="value.title"
          v-reveal="{ delay: index * 80, y: 22 }"
          class="group rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-delft-blue/5 transition-colors hover:border-pistachio"
        >
          <span
            class="grid size-11 place-items-center rounded-xl bg-[#edf2e4] text-fern-green transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          >
            <AppIcon :name="value.icon" :size="21" />
          </span>
          <h3 class="mt-5 text-lg font-bold text-delft-blue">{{ value.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ value.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
