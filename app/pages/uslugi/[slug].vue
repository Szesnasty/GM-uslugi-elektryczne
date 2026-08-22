<script setup lang="ts">
import { Phone, Check, ArrowLeft, ArrowUpRight, Lightbulb } from '@lucide/vue'
import { firma, uslugi } from '~/data/firma'

const route = useRoute()

const usluga = computed(() => uslugi.find((u) => u.slug === route.params.slug))

// Nieistniejący slug → prawdziwe 404 zamiast pustej strony
if (!usluga.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Nie znaleziono takiej usługi',
    fatal: true,
  })
}

const pozostale = computed(() =>
  uslugi.filter((u) => u.slug !== route.params.slug).slice(0, 3),
)

useMeta({
  tytul: `${usluga.value.tytul} — Białystok i okolice`,
  opis: usluga.value.krotki,
  sciezka: `/uslugi/${usluga.value.slug}`,
})

useJsonLd(
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: usluga.value.tytul,
    description: usluga.value.krotki,
    serviceType: usluga.value.tytul,
    areaServed: { '@type': 'City', name: 'Białystok' },
    provider: {
      '@type': 'Electrician',
      name: firma.nazwaPelna,
      telephone: firma.telefonRaw,
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Strona główna', item: firma.url },
      {
        '@type': 'ListItem',
        position: 2,
        name: usluga.value.tytul,
        item: `${firma.url}/uslugi/${usluga.value.slug}`,
      },
    ],
  },
)
</script>

<template>
  <!-- Stały element w korzeniu. `v-if` na samym korzeniu renderuje przy
       fałszu węzeł komentarza, którego <Transition> nie potrafi animować —
       przejście między stronami kończyłoby się pustą stroną. -->
  <div>
    <article v-if="usluga">
      <!-- ── Nagłówek ──────────────────────────────────────────────────── -->
      <header class="relative isolate overflow-hidden bg-graphite-950 pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div class="absolute inset-0 -z-10 grid-pattern opacity-50" />
        <div
          class="glow-breathe absolute -top-32 right-0 -z-10 h-[32rem] w-[32rem] rounded-full bg-amp-500/10 blur-[120px]"
        />

        <div class="container-x">
          <nav aria-label="Ścieżka nawigacji">
            <NuxtLink
              to="/#uslugi"
              class="inline-flex items-center gap-2 text-sm font-medium text-graphite-400 transition-colors hover:text-amp-400"
            >
              <ArrowLeft class="h-4 w-4" :stroke-width="2.2" />
              Wszystkie usługi
            </NuxtLink>
          </nav>

          <div class="mt-8 flex flex-col gap-7 lg:flex-row lg:items-start lg:gap-10">
            <span
              class="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-amp-500 text-graphite-950"
            >
              <IkonaUslugi :nazwa="usluga.ikona" class="h-7 w-7" />
            </span>

            <div class="max-w-3xl">
              <h1 class="text-3xl leading-[1.12] text-white sm:text-4xl lg:text-5xl">
                {{ usluga.tytul }}
              </h1>
              <p class="mt-5 text-lg leading-relaxed text-graphite-300 sm:text-xl">
                {{ usluga.krotki }}
              </p>

              <BaseButton :to="`tel:${firma.telefonRaw}`" size="lg" class="mt-8">
                <Phone class="h-[1.05rem] w-[1.05rem]" :stroke-width="2.4" />
                Zapytaj o wycenę: {{ firma.telefon }}
              </BaseButton>
            </div>
          </div>
        </div>
      </header>

      <!-- ── Treść ─────────────────────────────────────────────────────── -->
      <section class="section-y bg-sand-50 text-graphite-900">
        <div class="container-x grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div v-reveal>
            <p class="eyebrow">
              <span class="current-line relative h-px w-8 overflow-hidden bg-amp-500/40" aria-hidden="true" />
              Na czym to polega
            </p>

            <p class="mt-6 text-lg leading-relaxed text-graphite-700 sm:text-xl">
              {{ usluga.intro }}
            </p>

            <!-- Wyróżniona uwaga praktyczna -->
            <aside
              class="mt-10 flex gap-4 rounded-card border border-amp-500/30 bg-amp-500/8 p-6"
            >
              <Lightbulb class="h-5 w-5 shrink-0 text-amp-600" :stroke-width="2" />
              <p class="text-base leading-relaxed text-graphite-700">
                {{ usluga.dlaczego }}
              </p>
            </aside>
          </div>

          <div v-reveal="100" class="rounded-card border border-sand-200 bg-white p-8">
            <h2 class="text-xl text-graphite-900">Co obejmuje usługa</h2>

            <ul class="mt-6 space-y-4">
              <li
                v-for="(z, i) in usluga.zakres"
                :key="i"
                class="flex items-start gap-3 text-base leading-relaxed text-graphite-600"
              >
                <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amp-500/15">
                  <Check class="h-3 w-3 text-amp-600" :stroke-width="3" />
                </span>
                {{ z }}
              </li>
            </ul>

            <div class="mt-8 border-t border-sand-200 pt-6">
              <p class="text-base leading-relaxed text-graphite-500">
                Zakres dopasowuję do konkretnego budynku. Wycena po oględzinach
                jest bezpłatna i niezobowiązująca.
              </p>
              <BaseButton :to="`tel:${firma.telefonRaw}`" variant="ghost" block class="mt-5">
                <Phone class="h-4 w-4" :stroke-width="2.2" />
                {{ firma.telefon }}
              </BaseButton>
            </div>
          </div>
        </div>
      </section>

      <!-- ── Pozostałe usługi ──────────────────────────────────────────── -->
      <section class="section-y bg-sand-100 text-graphite-900">
        <div class="container-x">
          <h2 v-reveal class="text-2xl text-graphite-900 sm:text-3xl">
            Sprawdź też
          </h2>

          <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <NuxtLink
              v-for="(u, i) in pozostale"
              :key="u.slug"
              v-reveal="i * 90"
              :to="`/uslugi/${u.slug}`"
              class="group flex flex-col rounded-card border border-sand-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-amp-500/50 hover:shadow-lift"
            >
              <span
                class="flex h-11 w-11 items-center justify-center rounded-xl bg-graphite-900 text-amp-400 transition-colors group-hover:bg-amp-500 group-hover:text-graphite-950"
              >
                <IkonaUslugi :nazwa="u.ikona" class="h-5 w-5" />
              </span>

              <h3 class="mt-5 text-base leading-snug text-graphite-900">
                {{ u.tytul }}
              </h3>
              <p class="mt-2.5 flex-1 text-base leading-relaxed text-graphite-500">
                {{ u.krotki }}
              </p>

              <span class="mt-5 inline-flex items-center gap-1.5 font-display text-base font-semibold text-graphite-900 group-hover:text-amp-600">
                Szczegóły
                <ArrowUpRight class="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" :stroke-width="2.2" />
              </span>
            </NuxtLink>
          </div>
        </div>
      </section>

      <SectionKontakt />
    </article>
  </div>
</template>
