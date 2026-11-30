<script setup>
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'

const programs = [
  {
    no: '01',
    title: 'Edukasi Kesehatan',
    icon: 'book-open',
    image: '/home/Edukasi%20Kesehatan.jpg',
    accent: 'bg-[#edf2e4] text-fern-green',
    lead: 'Informasi yang jelas membantu masyarakat membuat keputusan yang lebih aman.',
    description:
      'Rivarion Farma berbagi pengetahuan tentang penggunaan obat yang rasional, pentingnya membaca label, penyimpanan produk, dan peran konsultasi dengan tenaga kesehatan. Materi disampaikan dengan bahasa yang sederhana agar mudah dipahami dan langsung diterapkan dalam keseharian.',
    focus: [
      'Sosialisasi penggunaan obat secara bijak dan sesuai anjuran',
      'Edukasi dosis, indikasi, serta kemungkinan efek samping',
      'Panduan penyimpanan dan pembuangan produk yang benar',
      'Kolaborasi dengan apotek dan tenaga kesehatan',
    ],
    facts: [
      { label: 'Tujuan', value: 'Literasi kesehatan' },
      { label: 'Pendekatan', value: 'Materi aplikatif' },
      { label: 'Manfaat', value: 'Penggunaan tepat' },
    ],
  },
  {
    no: '02',
    title: 'Kepedulian Masyarakat',
    icon: 'users',
    image: '/home/Kepedulian%20Masyarakat.png',
    accent: 'bg-[#e8eef5] text-[#45698d]',
    lead: 'Kesehatan tumbuh ketika komunitas dan dunia usaha bergerak bersama.',
    description:
      'Kami percaya dampak positif lahir dari kolaborasi yang dekat dengan masyarakat. Melalui kegiatan sosial, pemeriksaan kesehatan dasar, dan dukungan pada komunitas sekitar, Rivarion Farma berusaha hadir bukan hanya sebagai produsen obat, tetapi juga sebagai mitra pembangunan kesehatan.',
    focus: [
      'Pemeriksaan kesehatan dasar dan skrining sederhana',
      'Dukungan kegiatan sosial dan kemanusiaan',
      'Kolaborasi dengan komunitas serta perangkat daerah',
      'Pemberdayaan warga di sekitar lingkungan perusahaan',
    ],
    facts: [
      { label: 'Tujuan', value: 'Dampak komunitas' },
      { label: 'Pendekatan', value: 'Kolaborasi lokal' },
      { label: 'Manfaat', value: 'Kesehatan bersama' },
    ],
  },
  {
    no: '03',
    title: 'Lingkungan Berkelanjutan',
    icon: 'leaf',
    image: '/home/Lingkungan%20Berkelanjutan.png',
    accent: 'bg-beige text-[#7d6a36]',
    lead: 'Proses yang bertanggung jawab dimulai dari kebiasaan kecil di dalam dan luar fasilitas.',
    description:
      'Rivarion Farma mengupayakan praktik operasional yang lebih ramah lingkungan melalui pengelolaan limbah, efisiensi sumber daya, dan pembiasaan perilaku kerja yang sadar lingkungan. Komitmen ini dijalankan secara bertahap dan konsisten sebagai bagian dari tanggung jawab perusahaan.',
    focus: [
      'Pengelolaan limbah dan kemasan secara bertanggung jawab',
      'Efisiensi penggunaan air, energi, dan bahan baku',
      'Pembiasaan kerja ramah lingkungan di fasilitas perusahaan',
      'Dukungan pada kegiatan konservasi dan penghijauan',
    ],
    facts: [
      { label: 'Tujuan', value: 'Operasional hijau' },
      { label: 'Pendekatan', value: 'Perbaikan bertahap' },
      { label: 'Manfaat', value: 'Lingkungan lestari' },
    ],
  },
]

const principles = [
  {
    icon: 'heart-pulse',
    title: 'Berpihak pada kesehatan',
    text: 'Setiap kegiatan diarahkan untuk memberi manfaat nyata bagi kesehatan masyarakat.',
  },
  {
    icon: 'network',
    title: 'Bergandeng tangan',
    text: 'Kolaborasi dengan komunitas, mitra, dan tenaga kesehatan menjadi kekuatan utama.',
  },
  {
    icon: 'shield-check',
    title: 'Konsisten dan bertanggung jawab',
    text: 'Komitmen dijalankan dengan langkah yang terukur dan dapat dipertanggungjawabkan.',
  },
]
</script>

<template>
  <PageHeader
    image="/home/Kepedulian%20Masyarakat.png"
    icon="leaf"
    eyebrow="Tentang kami"
    title="Corporate Social Responsibility"
    subtitle="Rivarion Farma percaya bahwa kepedulian terhadap kesehatan, masyarakat, dan lingkungan adalah bagian dari perjalanan menuju masa depan yang lebih baik."
  />

  <section class="bg-white py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="csr-overview-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <div class="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
        <div v-reveal="{ x: -18 }">
          <p
            class="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green"
          >
            <AppIcon name="network" :size="15" />
            Tanggung jawab bersama
          </p>
          <h2
            id="csr-overview-title"
            class="text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[1.15] tracking-[-.045em] text-delft-blue max-[520px]:text-[2.15rem]"
          >
            Produk yang baik <span class="text-fern-green">berdampak lebih jauh</span>
          </h2>
          <p class="mt-5 text-sm leading-[1.9] text-slate-600">
            Tanggung jawab sosial perusahaan tidak berhenti di proses produksi dan distribusi. Bagi
            Rivarion Farma, kehadiran perusahaan dinilai dari bagaimana ilmu, produk, dan sumber daya
            yang dimiliki bisa memberi manfaat bagi lingkungan sekitar.
          </p>
          <p class="mt-4 text-sm leading-[1.9] text-slate-600">
            Karena itu, kami menjalankan tiga pilar kegiatan: edukasi kesehatan, kepedulian
            masyarakat, dan lingkungan berkelanjutan. Ketiganya saling melengkapi dan dijalankan
            dengan pendekatan yang dekat dengan kebutuhan masyarakat.
          </p>
        </div>

        <div v-reveal="{ delay: 100 }" class="grid gap-3">
          <div
            v-for="principle in principles"
            :key="principle.title"
            class="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#f7f8f2] p-5"
          >
            <span
              class="grid size-11 shrink-0 place-items-center rounded-xl bg-fern-green/10 text-fern-green"
              aria-hidden="true"
            >
              <AppIcon :name="principle.icon" :size="20" />
            </span>
            <div>
              <h3 class="font-bold text-delft-blue">{{ principle.title }}</h3>
              <p class="mt-1 text-sm leading-relaxed text-slate-600">{{ principle.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-[#f7f8f2] py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-label="Program CSR">
    <div class="mx-auto grid w-full max-w-[1180px] gap-14 px-6 max-[520px]:px-4">
      <article
        v-for="(program, index) in programs"
        :key="program.no"
        v-reveal="{ y: 24, delay: index * 80 }"
        class="grid items-center gap-8 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-lg shadow-delft-blue/5 md:grid-cols-[1fr_1fr] md:gap-12 md:p-7 lg:grid-cols-[1.05fr_.95fr]"
        :class="index % 2 === 1 ? 'md:[&>div:first-child]:order-2' : ''"
      >
        <div class="relative overflow-hidden rounded-[1.4rem] bg-delft-blue">
          <img
            :src="program.image"
            :alt="`Dokumentasi program ${program.title}`"
            loading="lazy"
            class="h-64 w-full object-cover transition duration-700 hover:scale-105 md:h-[22rem]"
          />
          <span
            class="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[.65rem] font-extrabold uppercase tracking-[.12em] text-delft-blue backdrop-blur"
          >
            Program {{ program.no }}
          </span>
          <span
            class="pointer-events-none absolute inset-0 bg-gradient-to-t from-delft-blue/40 via-transparent to-transparent"
            aria-hidden="true"
          ></span>
        </div>

        <div>
          <span
            class="grid size-12 place-items-center rounded-2xl"
            :class="program.accent"
            aria-hidden="true"
          >
            <AppIcon :name="program.icon" :size="22" />
          </span>
          <p class="mt-5 text-[.68rem] font-extrabold uppercase tracking-[.14em] text-fern-green">
            Pilar CSR {{ program.no }}
          </p>
          <h2 class="mt-2 text-[clamp(1.7rem,2.6vw,2.3rem)] font-extrabold leading-tight tracking-[-.04em] text-delft-blue">
            {{ program.title }}
          </h2>
          <p class="mt-3 text-sm font-semibold leading-relaxed text-fern-green">
            {{ program.lead }}
          </p>
          <p class="mt-3 text-sm leading-[1.85] text-slate-600">{{ program.description }}</p>

          <div class="mt-6 rounded-2xl border border-slate-200 bg-[#f7f8f2] p-5">
            <p class="text-[.68rem] font-extrabold uppercase tracking-[.14em] text-fern-green">
              Fokus kegiatan
            </p>
            <ul class="mt-3 space-y-2.5">
              <li
                v-for="point in program.focus"
                :key="point"
                class="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
              >
                <AppIcon name="check" :size="16" class="mt-0.5 shrink-0 text-fern-green" />
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-5 grid gap-3 sm:grid-cols-3">
            <div
              v-for="fact in program.facts"
              :key="fact.label"
              class="rounded-xl border border-slate-200 bg-white p-3.5"
            >
              <p class="text-[.62rem] font-extrabold uppercase tracking-[.12em] text-slate-400">
                {{ fact.label }}
              </p>
              <p class="mt-1 text-sm font-bold leading-snug text-delft-blue">{{ fact.value }}</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>

  <section class="bg-white py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="csr-quote-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <div
        v-reveal
        class="relative isolate overflow-hidden rounded-[2rem] bg-delft-blue px-8 py-12 text-white shadow-xl shadow-delft-blue/15 md:px-14 md:py-14"
      >
        <div
          class="pointer-events-none absolute -right-24 -top-32 -z-10 size-80 rounded-full border border-white/10"
          aria-hidden="true"
        ></div>
        <div
          class="pointer-events-none absolute -bottom-32 -left-20 -z-10 size-72 rounded-full bg-fern-green/15 blur-3xl"
          aria-hidden="true"
        ></div>
        <p class="text-xs font-extrabold uppercase tracking-[.14em] text-pistachio">
          Komitmen kami
        </p>
        <h2
          id="csr-quote-title"
          class="mt-4 max-w-[760px] text-[clamp(1.7rem,3.2vw,2.5rem)] font-bold leading-tight tracking-[-.035em]"
        >
          "Produk yang baik seharusnya tidak berhenti di apotek. Ia juga harus ikut membuat
          lingkungan sekitarnya lebih sehat."
        </h2>
        <p class="mt-5 max-w-[680px] text-sm leading-relaxed text-white/70">
          Pernyataan ini menjadi pengingat bahwa setiap langkah dalam riset, produksi, dan
          distribusi memiliki hubungan dengan kesehatan masyarakat yang lebih luas.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink
            to="/company-profile"
            class="inline-flex items-center gap-2.5 rounded-[.65rem] bg-pistachio px-5 py-3 text-sm font-bold text-delft-blue transition hover:bg-white"
          >
            Kenali Rivarion
            <AppIcon name="arrow-right" :size="16" />
          </RouterLink>
          <RouterLink
            to="/products"
            class="inline-flex items-center gap-2.5 rounded-[.65rem] border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-delft-blue"
          >
            Lihat produk kami
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
