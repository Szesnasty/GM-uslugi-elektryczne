<script setup lang="ts">
import { atuty } from '~/data/firma'
</script>

<template>
  <section class="border-y border-white/8 bg-graphite-950/60">
    <div class="container-x grid gap-px sm:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="(a, i) in atuty"
        :key="a.tytul"
        v-reveal="i * 90"
        class="group relative py-9 sm:px-7 lg:py-11"
      >
        <!-- Pionowe separatory tylko między kolumnami -->
        <span
          v-if="i > 0"
          class="absolute inset-y-6 left-0 hidden w-px bg-white/8 lg:block"
          aria-hidden="true"
        />

        <p class="font-display text-base font-semibold text-white">
          {{ a.tytul }}
        </p>
        <p class="mt-2 text-base leading-relaxed text-graphite-400">
          {{ a.opis }}
        </p>

        <span
          class="mt-4 block h-0.5 w-8 bg-amp-500/60 transition-all duration-300 group-hover:w-14 group-hover:bg-amp-500"
          aria-hidden="true"
        />
      </div>
    </div>
  </section>
</template>
