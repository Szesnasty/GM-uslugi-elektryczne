<script setup lang="ts">
import { Phone } from '@lucide/vue'
import { firma, oMnie } from '~/data/firma'
</script>

<template>
  <section id="o-mnie" class="section-y relative isolate overflow-hidden bg-graphite-900">
    <div class="absolute inset-0 -z-10 grid-pattern opacity-40" />
    <div
      class="absolute -right-40 top-1/4 -z-10 h-[30rem] w-[30rem] rounded-full bg-amp-500/6 blur-[120px]"
    />

    <div class="container-x grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
      <!-- Portret -->
      <div v-reveal class="relative">
        <div class="overflow-hidden rounded-card border border-white/8">
          <img
            :src="zasob('/img/grzegorz.jpg')"
            alt="Grzegorz Markiewicz — właściciel GM Usługi Elektryczne"
            width="1000"
            height="1250"
            loading="lazy"
            class="h-full w-full object-cover"
          >
        </div>

        <!-- Plakietka z podpisem, wychodząca poza kadr -->
        <div
          class="absolute -bottom-6 left-6 right-10 rounded-2xl border border-white/10 bg-graphite-850/95 p-5 backdrop-blur-sm sm:left-8 sm:right-14"
        >
          <p class="font-display text-base font-semibold text-white">
            {{ oMnie.podpis }}
          </p>
          <p class="mt-1 text-xs text-graphite-400">
            {{ oMnie.podpisRola }}
          </p>
        </div>
      </div>

      <!-- Treść -->
      <div class="mt-12 lg:mt-0">
        <SectionHeading eyebrow="O mnie" :title="oMnie.naglowek" />

        <div class="mt-7 space-y-5">
          <p
            v-for="(a, i) in oMnie.akapity"
            :key="i"
            v-reveal="80 + i * 70"
            class="leading-relaxed text-graphite-300"
          >
            {{ a }}
          </p>
        </div>

        <dl v-reveal="260" class="mt-10 grid gap-6 border-t border-white/8 pt-8 sm:grid-cols-3">
          <div v-for="l in oMnie.liczby" :key="l.etykieta">
            <dt class="font-display text-2xl font-bold text-amp-500">
              {{ l.wartosc }}
            </dt>
            <dd class="mt-1.5 text-base leading-snug text-graphite-400">
              {{ l.etykieta }}
            </dd>
          </div>
        </dl>

        <BaseButton :to="`tel:${firma.telefonRaw}`" size="lg" class="mt-10">
          <Phone class="h-[1.05rem] w-[1.05rem]" :stroke-width="2.4" />
          Porozmawiajmy: {{ firma.telefon }}
        </BaseButton>
      </div>
    </div>
  </section>
</template>
