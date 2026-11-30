<script setup>
import { reactive, ref } from 'vue'
import PageHeader from '../components/PageHeader.vue'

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
  <PageHeader
    image="/tentangkami.jpg"
    icon="network"
    eyebrow="Hubungi kami"
    title="Contact"
    subtitle="Punya pertanyaan tentang produk, layanan, atau peluang kerja sama? Tulis pesan Anda dan tim Rivarion Farma akan membalas lewat email."
  />

  <section id="contact" class="relative overflow-hidden bg-[#f7f8f2] py-20 md:py-28 max-[520px]:py-[4.5rem]" aria-labelledby="contact-title">
    <div class="pointer-events-none absolute -left-44 -top-44 size-[34rem] rounded-full border border-fern-green/10" aria-hidden="true"></div>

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

      <div class="grid overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-delft-blue/10 lg:grid-cols-[.8fr_1.2fr]">
        <aside
          v-reveal="{ x: -18 }"
          class="relative isolate flex flex-col gap-5 overflow-hidden bg-delft-blue p-8 text-white max-[520px]:p-6"
        >
          <div class="pointer-events-none absolute -right-20 -top-20 -z-10 size-64 rounded-full border border-white/10" aria-hidden="true"></div>
          <div class="pointer-events-none absolute -bottom-24 -left-16 -z-10 size-64 rounded-full bg-fern-green/25 blur-2xl" aria-hidden="true"></div>

          <div>
            <h3 class="text-xl font-bold">Hubungi langsung</h3>
            <p class="mt-2 text-sm leading-relaxed text-white/70">
              Lebih suka mengobrol? Email atau telepon tim kami.
            </p>
          </div>

          <a class="group flex items-center gap-4 text-inherit no-underline" href="mailto:halo@rivarionfarma.example">
            <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-pistachio transition group-hover:bg-pistachio group-hover:text-delft-blue">
              <svg class="w-5 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 6h16v12H4zM4 7l8 6 8-6" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
              </svg>
            </span>
            <span>
              <small class="block text-[.7rem] text-white/60">Email</small>
              <strong class="block break-all text-sm">halo@rivarionfarma.example</strong>
            </span>
          </a>

          <a class="group flex items-center gap-4 text-inherit no-underline" href="tel:+622100000000">
            <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-pistachio transition group-hover:bg-pistachio group-hover:text-delft-blue">
              <svg class="w-5 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a14 14 0 0 1-7-7l3-2-2-6Z" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
              </svg>
            </span>
            <span>
              <small class="block text-[.7rem] text-white/60">Telepon</small>
              <strong class="block text-sm">+62 21 0000 0000</strong>
            </span>
          </a>

          <div class="flex items-center gap-4">
            <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-pistachio">
              <svg class="w-5 stroke-current" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
                <circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="1.7" />
              </svg>
            </span>
            <span>
              <small class="block text-[.7rem] text-white/60">Lokasi Rivarion Farma</small>
              <strong class="block text-sm">Lihat titik lokasi di peta</strong>
            </span>
          </div>

          <div class="relative mt-auto min-h-[190px] overflow-hidden rounded-2xl border border-white/15">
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

        <div v-reveal="{ delay: 100 }" class="p-8 md:p-10 max-[520px]:p-6">
          <div
            v-if="status === 'sent'"
            class="grid min-h-[460px] place-items-center text-center"
            role="status"
            aria-live="polite"
          >
            <div class="max-w-[360px]">
              <span class="mx-auto grid size-20 place-items-center rounded-full bg-[#edf2e4] ring-8 ring-pistachio/20">
                <svg class="w-9 stroke-fern-green" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m5 12.5 4.5 4.5L19 7.5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" />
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

          <form v-else class="grid gap-5" @submit.prevent="submitForm">
            <div>
              <h3 class="text-xl font-bold text-delft-blue">Kirim pesan</h3>
              <p class="mt-1 text-sm text-slate-500">Kolom bertanda * wajib diisi.</p>
            </div>

            <div class="grid gap-5 sm:grid-cols-2">
              <label class="grid gap-2 text-sm font-semibold text-delft-blue">
                Nama lengkap *
                <input v-model.trim="form.name" :class="fieldClass" type="text" name="name" autocomplete="name" required placeholder="Contoh: Rina Wulandari" />
              </label>
              <label class="grid gap-2 text-sm font-semibold text-delft-blue">
                Email *
                <input v-model.trim="form.email" :class="fieldClass" type="email" name="email" autocomplete="email" required placeholder="nama@perusahaan.com" />
              </label>
            </div>

            <label class="grid gap-2 text-sm font-semibold text-delft-blue">
              Nomor telepon <span class="font-normal text-slate-400">(opsional)</span>
              <input v-model.trim="form.phone" :class="fieldClass" type="tel" name="phone" autocomplete="tel" placeholder="+62 812 0000 0000" />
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
                  <path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
                </svg>
                <svg v-else class="size-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".3" stroke-width="3" />
                  <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-linecap="round" stroke-width="3" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
