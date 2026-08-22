<script setup lang="ts">
import { Plus, Phone } from '@lucide/vue'
import { faq, firma } from '~/data/firma'
</script>

<template>
  <section id="faq" class="section-y bg-sand-100 text-graphite-900">
    <div class="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div class="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading
          eyebrow="Pytania i odpowiedzi"
          title="To, o co pytają najczęściej"
          lead="Zebrane pytania, które padają w pierwszej rozmowie telefonicznej."
          tone="light"
        />

        <div v-reveal="120" class="mt-8 rounded-card border border-sand-200 bg-white p-6">
          <p class="text-base leading-relaxed text-graphite-600">
            Nie ma tu Twojego pytania? Zadzwoń — na proste rzeczy odpowiem od ręki,
            bez umawiania wizyty.
          </p>
          <BaseButton :to="`tel:${firma.telefonRaw}`" class="mt-5">
            <Phone class="h-4 w-4" :stroke-width="2.4" />
            {{ firma.telefon }}
          </BaseButton>
        </div>
      </div>

      <!-- <details> zamiast własnego akordeonu: działa bez JavaScriptu
           i jest poprawnie obsługiwane przez czytniki ekranu -->
      <div class="space-y-3">
        <details
          v-for="(f, i) in faq"
          :key="i"
          v-reveal="i * 70"
          class="group rounded-card border border-sand-200 bg-white transition-colors open:border-amp-500/40"
        >
          <summary
            class="flex cursor-pointer list-none items-center justify-between gap-5 p-6 font-display text-lg font-semibold text-graphite-900 [&::-webkit-details-marker]:hidden"
          >
            {{ f.pytanie }}
            <span
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sand-100 text-graphite-500 transition-all duration-300 group-open:rotate-45 group-open:bg-amp-500 group-open:text-graphite-950"
            >
              <Plus class="h-4 w-4" :stroke-width="2.4" />
            </span>
          </summary>

          <div class="px-6 pb-6 text-base leading-relaxed text-graphite-600">
            {{ f.odpowiedz }}
          </div>
        </details>
      </div>
    </div>
  </section>
</template>
