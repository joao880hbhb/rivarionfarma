<script setup>
import PageHeader from '../components/PageHeader.vue'
import AppIcon from '../components/AppIcon.vue'

const services = [
  {
    id: 'contract-manufacturing',
    no: '01',
    icon: 'factory',
    title: 'Contract Manufacturing',
    short: 'Produksi farmasi dengan standar CPOB untuk mitra industri kesehatan.',
    eyebrow: 'Layanan produksi',
    description:
      'Rivarion Farma menyediakan jasa produksi farmasi dengan sistem mutu yang diterapkan di setiap tahapan, mulai dari penerimaan bahan baku hingga produk jadi siap didistribusikan. Kami mendampingi mitra dari tahap formulasi, scaling up, produksi komersial, hingga dokumentasi pendukung.',
    capabilities: [
      { icon: 'flask', title: 'Pengembangan formulasi', text: 'Penyesuaian komposisi dan bentuk sediaan sesuai kebutuhan mitra.' },
      { icon: 'factory', title: 'Produksi multi-sediaan', text: 'Tablet, tablet salut, kapsul, sirup, suspensi, dan sediaan topikal.' },
      { icon: 'shield-check', title: 'QA & QC terintegrasi', text: 'Pengawasan mutu dan pengujian sesuai prosedur CPOB.' },
      { icon: 'package', title: 'Pengemasan & pelabelan', text: 'Penyesuaian kemasan, etiket, dan identitas produk akhir.' },
      { icon: 'clipboard-check', title: 'Dokumentasi produksi', text: 'Batch record dan dokumen pendukung untuk keperluan audit dan registrasi.' },
      { icon: 'test-tube', title: 'Stabilitas & evaluasi', text: 'Pendampingan pengujian stabilitas dan evaluasi mutu produk.' },
    ],
    steps: [
      { title: 'Konsultasi', text: 'Pembahasan kebutuhan produk, spesifikasi, dan target produksi.' },
      { title: 'Sampel & formulasi', text: 'Penyiapan sampel dan penyesuaian formula sesuai kebutuhan.' },
      { title: 'Skala produksi', text: 'Proses produksi dengan pengawasan mutu di setiap tahap.' },
      { title: 'QC & dokumen', text: 'Pengujian akhir, pelabelan, dan penyusunan dokumentasi.' },
      { title: 'Penyerahan produk', text: 'Produk siap didistribusikan kepada mitra.' },
    ],
    outcome: 'Mitra mendapatkan produk farmasi siap edar dengan mutu terjaga dan dokumentasi produksi yang rapi.',
  },
  {
    id: 'export-solution',
    no: '02',
    icon: 'truck',
    title: 'Export Solution',
    short: 'Dukungan penyiapan produk dan dokumen untuk pasar ekspor.',
    eyebrow: 'Layanan ekspor',
    description:
      'Kami membantu mitra menyiapkan produk farmasi untuk pasar luar negeri, mulai dari penyesuaian kemasan dan pelabelan, kelengkapan dokumentasi, hingga koordinasi pengiriman. Pendekatan ini bertujuan membuat proses ekspor lebih tertata dan dapat dipertanggungjawabkan.',
    capabilities: [
      { icon: 'clipboard-check', title: 'Dokumen ekspor', text: 'Penyiapan dokumen pendukung sesuai persyaratan negara tujuan.' },
      { icon: 'package', title: 'Kemasan & etiket', text: 'Penyesuaian tampilan kemasan, bahasa, dan informasi label.' },
      { icon: 'truck', title: 'Koordinasi logistik', text: 'Pengaturan pengiriman bersama mitra logistik yang berpengalaman.' },
      { icon: 'shield-check', title: 'Mutu & batch release', text: 'Pemeriksaan mutu dan pelaporan hasil pengujian per batch.' },
      { icon: 'scale', title: 'Kesesuaian regulasi', text: 'Pendampingan penyesuaian dengan ketentuan otoritas setempat.' },
      { icon: 'network', title: 'Pendampingan mitra', text: 'Koordinasi dengan distributor dan pemegang izin di negara tujuan.' },
    ],
    steps: [
      { title: 'Analisis pasar', text: 'Identifikasi persyaratan produk dan regulasi negara tujuan.' },
      { title: 'Penyesuaian produk', text: 'Penyesuaian formula, kemasan, label, dan dokumen pendukung.' },
      { title: 'Produksi & QC', text: 'Produksi dengan pengawasan mutu dan pengujian batch.' },
      { title: 'Pengemasan ekspor', text: 'Packing akhir sesuai standar pengiriman internasional.' },
      { title: 'Pengiriman', text: 'Koordinasi distribusi dan monitoring hingga tujuan.' },
    ],
    outcome: 'Produk lebih siap memasuki pasar ekspor dengan dokumen, kemasan, dan mutu yang sesuai kebutuhan mitra.',
  },
  {
    id: 'mah-service',
    no: '03',
    icon: 'clipboard-check',
    title: 'MAH Service',
    short: 'Pendampingan pengelolaan izin edar dan siklus hidup produk farmasi.',
    eyebrow: 'Layanan regulatori',
    description:
      'MAH (Marketing Authorization Holder) Service membantu mitra mengelola izin edar produkfarmasi sepanjang siklus hidupnya. Layanan ini mencakup penyiapan registrasi, pengajuan perubahan, pemantauan keamanan produk, serta komunikasi dengan otoritas regulatori.',
    capabilities: [
      { icon: 'clipboard-check', title: 'Registrasi & izin edar', text: 'Pendampingan penyusunan dan pengajuan dokumen produk.' },
      { icon: 'test-tube', title: 'Variasi produk', text: 'Pengelolaan perubahan formula, kemasan, label, atau spesifikasi.' },
      { icon: 'shield-check', title: 'Pharmacovigilance', text: 'Pemantauan dan pelaporan keamanan penggunaan produk.' },
      { icon: 'scale', title: 'Kepatuhan regulatori', text: 'Penyesuaian dokumen dengan ketentuan yang berlaku.' },
      { icon: 'network', title: 'Komunikasi otoritas', text: 'Koordinasi dengan regulator serta penanganan pertanyaan teknis.' },
      { icon: 'clipboard-check', title: 'Lifecycle management', text: 'Evaluasi dan pembaruan produk secara berkelanjutan.' },
    ],
    steps: [
      { title: 'Audit portofolio', text: 'Peninjauan izin edar, dokumen, dan status produk mitra.' },
      { title: 'Penyesuaian dokumen', text: 'Melengkapi dan menyelaraskan data teknis serta administratif.' },
      { title: 'Pengajuan', text: 'Pengajuan registrasi atau variasi kepada otoritas terkait.' },
      { title: 'Monitoring', text: 'Pemantauan status persetujuan dan kewajiban pasca-izin.' },
      { title: 'Pelaporan', text: 'Pelaporan berkala dan pendampingan pembaruan produk.' },
    ],
    outcome: 'Mitra mendapatkan pendampingan regulatori yang konsisten agar produk tetap memenuhi ketentuan yang berlaku.',
  },
]

const highlights = [
  { icon: 'shield-check', title: 'Mutu sebagai fondasi', text: 'Setiap layanan dijalankan dengan pengawasan mutu dan dokumentasi yang jelas.' },
  { icon: 'network', title: 'Mitra pembangunan', text: 'Kami berperan sebagai mitra yang mendampingi kebutuhan mitra dari awal hingga akhir.' },
  { icon: 'sparkles', title: 'Fleksibel dan adaptif', text: 'Pendekatan disesuaikan dengan jenis produk, target pasar, dan kebutuhan regulatori.' },
]
</script>

<template>
  <PageHeader
    image="/tentangkami.jpg"
    icon="layers"
    eyebrow="Kemitraan bisnis"
    title="Services"
    subtitle="Layanan produksi, ekspor, dan pendampingan regulatori dari Rivarion Farma untuk mitra industri kesehatan. Setiap layanan dijalankan dengan perhatian pada mutu, dokumentasi, dan kepatuhan."
  />

  <section id="all-services" class="scroll-mt-[5.5rem] bg-white py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="services-overview-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="mx-auto mb-12 max-w-[720px] text-center max-[520px]:mb-9">
        <p class="mb-3 inline-flex items-center justify-center gap-2.5 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
          <AppIcon name="layers" :size="15" />
          Semua layanan
        </p>
        <h2 id="services-overview-title" class="text-[clamp(2rem,3.4vw,2.8rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue">
          Satu mitra, <span class="text-fern-green">berbagai kebutuhan</span>
        </h2>
        <p class="mt-4 text-[.95rem] leading-relaxed text-slate-600">
          Pilih layanan yang sesuai dengan kebutuhan bisnis Anda. Tim Rivarion Farma siap mendampingi setiap tahap dengan pendekatan yang jelas dan terukur.
        </p>
      </header>

      <div class="grid gap-4 md:grid-cols-3">
        <a
          v-for="(service, index) in services"
          :key="service.id"
          v-reveal="{ delay: index * 80, y: 20 }"
          :href="`#${service.id}`"
          class="group rounded-3xl border border-slate-200 bg-[#f7f8f2] p-6 shadow-sm shadow-delft-blue/5 transition hover:-translate-y-1 hover:border-pistachio hover:bg-white hover:shadow-lg hover:shadow-delft-blue/10"
        >
          <span class="grid size-12 place-items-center rounded-2xl bg-fern-green/10 text-fern-green" aria-hidden="true">
            <AppIcon :name="service.icon" :size="22" />
          </span>
          <p class="mt-5 text-[.65rem] font-extrabold uppercase tracking-[.14em] text-fern-green">{{ service.eyebrow }} · {{ service.no }}</p>
          <h3 class="mt-2 text-xl font-bold leading-snug text-delft-blue">{{ service.title }}</h3>
          <p class="mt-3 text-sm leading-relaxed text-slate-600">{{ service.short }}</p>
          <span class="mt-5 inline-flex items-center gap-2 text-sm font-bold text-fern-green transition group-hover:gap-3">
            Lihat detail
            <AppIcon name="arrow-right" :size="16" />
          </span>
        </a>
      </div>

      <div v-reveal class="mt-10 grid gap-4 sm:grid-cols-3">
        <div v-for="item in highlights" :key="item.title" class="rounded-2xl border border-slate-200 bg-white p-5">
          <AppIcon :name="item.icon" :size="20" class="text-fern-green" />
          <h3 class="mt-3 font-bold text-delft-blue">{{ item.title }}</h3>
          <p class="mt-1.5 text-sm leading-relaxed text-slate-600">{{ item.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <section
    v-for="(service, index) in services"
    :id="service.id"
    :key="service.id"
    class="scroll-mt-[5.5rem] py-20 md:py-28 max-[520px]:py-[4.5rem]"
    :class="index % 2 === 0 ? 'bg-[#f7f8f2]' : 'bg-white'"
    :aria-labelledby="`${service.id}-title`"
  >
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <header v-reveal class="max-w-[760px]">
        <p class="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green">
          <AppIcon :name="service.icon" :size="15" />
          {{ service.eyebrow }}
        </p>
        <h2 :id="`${service.id}-title`" class="text-[clamp(2rem,3.4vw,2.8rem)] font-extrabold leading-tight tracking-[-.045em] text-delft-blue">
          {{ service.no }}. <span class="text-fern-green">{{ service.title }}</span>
        </h2>
        <p class="mt-5 text-sm leading-[1.9] text-slate-600">{{ service.description }}</p>
      </header>

      <div class="mt-10 grid gap-5 lg:grid-cols-2">
        <div>
          <p class="mb-4 text-[.68rem] font-extrabold uppercase tracking-[.14em] text-fern-green">Kemampuan layanan</p>
          <div class="grid gap-3 sm:grid-cols-2">
            <div
              v-for="(item, itemIndex) in service.capabilities"
              :key="item.title"
              v-reveal="{ delay: itemIndex * 50, y: 18 }"
              class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-delft-blue/5"
            >
              <span class="grid size-10 place-items-center rounded-xl bg-[#edf2e4] text-fern-green" aria-hidden="true">
                <AppIcon :name="item.icon" :size="19" />
              </span>
              <h3 class="mt-3 text-sm font-bold leading-snug text-delft-blue">{{ item.title }}</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-slate-600">{{ item.text }}</p>
            </div>
          </div>
        </div>

        <div>
          <p class="mb-4 text-[.68rem] font-extrabold uppercase tracking-[.14em] text-fern-green">Alur kerja</p>
          <ol class="relative space-y-4 before:absolute before:bottom-6 before:left-[1.15rem] before:top-6 before:w-px before:bg-gradient-to-b before:from-pistachio before:via-pistachio/40 before:to-transparent">
            <li
              v-for="(step, stepIndex) in service.steps"
              :key="step.title"
              v-reveal="{ delay: stepIndex * 60, x: 14 }"
              class="relative flex gap-4"
            >
              <span class="relative z-10 grid size-9 shrink-0 place-items-center rounded-full border border-pistachio/50 bg-white text-xs font-extrabold text-fern-green">
                {{ stepIndex + 1 }}
              </span>
              <div class="flex-1 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm shadow-delft-blue/5">
                <h3 class="text-sm font-bold text-delft-blue">{{ step.title }}</h3>
                <p class="mt-1 text-xs leading-relaxed text-slate-600">{{ step.text }}</p>
              </div>
            </li>
          </ol>
          <div class="mt-5 rounded-2xl bg-delft-blue p-5 text-white">
            <p class="text-[.65rem] font-extrabold uppercase tracking-[.14em] text-pistachio">Hasil yang diharapkan</p>
            <p class="mt-2 text-sm leading-relaxed text-white/80">{{ service.outcome }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-[#f7f8f2] pb-20 md:pb-28 max-[520px]:pb-[4.5rem]" aria-labelledby="service-contact-title">
    <div class="mx-auto w-full max-w-[1180px] px-6 max-[520px]:px-4">
      <div v-reveal class="relative isolate overflow-hidden rounded-[2rem] bg-delft-blue p-8 text-white shadow-xl shadow-delft-blue/15 md:flex md:items-center md:justify-between md:gap-10 md:p-10">
        <div class="pointer-events-none absolute -right-20 -top-28 -z-10 size-72 rounded-full border border-white/10" aria-hidden="true"></div>
        <div class="max-w-[620px]">
          <p class="text-xs font-extrabold uppercase tracking-[.14em] text-pistachio">Mulai diskusi</p>
          <h2 id="service-contact-title" class="mt-3 text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-tight tracking-[-.03em]">
            Mau bahas kebutuhan produksi atau kemitraan?
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-white/65">
            Ceritakan kebutuhan produk, target pasar, dan rencana kerja Anda. Tim kami siap membantu mencari pendekatan yang paling sesuai.
          </p>
        </div>
        <div class="mt-6 flex flex-wrap gap-3 md:mt-0 md:shrink-0">
          <RouterLink
            to="/contact"
            class="inline-flex items-center gap-2.5 rounded-[.65rem] bg-fern-green px-5 py-3 text-sm font-bold text-white transition hover:bg-pistachio hover:text-delft-blue"
          >
            Hubungi kami
            <AppIcon name="arrow-right" :size="16" />
          </RouterLink>
          <RouterLink
            to="/products"
            class="inline-flex items-center gap-2.5 rounded-[.65rem] border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-delft-blue"
          >
            Lihat produk
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
