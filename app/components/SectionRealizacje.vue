<script setup lang="ts">
import { X, ChevronLeft, ChevronRight, Camera } from '@lucide/vue'
import { realizacje } from '~/data/firma'

const aktywne = ref<number | null>(null)

const otworz = (i: number) => { aktywne.value = i }
const zamknij = () => { aktywne.value = null }

const przesun = (krok: number) => {
  if (aktywne.value === null) return
  aktywne.value = (aktywne.value + krok + realizacje.length) % realizacje.length
}

// Obsługa klawiatury w podglądzie: Esc zamyka, strzałki przewijają
const onKey = (e: KeyboardEvent) => {
  if (aktywne.value === null) return
  if (e.key === 'Escape') zamknij()
  if (e.key === 'ArrowRight') przesun(1)
  if (e.key === 'ArrowLeft') przesun(-1)
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  if (import.meta.client) document.body.style.overflow = ''
})

watch(aktywne, (v) => {
  if (import.meta.client) document.body.style.overflow = v === null ? '' : 'hidden'
})
</script>

<template>
  <section id="realizacje" class="section-y relative isolate overflow-hidden bg-graphite-950">
    <div class="absolute inset-0 -z-10 grid-pattern opacity-50" />

    <div class="container-x">
      <div class="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Realizacje"
          title="Robota, którą widać dopiero, gdy jest zrobiona źle"
          lead="Dobra instalacja nie zwraca na siebie uwagi. Poniżej kilka realizacji z Białegostoku i okolic."
        />
      </div>

      <div class="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <button
          v-for="(r, i) in realizacje"
          :key="r.plik"
          v-reveal="(i % 3) * 90"
          type="button"
          class="group relative overflow-hidden rounded-card border border-white/8 text-left"
          @click="otworz(i)"
        >
          <img
            :src="zasob(`/img/realizacje/${r.plik}`)"
            :alt="r.alt"
            width="1200"
            height="900"
            loading="lazy"
            class="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          >

          <span
            class="absolute inset-0 bg-gradient-to-t from-graphite-950 via-graphite-950/25 to-transparent"
            aria-hidden="true"
          />

          <span class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
            <span>
              <span class="block font-display text-base font-semibold text-white">
                {{ r.podpis }}
              </span>
              <span class="mt-1 block text-xs text-graphite-300">
                {{ r.opis }}
              </span>
            </span>

            <span
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
            >
              <Camera class="h-4 w-4" :stroke-width="2" />
            </span>
          </span>
        </button>
      </div>
    </div>

    <!-- ── Podgląd pełnoekranowy ─────────────────────────────────────────── -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        leave-active-class="transition duration-150 ease-in"
        leave-to-class="opacity-0"
      >
        <div
          v-if="aktywne !== null"
          class="fixed inset-0 z-[60] flex items-center justify-center bg-graphite-950/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          :aria-label="`Podgląd: ${realizacje[aktywne]?.podpis}`"
          @click.self="zamknij"
        >
          <button
            type="button"
            class="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white transition-colors hover:bg-white/10 sm:right-8 sm:top-8"
            aria-label="Zamknij podgląd"
            @click="zamknij"
          >
            <X class="h-5 w-5" />
          </button>

          <button
            type="button"
            class="absolute left-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 text-white transition-colors hover:bg-white/10 sm:left-8"
            aria-label="Poprzednie zdjęcie"
            @click="przesun(-1)"
          >
            <ChevronLeft class="h-5 w-5" />
          </button>

          <button
            type="button"
            class="absolute right-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 text-white transition-colors hover:bg-white/10 sm:right-8"
            aria-label="Następne zdjęcie"
            @click="przesun(1)"
          >
            <ChevronRight class="h-5 w-5" />
          </button>

          <figure class="max-h-full w-full max-w-4xl">
            <img
              :src="zasob(`/img/realizacje/${realizacje[aktywne]?.plik}`)"
              :alt="realizacje[aktywne]?.alt"
              class="max-h-[75vh] w-full rounded-card object-contain"
            >
            <figcaption class="mt-5 text-center">
              <span class="block font-display text-base font-semibold text-white">
                {{ realizacje[aktywne]?.podpis }}
              </span>
              <span class="mt-1 block text-sm text-graphite-400">
                {{ realizacje[aktywne]?.opis }}
              </span>
            </figcaption>
          </figure>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
