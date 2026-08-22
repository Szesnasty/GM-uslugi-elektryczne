<script setup lang="ts">
import { Quote, Star, ArrowUpRight } from '@lucide/vue'
import { firma, opinie, cechyZOpinii } from '~/data/firma'
</script>

<template>
  <!-- Sekcja znika w całości, gdy `opinie` w firma.ts jest pustą tablicą -->
  <section v-if="opinie.length" class="section-y relative isolate overflow-hidden bg-graphite-900">
    <div
      class="absolute -left-40 top-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-volt-500/6 blur-[120px]"
    />

    <div class="container-x">
      <SectionHeading
        eyebrow="Opinie"
        title="Co mówią klienci"
        lead="Najlepszą reklamą w tej branży jest sąsiad, który poleca sąsiadowi. Poniżej opinie z wizytówki Google — wszystkie na pięć gwiazdek."
        align="center"
      />

      <!-- Cechy wyliczone przez Google z treści opinii -->
      <ul v-reveal="80" class="mt-8 flex flex-wrap justify-center gap-2.5">
        <li
          v-for="c in cechyZOpinii"
          :key="c"
          class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-graphite-200"
        >
          <Star class="h-3.5 w-3.5 fill-amp-500 text-amp-500" :stroke-width="0" />
          {{ c }}
        </li>
      </ul>

      <!-- Układ kolumnowy: opinie mają bardzo różną długość, więc siatka
           o równych wierszach zostawiałaby duże puste pola -->
      <div class="mt-12 gap-5 sm:columns-2 lg:columns-3">
        <figure
          v-for="(o, i) in opinie"
          :key="i"
          v-reveal="(i % 3) * 100"
          class="surface-dark mb-5 break-inside-avoid p-7"
        >
          <div class="flex items-start justify-between gap-4">
            <Quote class="h-7 w-7 shrink-0 text-amp-500/60" :stroke-width="1.6" />
            <span class="flex gap-0.5" aria-label="Ocena 5 na 5">
              <Star
                v-for="s in 5"
                :key="s"
                class="h-3.5 w-3.5 fill-amp-500 text-amp-500"
                :stroke-width="0"
              />
            </span>
          </div>

          <blockquote class="mt-5 text-[0.9375rem] leading-relaxed text-graphite-200">
            {{ o.tresc }}
          </blockquote>

          <figcaption class="mt-6 flex items-center gap-3 border-t border-white/8 pt-5">
            <span
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amp-500/12 font-display text-sm font-bold text-amp-400"
            >
              {{ o.autor.charAt(0) }}
            </span>
            <span class="min-w-0">
              <span class="block truncate font-display text-sm font-semibold text-white">
                {{ o.autor }}
              </span>
              <span class="mt-0.5 block text-xs text-graphite-400">
                {{ o.kiedy }} · Google
              </span>
            </span>
          </figcaption>
        </figure>
      </div>

      <div v-if="firma.social.google" v-reveal="200" class="mt-6 text-center">
        <BaseButton :to="firma.social.google" variant="secondary">
          Zobacz wszystkie opinie w Google
          <ArrowUpRight class="h-4 w-4" :stroke-width="2.2" />
        </BaseButton>
      </div>
    </div>
  </section>
</template>
