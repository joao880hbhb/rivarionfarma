<template>
  <footer class="border-t border-white/10 bg-delft-blue text-white">
    <div v-reveal="{ y: 16 }" class="mx-auto w-full max-w-[1180px] px-6 py-12 max-[520px]:px-4">
      <div class="flex flex-col gap-9 md:flex-row md:items-start md:justify-between">
        <div class="max-w-sm">
          <div class="flex items-center gap-2.5">
            <span class="relative block size-10 shrink-0 overflow-hidden rounded-lg bg-white">
              <img
                src="/logo.png"
                alt=""
                class="absolute left-1/2 top-[60%] h-[200%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
              />
            </span>
            <span class="text-lg font-bold tracking-tight"
              >Rivarion <span class="text-pistachio">Farma</span></span
            >
          </div>
          <p class="mt-4 text-sm leading-relaxed text-white/60">
            Menghadirkan produk kesehatan yang bermutu, aman, dan efektif untuk kebutuhan
            masyarakat.
          </p>
        </div>

        <nav
          aria-label="Tautan footer"
          class="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70"
        >
          <RouterLink
            v-for="link in footerLinks"
            :key="link.to"
            :to="link.to"
            class="transition-colors hover:text-pistachio"
          >
            {{ link.title }}
          </RouterLink>
        </nav>
      </div>

      <div
        class="mt-9 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:justify-between"
      >
        <p>© 2026 PT Rivarion Farma. Seluruh hak dilindungi.</p>
        <p>Mutu, keamanan, dan efektivitas dalam setiap proses.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const footerLinks = [
  { title: 'Home', to: '/#home' },
  { title: 'Company Profile', to: '/company-profile' },
  { title: 'Filosofi Logo', to: '/logo-philosophy' },
  { title: 'Our History', to: '/our-history' },
  { title: 'Visi & Misi', to: '/vision-mission' },
  { title: 'Struktur Organisasi', to: '/struktur-organisasi' },
  { title: 'Katalog Produk', to: '/products' },
  { title: 'Kategori Produk', to: '/#product-categories' },
  { title: 'Layanan', to: '/services' },
  { title: 'CSR', to: '/csr' },
  { title: 'Kontak', to: '/contact' },
]
</script>
