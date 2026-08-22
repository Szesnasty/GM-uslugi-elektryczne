<script setup lang="ts">
import {
  House, RefreshCw, LayoutPanelTop, Gauge, Lightbulb,
  Zap, ShieldCheck, Plug, Wrench,
} from '@lucide/vue'

/** Mapuje klucz `ikona` z `firma.ts` na konkretną ikonę. */
const mapa = {
  dom: House,
  odswiez: RefreshCw,
  rozdzielnica: LayoutPanelTop,
  miernik: Gauge,
  zarowka: Lightbulb,
  piorun: Zap,
  tarcza: ShieldCheck,
  agd: Plug,
  klucz: Wrench,
} as const

const props = defineProps<{ nazwa: string }>()

const komponent = computed(() => mapa[props.nazwa as keyof typeof mapa] ?? Zap)
</script>

<template>
  <component :is="komponent" :stroke-width="1.7" />
</template>
