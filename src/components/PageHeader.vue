<script setup lang="ts">
import AppIcon from './AppIcon.vue'

withDefaults(
  defineProps<{
    eyebrow: string
    title: string
    subtitle: string
    image?: string
    icon?: string
  }>(),
  { image: '/tentangkami.jpg', icon: 'sparkles' },
)
</script>

<template>
  <section class="relative isolate overflow-hidden border-b border-slate-200 bg-[#f7f8f2]">
    <!-- Foto background halaman, diredupkan supaya teks tetap terbaca -->
    <img
      :src="image"
      alt=""
      class="pointer-events-none absolute inset-0 size-full object-cover object-[center_45%] saturate-[.85]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f7f8f2] via-[#f7f8f2]/90 to-[#f7f8f2]/35 max-[700px]:from-[#f7f8f2]/95 max-[700px]:via-[#f7f8f2]/90 max-[700px]:to-[#f7f8f2]/70"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute -left-32 -top-40 size-[28rem] rounded-full border border-fern-green/10"
      aria-hidden="true"
    ></div>

    <div class="relative mx-auto w-full max-w-[1180px] px-6 py-16 md:py-24 max-[520px]:px-4">
      <div v-reveal="{ y: 14 }" class="max-w-[720px]">
        <p
          class="mb-4 inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[.14em] text-fern-green"
        >
          <span
            class="grid size-8 place-items-center rounded-lg bg-fern-green/10 text-fern-green"
            aria-hidden="true"
          >
            <AppIcon :name="icon" :size="16" />
          </span>
          <span class="h-px w-8 bg-fern-green/60"></span>
          {{ eyebrow }}
        </p>
        <h1
          class="text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[1.06] tracking-[-.05em] text-delft-blue max-[520px]:text-[2.3rem]"
        >
          {{ title }}
        </h1>
        <p class="mt-5 max-w-[620px] text-[clamp(.95rem,1.2vw,1.1rem)] leading-[1.8] text-slate-600">
          {{ subtitle }}
        </p>
      </div>
    </div>
  </section>
</template>
