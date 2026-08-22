<script setup lang="ts">
import { firma } from '~/data/firma'

withDefaults(
  defineProps<{ tone?: 'dark' | 'light'; compact?: boolean }>(),
  { tone: 'dark', compact: false },
)
</script>

<template>
  <span class="flex items-center gap-3">
    <!-- Znak: bursztynowy kwadrat z wyciętą błyskawicą -->
    <svg
      class="h-10 w-10 shrink-0"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gm-mark" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stop-color="#FFD97A" />
          <stop offset="0.55" stop-color="#FFB300" />
          <stop offset="1" stop-color="#E09600" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#gm-mark)" />
      <path
        d="M22.6 8.5 13.2 21.4h5.6L17.4 31.5l9.4-13.4h-5.7l1.5-9.6Z"
        fill="#0B1017"
      />
    </svg>

    <span v-if="!compact" class="flex flex-col leading-none">
      <span
        class="font-display text-[1.05rem] font-bold tracking-tight"
        :class="tone === 'dark' ? 'text-white' : 'text-graphite-900'"
      >
        GM <span class="text-amp-500">Usługi Elektryczne</span>
      </span>
      <span
        class="mt-1.5 text-[0.7rem] font-medium tracking-[0.14em] uppercase"
        :class="tone === 'dark' ? 'text-graphite-400' : 'text-graphite-500'"
      >
        {{ firma.wlasciciel }}
      </span>
    </span>
  </span>
</template>
