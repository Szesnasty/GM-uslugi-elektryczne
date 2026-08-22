<script setup lang="ts">
import { MapPin, Navigation, Check } from '@lucide/vue'
import { firma, obszar } from '~/data/firma'

/**
 * Mapa ładuje się dopiero po kliknięciu.
 * Osadzenie Google Maps ustawia pliki cookie już przy wejściu na stronę —
 * przy ładowaniu na żądanie odwiedzający sam decyduje, czy się na to godzi,
 * a strona startuje szybciej.
 */
const mapaWidoczna = ref(false)

const mapaSrc = computed(
  () => `https://maps.google.com/maps?q=${firma.geo.lat},${firma.geo.lng}&z=11&output=embed`,
)

const trasaHref = computed(
  () =>
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      `${firma.adres.ulica}, ${firma.adres.kod} ${firma.adres.miejscowosc}`,
    )}`,
)
</script>

<template>
  <section id="obszar" class="section-y bg-sand-50 text-graphite-900">
    <div class="container-x grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
      <div>
        <SectionHeading
          eyebrow="Obszar działania"
          title="Białystok i powiat białostocki"
          lead="Bazę mam w Niewodnicy Nargilewskiej-Kolonii, więc do Białegostoku i okolicznych gmin mam blisko. Poniżej miejscowości, w których bywam najczęściej — jeśli Twojej nie ma na liście, po prostu zadzwoń."
          tone="light"
        />

        <ul v-reveal="100" class="mt-10 flex flex-wrap gap-2">
          <li
            v-for="m in obszar"
            :key="m"
            class="inline-flex items-center gap-1.5 rounded-full border border-sand-300 bg-white px-3.5 py-2 text-base font-medium text-graphite-700"
          >
            <Check class="h-3.5 w-3.5 text-amp-600" :stroke-width="2.6" />
            {{ m }}
          </li>
        </ul>

        <div v-reveal="180" class="mt-10 rounded-card border border-sand-200 bg-white p-6">
          <p class="flex items-start gap-3 text-base leading-relaxed text-graphite-600">
            <MapPin class="mt-0.5 h-5 w-5 shrink-0 text-amp-600" :stroke-width="2" />
            <span>
              <span class="block font-display font-semibold text-graphite-900">
                {{ firma.nazwaPelna }}
              </span>
              {{ firma.adres.ulica }}<br >
              {{ firma.adres.kod }} {{ firma.adres.miejscowosc }}
            </span>
          </p>

          <BaseButton :to="trasaHref" variant="ghost" class="mt-5">
            <Navigation class="h-4 w-4" :stroke-width="2.2" />
            Wyznacz trasę
          </BaseButton>
        </div>
      </div>

      <!-- Mapa ładowana na żądanie -->
      <div v-reveal="120" class="relative min-h-[24rem] overflow-hidden rounded-card border border-sand-200 bg-graphite-900 lg:min-h-full">
        <iframe
          v-if="mapaWidoczna"
          :src="mapaSrc"
          class="absolute inset-0 h-full w-full"
          style="border: 0"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          title="Mapa — obszar działania GM Usługi Elektryczne"
        />

        <div v-else class="absolute inset-0">
          <div class="absolute inset-0 grid-pattern opacity-60" />
          <div class="absolute inset-0 bg-gradient-to-br from-graphite-850 via-graphite-900 to-graphite-950 opacity-90" />

          <div class="relative flex h-full flex-col items-center justify-center gap-5 p-8 text-center">
            <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-amp-500/12 text-amp-400">
              <MapPin class="h-6 w-6" :stroke-width="1.8" />
            </span>

            <div>
              <p class="font-display text-lg font-semibold text-white">
                Mapa obszaru działania
              </p>
              <p class="mx-auto mt-2 max-w-xs text-base leading-relaxed text-graphite-400">
                Mapa pochodzi z Google i ustawia własne pliki cookie. Ładuje się
                dopiero, gdy o to poprosisz.
              </p>
            </div>

            <BaseButton size="md" @click="mapaWidoczna = true">
              Pokaż mapę
            </BaseButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
