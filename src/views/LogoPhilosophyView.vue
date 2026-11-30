<script setup>
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'

const philosophies = [
  {
    no: '01',
    icon: 'sparkles',
    tag: 'Nama & identitas',
    title: 'Rivarion Farma',
    accent: 'bg-[#edf2e4] text-fern-green',
    text: 'Nama Rivarion terinspirasi dari nama obat rivaroxaban yang merepresentasikan identitas perusahaan di bidang farmasi. Nama ini dimodifikasi untuk mencerminkan inovasi, perkembangan ilmu pengetahuan, dan komitmen terhadap mutu. Sementara itu, Farma menegaskan bidang usaha perusahaan.',
  },
  {
    no: '02',
    icon: 'flag',
    tag: 'Semangat perjuangan',
    title: 'Patung Soekarno',
    accent: 'bg-beige text-[#82762c]',
    text: 'Figur ini terinspirasi dari patung di Taman Pancasila, Indralaya, yang menjadi simbol semangat perjuangan, keberanian, dan pengabdian.',
  },
  {
    no: '03',
    icon: 'book-open',
    tag: 'Warisan ilmu',
    title: 'Ibnu Sina',
    accent: 'bg-[#e9edf7] text-delft-blue',
    text: 'Ibnu Sina (Avicenna) merepresentasikan warisan ilmu kedokteran dan kefarmasian melalui kontribusinya dalam pengembangan ilmu pengobatan. Kehadirannya menjadi lambang pengembangan ilmu, ketelitian, dan kemajuan dalam kesehatan.',
  },
  {
    no: '04',
    icon: 'users',
    tag: 'Kebersamaan',
    title: 'Amerta Bumandala',
    accent: 'bg-[#e8eef5] text-[#45698d]',
    text: 'Sekumpulan figur manusia menggambarkan angkatan 23 sebagai satu kesatuan yang memiliki latar belakang, karakter, dan peran yang berbeda. Figur dibuat berdekatan dan membentuk satu kelompok untuk menunjukkan bahwa kekuatan Amerta Bumandala tidak terletak pada individu, tetapi pada kebersamaan, kolaborasi, dan kontribusi setiap anggota.',
  },
  {
    no: '05',
    icon: 'waves',
    tag: 'Warisan budaya',
    title: 'Megamendung',
    accent: 'bg-[#f3efe2] text-[#7d6a36]',
    text: 'Motif Batik Megamendung merepresentasikan keindahan dan kekayaan budaya Indonesia, khususnya warisan budaya Cirebon. Bentuk awan yang berlapis dan mengalir melambangkan ketenangan, kesabaran, serta keharmonisan.',
  },
]

const colorPalette = [
  {
    name: 'Fern Green',
    hex: '#437118',
    icon: 'leaf',
    role: 'Pertumbuhan & kesehatan',
    swatch: 'bg-fern-green text-white',
    text: 'Mewakili pertumbuhan, kesehatan, dan keseimbangan. Hijau daun menjadi penanda komitmen perusahaan pada produk kesehatan yang dekat dengan kehidupan.',
  },
  {
    name: 'Pistachio',
    hex: '#AFD06E',
    icon: 'sparkles',
    role: 'Energi & harapan',
    swatch: 'bg-pistachio text-delft-blue',
    text: 'Menghadirkan kesan segar, ramah, dan penuh harapan. Warna ini memberi energi pada identitas tanpa menghilangkan kesan profesional.',
  },
  {
    name: 'Beige',
    hex: '#F5F3D8',
    icon: 'sun',
    role: 'Kehangatan & ketenangan',
    swatch: 'bg-beige text-[#5f5527]',
    text: 'Memberi kehangatan, ketenangan, dan kesederhanaan. Warna ini menyeimbangkan elemen hijau dan biru dalam identitas perusahaan.',
  },
  {
    name: 'Carolina Blue',
    hex: '#87AECE',
    icon: 'droplet',
    role: 'Kepercayaan & keterbukaan',
    swatch: 'bg-carolina-blue text-delft-blue',
    text: 'Melambangkan kepercayaan, ketenangan, dan keterbukaan. Biru lembut memperkuat kesan pelayanan yang ramah dan dapat diandalkan.',
  },
  {
    name: 'Delft Blue',
    hex: '#1D2A62',
    icon: 'shield-check',
    role: 'Stabilitas & kredibilitas',
    swatch: 'bg-delft-blue text-white',
    text: 'Merepresentasikan stabilitas, kredibilitas, dan ilmu pengetahuan. Biru tua menjadi fondasi visual yang menegaskan profesionalisme perusahaan.',
  },
]
</script>

<template>
  <PageHeader
    image="/tentangkami.jpg"
    icon="palette"
    eyebrow="Tentang kami"
    title="Filosofi Logo"
    subtitle="Makna di balik identitas visual PT Rivarion Farma — dari nama, figur, dan motif budaya hingga palet warna yang membentuk karakter perusahaan."
  />

  <section class="bg-white py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="logo-intro-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <div class="grid items-center gap-10 lg:grid-cols-[.95fr_1.05fr] lg:gap-14">
        <div v-reveal="{ x: -18 }">
          <div
            class="relative isolate overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-[#eef3e2] via-[#f7f8f2] to-[#e4ecf4] p-8 shadow-lg shadow-delft-blue/5 md:p-10"
          >
            <div
              class="pointer-events-none absolute -left-20 -top-24 size-64 rounded-full border border-fern-green/10"
              aria-hidden="true"
            ></div>
            <div
              class="pointer-events-none absolute -bottom-24 -right-20 size-72 rounded-full bg-white/45 blur-2xl"
              aria-hidden="true"
            ></div>
            <img
              src="/logo.png"
              alt="Logo PT Rivarion Farma"
              class="relative mx-auto max-h-[22rem] w-auto object-contain drop-shadow-xl"
            />
            <p
              class="relative mt-8 text-center text-[.68rem] font-extrabold uppercase tracking-[.16em] text-fern-green"
            >
              Identitas visual PT Rivarion Farma
            </p>
          </div>
        </div>

        <div v-reveal="{ delay: 100 }">
          <p
            class="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green"
          >
            <AppIcon name="palette" :size="15" />
            Identitas yang bercerita
          </p>
          <h2
            id="logo-intro-title"
            class="text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[1.15] tracking-[-.045em] text-delft-blue max-[520px]:text-[2.15rem]"
          >
            Lebih dari sekadar <span class="text-fern-green">tanda</span>
          </h2>
          <p class="mt-5 text-sm leading-[1.9] text-slate-600">
            Logo Rivarion Farma dirancang sebagai rangkuman dari nilai, sejarah, dan semangat yang
            membentuk perusahaan. Setiap elemen visual dipilih bukan hanya untuk memperkuat
            identitas, tetapi juga untuk menceritakan arah dan komitmen perusahaan di bidang
            kesehatan.
          </p>
          <p class="mt-4 text-sm leading-[1.9] text-slate-600">
            Dari nama yang berakar pada dunia farmasi hingga figur dan motif budaya yang sarat makna,
            identitas ini menjadi pengingat bahwa mutu, ilmu pengetahuan, dan kebersamaan adalah
            bagian dari perjalanan Rivarion Farma.
          </p>

          <div class="mt-7 grid grid-cols-2 gap-3">
            <div class="rounded-2xl border border-slate-200 bg-[#f7f8f2] p-4">
              <p class="text-2xl font-extrabold tracking-tight text-delft-blue">05</p>
              <p class="mt-1 text-xs font-semibold text-slate-500">Elemen filosofi</p>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-[#f7f8f2] p-4">
              <p class="text-2xl font-extrabold tracking-tight text-delft-blue">05</p>
              <p class="mt-1 text-xs font-semibold text-slate-500">Warna identitas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-[#f7f8f2] py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="philosophy-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="mx-auto mb-12 max-w-[720px] text-center max-[520px]:mb-9">
        <p
          class="mb-3 inline-flex items-center justify-center gap-2.5 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green"
        >
          <AppIcon name="compass" :size="15" />
          Makna di balik logo
        </p>
        <h2
          id="philosophy-title"
          class="text-[clamp(2rem,3.4vw,2.8rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue"
        >
          Lima elemen, <span class="text-fern-green">satu identitas</span>
        </h2>
        <p class="mt-4 text-[.95rem] leading-relaxed text-slate-600">
          Setiap bagian dari logo memiliki cerita dan nilai yang saling melengkapi.
        </p>
      </header>

      <div class="grid gap-5 md:grid-cols-2">
        <article
          v-for="(item, index) in philosophies"
          :key="item.no"
          v-reveal="{ delay: index * 80, y: 22 }"
          class="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-delft-blue/5 transition duration-300 hover:-translate-y-1 hover:border-pistachio hover:shadow-xl hover:shadow-delft-blue/10 md:p-7"
          :class="index === 0 ? 'md:col-span-2' : ''"
        >
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div class="flex items-start gap-4">
              <span
                class="grid size-12 shrink-0 place-items-center rounded-2xl transition-transform duration-200 group-hover:-translate-y-0.5"
                :class="item.accent"
                aria-hidden="true"
              >
                <AppIcon :name="item.icon" :size="22" />
              </span>
              <div>
                <p class="text-[.65rem] font-extrabold uppercase tracking-[.14em] text-fern-green">
                  {{ item.tag }}
                </p>
                <h3 class="mt-1 text-xl font-bold leading-snug text-delft-blue md:text-2xl">
                  {{ item.title }}
                </h3>
              </div>
            </div>
            <span
              class="text-4xl font-extrabold tracking-[-.06em] text-slate-200"
              aria-hidden="true"
            >
              {{ item.no }}
            </span>
          </div>
          <p class="mt-5 text-sm leading-[1.85] text-slate-600">{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="bg-white py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="colors-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="mx-auto mb-12 max-w-[720px] text-center max-[520px]:mb-9">
        <p
          class="mb-3 inline-flex items-center justify-center gap-2.5 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green"
        >
          <AppIcon name="droplet" :size="15" />
          Filosofi warna
        </p>
        <h2
          id="colors-title"
          class="text-[clamp(2rem,3.4vw,2.8rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue"
        >
          Palet warna <span class="text-fern-green">Rivarion Farma</span>
        </h2>
        <p class="mt-4 text-[.95rem] leading-relaxed text-slate-600">
          Lima warna yang membentuk karakter visual perusahaan, masing-masing dengan makna yang
          saling melengkapi.
        </p>
      </header>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <article
          v-for="(color, index) in colorPalette"
          :key="color.name"
          v-reveal="{ delay: index * 70, y: 20 }"
          class="group overflow-hidden rounded-2xl border border-slate-200 bg-[#f7f8f2] p-3 shadow-sm shadow-delft-blue/5 transition duration-300 hover:-translate-y-1 hover:border-pistachio hover:shadow-lg hover:shadow-delft-blue/10"
        >
          <div class="relative flex h-32 flex-col justify-between rounded-xl p-4" :class="color.swatch">
            <span class="grid size-9 place-items-center rounded-lg bg-white/25" aria-hidden="true">
              <AppIcon :name="color.icon" :size="18" />
            </span>
            <div>
              <p class="text-sm font-extrabold">{{ color.name }}</p>
              <p class="mt-0.5 text-[.68rem] font-bold tracking-[.12em] opacity-75">
                {{ color.hex }}
              </p>
            </div>
          </div>
          <div class="px-2 pb-2 pt-4">
            <p class="text-[.65rem] font-extrabold uppercase leading-relaxed tracking-[.12em] text-fern-green">
              {{ color.role }}
            </p>
            <p class="mt-2 text-xs leading-relaxed text-slate-600">{{ color.text }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="bg-[#f7f8f2] pb-20 md:pb-28 max-[520px]:pb-[4.5rem]">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <div
        v-reveal
        class="relative isolate overflow-hidden rounded-[2rem] bg-delft-blue p-8 text-white shadow-xl shadow-delft-blue/15 md:flex md:items-center md:justify-between md:gap-10 md:p-10"
      >
        <div
          class="pointer-events-none absolute -right-20 -top-28 -z-10 size-72 rounded-full border border-white/10"
          aria-hidden="true"
        ></div>
        <div class="max-w-[620px]">
          <p class="text-xs font-extrabold uppercase tracking-[.14em] text-pistachio">
            Kenali Rivarion lebih dekat
          </p>
          <h2 class="mt-3 text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-tight tracking-[-.03em]">
            Identitas yang tumbuh dari nilai dan kebersamaan.
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-white/65">
            Lanjutkan perjalanan mengenal perusahaan melalui profil, visi, misi, dan sejarah
            Rivarion Farma.
          </p>
        </div>
        <div class="mt-6 flex flex-wrap gap-3 md:mt-0 md:shrink-0">
          <RouterLink
            to="/company-profile"
            class="inline-flex items-center gap-2.5 rounded-[.65rem] bg-fern-green px-5 py-3 text-sm font-bold text-white transition hover:bg-pistachio hover:text-delft-blue"
          >
            Company Profile
            <AppIcon name="arrow-right" :size="16" />
          </RouterLink>
          <RouterLink
            to="/vision-mission"
            class="inline-flex items-center gap-2.5 rounded-[.65rem] border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-delft-blue"
          >
            Visi & Misi
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
