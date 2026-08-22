<script setup lang="ts">
import { proces } from '~/data/firma'
</script>

<template>
  <section class="section-y bg-sand-100 text-graphite-900">
    <div class="container-x">
      <SectionHeading
        eyebrow="Jak to wygląda"
        title="Cztery kroki, zero niespodzianek"
        lead="Najczęstsza obawa przy zamawianiu fachowca to nie cena, tylko brak informacji — kiedy przyjedzie, ile to potrwa i czy kwota z rozmowy będzie taka sama na fakturze. Dlatego pracuję zawsze tak samo."
        tone="light"
        align="center"
      />

      <ol class="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <!-- Linia łącząca kroki (tylko na szerokich ekranach) -->
        <span
          class="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-sand-300 to-transparent lg:block"
          aria-hidden="true"
        />

        <li
          v-for="(k, i) in proces"
          :key="k.nr"
          v-reveal="i * 110"
          class="relative"
        >
          <span
            class="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-graphite-900 font-display text-base font-bold text-amp-400 shadow-lift"
          >
            {{ k.nr }}
          </span>

          <h3 class="mt-6 text-xl text-graphite-900">
            {{ k.tytul }}
          </h3>
          <p class="mt-3 text-base leading-relaxed text-graphite-500">
            {{ k.opis }}
          </p>
        </li>
      </ol>
    </div>
  </section>
</template>
