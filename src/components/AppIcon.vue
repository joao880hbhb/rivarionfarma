<script setup lang="ts">
import { computed } from 'vue'

/* Ikon digambar dari path SVG standar 24x24, stroke-based.
   Semua memakai `currentColor`, jadi mengikuti warna teks induknya. */
const iconPaths: Record<string, string[]> = {
  building: [
    'M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16',
    'M16 9h2a2 2 0 0 1 2 2v10',
    'M2 21h20',
    'M8 8h4M8 12h4M8 16h4',
  ],
  history: ['M3 12a9 9 0 1 0 2.6-6.4', 'M3 4v5h5', 'M12 8v4.5l3 1.8'],
  compass: [
    'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z',
    'm15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z',
  ],
  sparkles: [
    'M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z',
    'M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z',
  ],
  calendar: [
    'M7 3v3M17 3v3',
    'M4 8h16',
    'M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z',
    'M8 12h3M8 16h8',
  ],
  layers: ['m12 3 9 5-9 5-9-5 9-5Z', 'm3 12 9 5 9-5', 'm3 16 9 5 9-5'],
  'shield-check': [
    'M12 3 20 6v5.3c0 4.2-2.8 7.7-8 9.2-5.2-1.5-8-5-8-9.2V6l8-3Z',
    'm9 12 2 2 4-4',
  ],
  flask: ['M9 3h6', 'M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3L14 9V3', 'M7.5 15h9'],
  factory: ['M3 21V10l6 4V10l6 4V5h4a2 2 0 0 1 2 2v14H3Z', 'M7 17h2M12 17h2M17 17h2'],
  'clipboard-check': [
    'M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3',
    'M9 3h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z',
    'm9 14 2 2 4-4',
  ],
  'test-tube': ['M9 3h6', 'M10 3v12a3 3 0 0 0 6 0V3', 'M9 9h8'],
  flag: ['M5 21V4', 'M5 4h11l-2 4 2 4H5'],
  network: [
    'M10 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
    'M3 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
    'M17 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
    'M12 7v3M12 10H7a2 2 0 0 0-2 2v5M12 10h5a2 2 0 0 1 2 2v5',
  ],
  'trending-up': ['m3 17 6-6 4 4 8-8', 'M15 7h6v6'],
  lightbulb: [
    'M9 18h6M10 22h4',
    'M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z',
  ],
  truck: [
    'M3 6h11v10H3z',
    'M14 9h4l3 3v4h-7V9Z',
    'M5 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
    'M16 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  ],
  'graduation-cap': ['M2 9l10-5 10 5-10 5L2 9Z', 'M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5', 'M22 9v6'],
  leaf: ['M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 8-8 8-16Z', 'M4 21c2-6 6-10 12-13'],
  scale: ['M12 3v18', 'M5 7h14', 'm5 7-3 7h6L5 7Z', 'm19 7-3 7h6l-3-7Z', 'M7 21h10'],
  eye: [
    'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z',
    'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  ],
  check: ['m5 13 4 4L19 7'],
  'arrow-right': ['M4 12h16', 'm14 6 6 6-6 6'],
  tablet: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M12 8v8', 'M8 12h8'],
  coated: [
    'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z',
    'M12 5.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Z',
  ],
  capsule: ['m10.5 20.5-7-7a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7Z', 'm8.5 8.5 7 7'],
  pill: ['m10.5 20.5-7-7a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7Z', 'm8.5 8.5 7 7'],
  bottle: [
    'M9 3h6M9 3v3h6V3',
    'M7 6h10l1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L7 6Z',
    'M9 12h6',
  ],
  beaker: ['M8 3h8', 'M9 3v7l-4.3 9.2A2 2 0 0 0 6.5 22h11a2 2 0 0 0 1.8-2.8L15 10V3', 'M7 15h10'],
  tube: ['M9 3h6', 'M10 3v12a3 3 0 0 0 6 0V3', 'M9 9h8'],
  'heart-pulse': [
    'M20.8 7.1a5 5 0 0 0-7.1 0L12 8.8l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21l8.8-6.8a5 5 0 0 0 0-7.1Z',
    'M7 13h2.5l1.3-3 2.4 6 1.3-3H17',
  ],
  stethoscope: [
    'M6 3v6a6 6 0 0 0 12 0V3',
    'M4 3h4M16 3h4',
    'M12 15v1a5 5 0 0 0 10 0v-1',
    'M20 15h.01',
  ],
  'book-open': [
    'M2 5.5A2.5 2.5 0 0 1 4.5 3H11v18H4.5A2.5 2.5 0 0 1 2 18.5v-13Z',
    'M22 5.5A2.5 2.5 0 0 0 19.5 3H13v18h6.5a2.5 2.5 0 0 0 2.5-2.5v-13Z',
  ],
  users: [
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
    'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
    'M22 21v-2a4 4 0 0 0-3-3.87',
    'M16 3.13a4 4 0 0 1 0 7.75',
  ],
  palette: [
    'M12 21a9 9 0 1 1 9-9c0 2.2-1.6 3.5-3.5 3.5H16a2 2 0 0 0-2 2c0 .7.3 1.2.6 1.7.3.5.4.9.4 1.3 0 .8-.6 1.5-3 1.5Z',
    'M7.5 10.5h.01',
    'M10.5 7.5h.01',
    'M14.5 7.5h.01',
  ],
  waves: [
    'M2 7c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2',
    'M2 12c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2',
    'M2 17c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2',
  ],
  droplet: ['M12 2.7S5.5 9.5 5.5 14a6.5 6.5 0 0 0 13 0C18.5 9.5 12 2.7 12 2.7Z'],
  sun: [
    'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z',
    'M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
  ],
  package: [
    'm12 2 9 5-9 5-9-5 9-5Z',
    'M3 7v10l9 5 9-5V7',
    'M12 12v10',
    'm7.5 4.5 9 5',
  ],
  wallet: [
    'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z',
    'M16 11h5v4h-5a2 2 0 1 1 0-4Z',
  ],
  monitor: ['M3 4h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z', 'M8 21h8', 'M12 17v4'],
}

const props = withDefaults(
  defineProps<{
    name: string
    size?: number | string
    strokeWidth?: number
  }>(),
  { size: 20, strokeWidth: 1.7 },
)

const paths = computed(() => iconPaths[props.name] ?? iconPaths.sparkles)
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
    class="shrink-0"
  >
    <path v-for="(d, i) in paths" :key="i" :d="d" />
  </svg>
</template>
