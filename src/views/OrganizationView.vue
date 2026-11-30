<script setup>
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'

const board = {
  role: 'Pengawas Perusahaan',
  name: 'Dewan Komisaris',
  description:
    'Mengawasi kebijakan, kinerja, dan tata kelola perusahaan serta memberikan arahan strategis kepada Direktur Utama.',
  photoBg: 'bg-[#eaf0dc]',
  photo: '/organisasi/komisaris.jpg',
}

const president = {
  role: 'Direksi Perusahaan',
  name: 'Direktur Utama',
  description:
    'Memimpin strategi, kebijakan, dan seluruh kegiatan perusahaan serta mengoordinasikan setiap direktorat.',
  photoBg: 'bg-white/10',
  photo: '/organisasi/dirut.jpg',
}

const directors = [
  {
    name: 'Direktur Teknik & Operasional',
    division: 'Technical & Operational Division',
    description: 'Pengembangan, produksi, dan pengawasan mutu.',
    photoBg: 'bg-[#eaf0dc]',
    photo: '/organisasi/dir%20teknik.jpg',
    accent: 'bg-fern-green',
  },
  {
    name: 'Direktur Komersial',
    division: 'Commercial Division',
    description: 'Pemasaran, pengadaan, penjualan, dan distribusi.',
    photoBg: 'bg-[#e8eef5]',
    photo: '/organisasi/dir%20kom.jpg',
    accent: 'bg-delft-blue',
  },
  {
    name: 'Direktur Keuangan & Umum',
    division: 'Finance & General Affairs Division',
    description: 'Keuangan, legalitas, SDM, dan administrasi.',
    photoBg: 'bg-beige',
    photo: '/organisasi/dir%20uang.jpg',
    accent: 'bg-carolina-blue',
  },
]

const directorates = [
  {
    name: 'Direktorat Teknik & Operasional',
    division: 'Technical & Operational Division',
    icon: 'factory',
    accent: 'bg-fern-green',
    photo: '/organisasi/dir%20teknik.jpg',
    contain: false,
    departments: [
      { icon: 'shield-check', name: 'Quality Assurance (QA)', note: 'Penjaminan mutu' },
      { icon: 'test-tube', name: 'Quality Control (QC)', note: 'Pengujian mutu' },
      { icon: 'flask', name: 'Research & Development', note: 'Pengembangan produk' },
      { icon: 'layers', name: 'PPIC & Gudang', note: 'Perencanaan dan persediaan' },
      { icon: 'factory', name: 'Engineering / Technical', note: 'Fasilitas dan peralatan' },
      { icon: 'eye', name: 'Pharmacovigilance', note: 'Pemantauan keamanan obat' },
      { icon: 'capsule', name: 'Produksi Sediaan Padat', note: 'Tablet, kapsul, dan serbuk' },
      { icon: 'bottle', name: 'Produksi Sediaan Cair', note: 'Sirup, suspensi, dan larutan' },
      { icon: 'tube', name: 'Produksi Semisolid & Topikal', note: 'Krim, gel, dan losion' },
      { icon: 'package', name: 'Pengemasan', note: 'Pengemasan produk jadi' },
    ],
  },
  {
    name: 'Direktorat Komersial',
    division: 'Commercial Division',
    icon: 'truck',
    accent: 'bg-delft-blue',
    photo: '/organisasi/dir%20kom.jpg',
    contain: false,
    departments: [
      { icon: 'wallet', name: 'Purchasing & Marketing', note: 'Pengadaan dan pemasaran' },
      { icon: 'trending-up', name: 'Sales & Distribusi', note: 'Penjualan dan penyaluran produk' },
      { icon: 'stethoscope', name: 'Medical Affairs', note: 'Informasi medis dan ilmiah' },
    ],
  },
  {
    name: 'Direktorat Keuangan & Umum',
    division: 'Finance & General Affairs Division',
    icon: 'scale',
    accent: 'bg-carolina-blue',
    photo: '/organisasi/dir%20uang.jpg',
    contain: false,
    departments: [
      { icon: 'scale', name: 'Legal & Registration', note: 'Legalitas dan registrasi produk' },
      { icon: 'wallet', name: 'Finance & Accounting', note: 'Keuangan dan akuntansi' },
      { icon: 'graduation-cap', name: 'HRD & General Affairs', note: 'SDM dan urusan umum' },
      { icon: 'leaf', name: 'K3 & Kesehatan Lingkungan', note: 'Keselamatan dan lingkungan' },
      { icon: 'monitor', name: 'Information Technology', note: 'Sistem informasi dan teknologi' },
    ],
  },
]
</script>

<template>
  <PageHeader
    image="/tentangkami.jpg"
    icon="network"
    eyebrow="Tata kelola perusahaan"
    title="Struktur Organisasi"
    subtitle="Struktur organisasi PT Rivarion Farma — dari Dewan Komisaris dan Direksi hingga direktorat serta departemen yang menjalankan fungsi operasional perusahaan."
  />

  <!-- ═════════════ 1. PIMPINAN (gaya kartu home) ═════════════ -->
  <section class="relative overflow-hidden bg-white py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="leadership-title">
    <div class="pointer-events-none absolute -left-40 top-24 size-[30rem] rounded-full border border-fern-green/10" aria-hidden="true"></div>
    <div class="pointer-events-none absolute -right-24 bottom-10 size-72 rounded-full border border-dashed border-fern-green/20" aria-hidden="true"></div>

    <div class="relative mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="mx-auto mb-14 max-w-[680px] text-center max-[520px]:mb-9">
        <p class="mb-3 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
          1. Pimpinan perusahaan
        </p>
        <h2
          id="leadership-title"
          class="text-[clamp(2.1rem,4vw,3rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue max-[520px]:text-[2.15rem]"
        >
          Dewan Komisaris <span class="text-fern-green">& Direksi</span>
        </h2>
        <p class="mt-4 text-[.95rem] leading-relaxed text-slate-600">
          Pengawasan dan kepemimpinan menjadi fondasi tata kelola sebelum dijalankan oleh masing-masing direktorat.
        </p>
      </header>

      <div aria-label="Pimpinan Rivarion Farma">
        <div v-reveal class="mx-auto max-w-[720px]">
          <article class="flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-delft-blue/5 sm:flex-row sm:items-center sm:p-7">
            <div class="mx-auto shrink-0 sm:mx-0">
              <div class="grid size-24 place-items-center overflow-hidden rounded-full ring-4 ring-pistachio/25" :class="board.photoBg">
                <img class="size-full object-cover object-top" :src="board.photo" :alt="'Foto ' + board.name" />
              </div>
            </div>
            <div class="text-center sm:text-left">
              <p class="text-[.7rem] font-extrabold uppercase tracking-[.14em] text-fern-green">{{ board.role }}</p>
              <h3 class="mt-1 text-xl font-bold text-delft-blue">{{ board.name }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ board.description }}</p>
            </div>
          </article>
        </div>

        <div class="mx-auto h-10 w-px bg-gradient-to-b from-fern-green/50 to-fern-green/20" aria-hidden="true"></div>

        <div v-reveal="{ delay: 90 }" class="mx-auto max-w-[720px]">
          <article class="flex flex-col gap-5 rounded-3xl bg-delft-blue p-6 text-white shadow-xl shadow-delft-blue/20 sm:flex-row sm:items-center sm:p-7">
            <div class="mx-auto shrink-0 sm:mx-0">
              <div class="grid size-24 place-items-center overflow-hidden rounded-full ring-4 ring-pistachio/20" :class="president.photoBg">
                <img class="size-full object-cover object-top" :src="president.photo" :alt="'Foto ' + president.name" />
              </div>
            </div>
            <div class="text-center sm:text-left">
              <p class="text-[.7rem] font-extrabold uppercase tracking-[.14em] text-pistachio">{{ president.role }}</p>
              <h3 class="mt-1 text-xl font-bold">{{ president.name }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-white/75">{{ president.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>

  <!-- ═════════════ 2. DIREKTORAT (kartu foto, gaya home) ═════════════ -->
  <section class="bg-[#f7f8f2] py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="directorate-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="mx-auto mb-14 max-w-[680px] text-center max-[520px]:mb-9">
        <p class="mb-3 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
          2. Direktorat
        </p>
        <h2
          id="directorate-title"
          class="text-[clamp(2.1rem,4vw,3rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue max-[520px]:text-[2.15rem]"
        >
          Tiga <span class="text-fern-green">Direktorat Utama</span>
        </h2>
        <p class="mt-4 text-[.95rem] leading-relaxed text-slate-600">
          Setiap direktorat memimpin kelompok fungsi yang saling mendukung kelancaran operasional perusahaan.
        </p>
      </header>

      <div
        class="grid grid-cols-1 gap-6 md:grid-cols-3 lg:pt-10 lg:before:absolute lg:before:left-[16.66%] lg:before:right-[16.66%] lg:before:top-0 lg:before:h-px lg:before:bg-fern-green/30 lg:before:content-[''] lg:relative"
      >
        <article
          v-for="(dir, index) in directors"
          :key="dir.name"
          v-reveal="{ delay: index * 90, y: 26 }"
          class="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-lg shadow-delft-blue/5 lg:before:absolute lg:before:-top-10 lg:before:left-1/2 lg:before:h-10 lg:before:w-px lg:before:bg-fern-green/30 lg:before:content-[''] lg:overflow-visible"
        >
          <div class="mx-auto grid size-24 place-items-center overflow-hidden rounded-full ring-4 ring-pistachio/20" :class="dir.photoBg">
            <img class="size-full object-cover object-top" :src="dir.photo" :alt="'Foto ' + dir.name" />
          </div>
          <div class="mt-5">
            <div class="mx-auto mb-4 h-1 w-12 rounded-full" :class="dir.accent"></div>
            <p class="text-[.62rem] font-extrabold uppercase tracking-[.13em] text-fern-green">{{ dir.division }}</p>
            <h3 class="mt-1.5 text-lg font-bold leading-snug text-delft-blue">{{ dir.name }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ dir.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- ═════════════ 3. DEPARTEMEN — blok foto bergaya case study ═════════════ -->
  <section class="relative overflow-hidden bg-white py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="department-title">
    <div class="pointer-events-none absolute -right-40 top-32 size-[30rem] rounded-full border border-fern-green/10" aria-hidden="true"></div>

    <div class="relative mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="mx-auto mb-14 max-w-[720px] text-center max-[520px]:mb-9">
        <p class="mb-3 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
          3. Departemen dan fungsi kerja
        </p>
        <h2
          id="department-title"
          class="text-[clamp(2.1rem,4vw,3rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue max-[520px]:text-[2.15rem]"
        >
          Fungsi di Balik <span class="text-fern-green">Setiap Direktorat</span>
        </h2>
        <p class="mt-4 text-[.95rem] leading-relaxed text-slate-600">
          Di bawah masing-masing direktorat terdapat departemen yang menjalankan fungsi operasional perusahaan.
        </p>
      </header>

      <div class="grid gap-14 md:gap-16">
        <article
          v-for="(dir, index) in directorates"
          :key="dir.name"
          class="grid items-center gap-7 lg:grid-cols-2 lg:gap-12"
        >
          <!-- Panel foto -->
          <div
            v-reveal="{ x: index % 2 === 0 ? -20 : 20 }"
            class="relative isolate min-h-[320px] overflow-hidden rounded-[2rem] bg-[#eaf0dc] shadow-xl shadow-delft-blue/10 md:min-h-[380px]"
            :class="index % 2 === 1 ? 'lg:order-2' : ''"
          >
            <img
              :src="dir.photo"
              alt=""
              class="absolute inset-0 size-full"
              :class="dir.contain ? 'object-contain object-bottom p-6' : 'object-cover object-[center_45%] saturate-[.85]'"
              aria-hidden="true"
            />
            <div
              class="pointer-events-none absolute inset-0 bg-gradient-to-t from-delft-blue/85 via-delft-blue/20 to-transparent"
              aria-hidden="true"
            ></div>
            <span
              class="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[.65rem] font-extrabold uppercase tracking-[.12em] text-fern-green backdrop-blur-sm"
            >
              <AppIcon :name="dir.icon" :size="14" />
              {{ String(index + 1).padStart(2, '0') }} / {{ String(directorates.length).padStart(2, '0') }}
            </span>
            <div class="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <p class="text-[.68rem] font-extrabold uppercase tracking-[.14em] text-pistachio">
                {{ dir.division }}
              </p>
              <h3 class="mt-2 text-[clamp(1.5rem,2.6vw,2.15rem)] font-extrabold leading-tight tracking-[-.035em] text-white">
                {{ dir.name }}
              </h3>
            </div>
          </div>

          <!-- Daftar departemen -->
          <div v-reveal="{ delay: 100 }" class="rounded-[2rem] border border-slate-200 bg-[#f7f8f2] p-5 shadow-lg shadow-delft-blue/5 md:p-6">
            <div class="mb-5 flex items-center gap-3 px-1">
              <span class="grid size-10 place-items-center rounded-xl bg-[#edf2e4] text-fern-green" aria-hidden="true">
                <AppIcon :name="dir.icon" :size="19" />
              </span>
              <div>
                <p class="text-[.62rem] font-extrabold uppercase tracking-[.13em] text-fern-green">
                  Fungsi operasional
                </p>
                <p class="text-sm font-bold text-delft-blue">{{ dir.departments.length }} departemen</p>
              </div>
              <span class="ml-auto h-1 w-12 rounded-full" :class="dir.accent" aria-hidden="true"></span>
            </div>

            <ul class="grid gap-2.5">
              <li
                v-for="(dept, deptIndex) in dir.departments"
                :key="dept.name"
                class="group flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 transition-colors hover:border-pistachio"
              >
                <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-[#edf2e4] text-fern-green" aria-hidden="true">
                  <AppIcon :name="dept.icon" :size="17" />
                </span>
                <div class="min-w-0">
                  <p class="text-sm font-bold leading-snug text-delft-blue">
                    <span class="mr-1.5 text-[.68rem] font-extrabold text-fern-green/60">
                      {{ String(deptIndex + 1).padStart(2, '0') }}
                    </span>
                    {{ dept.name }}
                  </p>
                  <p class="mt-0.5 text-xs leading-relaxed text-slate-500">{{ dept.note }}</p>
                </div>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
