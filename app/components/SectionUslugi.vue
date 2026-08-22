<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { uslugi } from '~/data/firma'
</script>

<template>
  <section id="uslugi" class="section-y bg-sand-50 text-graphite-900">
    <div class="container-x">
      <SectionHeading
        eyebrow="Zakres usług"
        title="Od pojedynczego gniazdka po instalację całego domu"
        lead="Robię elektrykę kompleksowo — nowe instalacje, modernizacje, pomiary i awarie. Jeśli czegoś nie ma na liście, i tak zadzwoń: albo zrobię, albo podpowiem, kogo szukać."
        tone="light"
      />

      <div class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <NuxtLink
          v-for="(u, i) in uslugi"
          :key="u.slug"
          v-reveal="(i % 3) * 90"
          :to="`/uslugi/${u.slug}`"
          class="group relative flex flex-col rounded-card border border-sand-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-amp-500/50 hover:shadow-lift"
        >
          <span
            class="flex h-12 w-12 items-center justify-center rounded-xl bg-graphite-900 text-amp-400 transition-colors duration-300 group-hover:bg-amp-500 group-hover:text-graphite-950"
          >
            <IkonaUslugi :nazwa="u.ikona" class="h-[1.4rem] w-[1.4rem]" />
          </span>

          <h3 class="mt-6 text-xl leading-snug text-graphite-900">
            {{ u.tytul }}
          </h3>

          <p class="mt-3 flex-1 text-base leading-relaxed text-graphite-500">
            {{ u.krotki }}
          </p>

          <span
            class="mt-6 inline-flex items-center gap-1.5 font-display text-base font-semibold text-graphite-900 transition-colors group-hover:text-amp-600"
          >
            Szczegóły
            <ArrowUpRight
              class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              :stroke-width="2.2"
            />
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
