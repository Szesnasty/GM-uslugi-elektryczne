<script setup lang="ts">
import { Phone, Mail, MapPin, Check, ArrowRight, ChevronDown } from '@lucide/vue'
import { firma } from '~/data/firma'

const { gotowe, otwarte, dzisiaj } = useGodziny()

const punkty = ['Bezpłatna wycena', 'Protokoły z pomiarów', 'Faktura VAT']
</script>

<template>
  <section class="relative isolate overflow-hidden bg-graphite-950 pt-20">
    <!-- Tło: zdjęcie + siatka techniczna + poświata -->
    <div class="absolute inset-0 -z-10">
      <img
        :src="zasob('/img/hero.jpg')"
        alt=""
        aria-hidden="true"
        class="absolute inset-0 h-full w-full object-cover opacity-60"
      >
      <div class="absolute inset-0 grid-pattern opacity-70" />
      <div
        class="glow-breathe absolute -top-40 right-[-10%] h-[42rem] w-[42rem] rounded-full bg-amp-500/12 blur-[120px]"
      />
      <div
        class="absolute bottom-[-20%] left-[-15%] h-[36rem] w-[36rem] rounded-full bg-volt-500/8 blur-[130px]"
      />
      <!-- Wygaszenie ku dołowi, żeby sekcja płynnie przechodziła w następną -->
      <div
        class="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-graphite-900 to-transparent"
      />
    </div>

    <div class="container-x grid items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
      <!-- ── Treść ─────────────────────────────────────────────────────── -->
      <div>
        <p
          v-reveal
          class="inline-flex items-center gap-2 rounded-full border border-amp-500/25 bg-amp-500/8 px-4 py-2 text-xs font-medium text-amp-300"
        >
          <MapPin class="h-3.5 w-3.5" :stroke-width="2.2" />
          Niewodnica Nargilewska-Kolonia · powiat białostocki
        </p>

        <h1
          v-reveal="80"
          class="mt-7 text-[2.6rem] leading-[1.05] text-white sm:text-6xl lg:text-[4.1rem]"
        >
          Instalacje elektryczne<br >
          <span class="text-amp-500">Białystok i okolice</span>
        </h1>

        <p v-reveal="160" class="mt-7 max-w-xl text-lg leading-relaxed text-graphite-300 sm:text-xl">
          Nowe instalacje w domach, wymiana starych, pomiary z protokołem i awarie.
          <span class="text-white">{{ firma.wlasciciel }}</span> — elektryk z Niewodnicy
          Nargilewskiej, na budowach w powiecie białostockim od lat.
        </p>

        <ul v-reveal="220" class="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          <li
            v-for="p in punkty"
            :key="p"
            class="flex items-center gap-2 text-base font-medium text-graphite-200"
          >
            <span class="flex h-5 w-5 items-center justify-center rounded-full bg-amp-500/15">
              <Check class="h-3 w-3 text-amp-400" :stroke-width="3" />
            </span>
            {{ p }}
          </li>
        </ul>

        <div v-reveal="280" class="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <BaseButton :to="`tel:${firma.telefonRaw}`" size="lg">
            <Phone class="h-[1.05rem] w-[1.05rem]" :stroke-width="2.4" />
            Zadzwoń: {{ firma.telefon }}
          </BaseButton>

          <BaseButton to="/#kontakt" variant="secondary" size="lg">
            Bezpłatna wycena
            <ArrowRight
              class="h-[1.05rem] w-[1.05rem] transition-transform group-hover:translate-x-0.5"
              :stroke-width="2.2"
            />
          </BaseButton>
        </div>
      </div>

      <!-- ── Karta kontaktowa ──────────────────────────────────────────── -->
      <div v-reveal="200" class="relative lg:pl-6">
        <div class="surface-dark relative overflow-hidden p-7 sm:p-9">
          <!-- Bursztynowa krawędź „pod napięciem" -->
          <div
            class="current-line absolute inset-x-0 top-0 h-px overflow-hidden bg-amp-500/25"
            aria-hidden="true"
          />

          <div class="flex items-center justify-between gap-4">
            <p class="eyebrow">Kontakt bezpośredni</p>

            <!-- Status liczony dopiero po stronie klienta -->
            <span
              v-if="gotowe"
              class="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold"
              :class="otwarte
                ? 'bg-emerald-400/12 text-emerald-300'
                : 'bg-graphite-600/40 text-graphite-300'"
            >
              <span
                class="h-1.5 w-1.5 rounded-full"
                :class="otwarte ? 'bg-emerald-400' : 'bg-graphite-400'"
              />
              {{ otwarte ? 'Teraz odbieram' : 'Poza godzinami' }}
            </span>
          </div>

          <a
            :href="`tel:${firma.telefonRaw}`"
            class="mt-6 block font-display text-4xl font-bold tracking-tight text-white transition-colors hover:text-amp-400 sm:text-[2.75rem]"
          >
            {{ firma.telefon }}
          </a>

          <p class="mt-3 text-base leading-relaxed text-graphite-400">
            <template v-if="gotowe && dzisiaj?.od">
              Dziś czynne {{ dzisiaj.od }}–{{ dzisiaj.do }}.
            </template>
            <template v-else-if="gotowe">
              Dziś zamknięte.
            </template>
            <template v-else>
              Pon.–pt. {{ firma.godziny[0]?.od }}–{{ firma.godziny[0]?.do }}, sob.
              {{ firma.godziny[1]?.od }}–{{ firma.godziny[1]?.do }}.
            </template>
            Jeśli nie odbieram, jestem pod napięciem przy robocie — oddzwonię.
          </p>

          <hr class="my-7 border-white/8">

          <dl class="space-y-4 text-base">
            <div class="flex justify-between gap-4">
              <dt class="text-graphite-400">Dojazd</dt>
              <dd class="text-right font-medium text-graphite-200">
                Białystok i powiat białostocki
              </dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-graphite-400">Wycena</dt>
              <dd class="text-right font-medium text-graphite-200">
                Bezpłatna, po oględzinach
              </dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-graphite-400">Rozliczenie</dt>
              <dd class="text-right font-medium text-graphite-200">
                Faktura VAT · gotówka · przelew
              </dd>
            </div>
          </dl>

          <BaseButton :to="`mailto:${firma.email}`" variant="secondary" block class="mt-8">
            <Mail class="h-4 w-4" :stroke-width="2.2" />
            Napisz e-mail
          </BaseButton>
        </div>
      </div>
    </div>

    <!-- Delikatna zachęta do przewinięcia -->
    <div class="container-x hidden pb-10 lg:block">
      <a
        href="#uslugi"
        class="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-graphite-400 transition-colors hover:text-amp-400"
      >
        <ChevronDown class="h-4 w-4 animate-bounce" :stroke-width="2" />
        Zobacz zakres usług
      </a>
    </div>
  </section>
</template>
