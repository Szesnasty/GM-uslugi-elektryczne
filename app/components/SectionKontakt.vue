<script setup lang="ts">
import { Phone, Mail, MapPin, Clock, Navigation, MessageSquare, Copy, Check } from '@lucide/vue'
import { firma } from '~/data/firma'

const { gotowe, otwarte, dzisiaj } = useGodziny()

const trasaHref = computed(
  () =>
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      `${firma.adres.ulica}, ${firma.adres.kod} ${firma.adres.miejscowosc}`,
    )}`,
)

/** Kopiowanie numeru — wygodne, gdy ktoś przegląda stronę na komputerze. */
const skopiowano = ref(false)
const kopiuj = async () => {
  try {
    await navigator.clipboard.writeText(firma.telefon)
    skopiowano.value = true
    setTimeout(() => { skopiowano.value = false }, 2000)
  } catch {
    // Przeglądarka nie dała dostępu do schowka — numer i tak jest widoczny obok
  }
}

/**
 * Praktyczna podpowiedź zamiast formularza: im więcej z tych rzeczy klient
 * powie w pierwszej rozmowie, tym szybciej padnie konkretna cena.
 */
const przedTelefonem = [
  'Czego dotyczy sprawa — nowa instalacja, wymiana, awaria czy pomiary',
  'Rodzaj i metraż budynku oraz etap prac (stan surowy, remont, gotowy dom)',
  'Miejscowość, żeby od razu ustalić dojazd',
  'Termin, który Cię interesuje',
]
</script>

<template>
  <section id="kontakt" class="section-y relative isolate overflow-hidden bg-graphite-950">
    <div class="absolute inset-0 -z-10 grid-pattern opacity-50" />
    <div
      class="glow-breathe absolute -right-32 top-10 -z-10 h-[34rem] w-[34rem] rounded-full bg-amp-500/8 blur-[130px]"
    />

    <div class="container-x">
      <SectionHeading
        eyebrow="Kontakt"
        title="Zadzwoń — to najszybsza droga"
        lead="Bez formularzy i czekania na odpowiedź. Przy prostych sprawach od razu przez telefon powiem, ile to kosztuje i kiedy mogę przyjechać."
        align="center"
      />

      <!-- ── Dwie główne drogi kontaktu ────────────────────────────────── -->
      <div class="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
        <!-- Telefon -->
        <div
          v-reveal
          class="relative overflow-hidden rounded-card border border-amp-500/25 bg-amp-500/8 p-8"
        >
          <div
            class="current-line absolute inset-x-0 top-0 h-px overflow-hidden bg-amp-500/30"
            aria-hidden="true"
          />

          <div class="flex items-start justify-between gap-4">
            <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-amp-500 text-graphite-950">
              <Phone class="h-5 w-5" :stroke-width="2.4" />
            </span>

            <span
              v-if="gotowe"
              class="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold"
              :class="otwarte
                ? 'bg-emerald-400/12 text-emerald-300'
                : 'bg-graphite-700/60 text-graphite-300'"
            >
              <span
                class="h-1.5 w-1.5 rounded-full"
                :class="otwarte ? 'bg-emerald-400' : 'bg-graphite-400'"
              />
              {{ otwarte ? 'Teraz odbieram' : 'Poza godzinami' }}
            </span>
          </div>

          <p class="mt-6 text-xs font-medium uppercase tracking-wider text-amp-300">
            Telefon
          </p>

          <a
            :href="`tel:${firma.telefonRaw}`"
            class="mt-2 block font-display text-4xl font-bold tracking-tight text-white transition-colors hover:text-amp-300"
          >
            {{ firma.telefon }}
          </a>

          <p class="mt-3 text-base leading-relaxed text-graphite-300">
            <template v-if="gotowe && dzisiaj?.od">
              Dziś czynne {{ dzisiaj.od }}–{{ dzisiaj.do }}.
            </template>
            <template v-else-if="gotowe">
              Dziś zamknięte — zadzwoń w dzień roboczy albo wyślij SMS.
            </template>
            <template v-else>
              Pon.–pt. {{ firma.godziny[0]?.od }}–{{ firma.godziny[0]?.do }}.
            </template>
            Nie odbieram? Jestem przy robocie — oddzwonię.
          </p>

          <div class="mt-7 flex flex-wrap gap-3">
            <BaseButton :to="`tel:${firma.telefonRaw}`">
              <Phone class="h-4 w-4" :stroke-width="2.4" />
              Zadzwoń
            </BaseButton>

            <BaseButton :to="`sms:${firma.telefonRaw}`" variant="secondary">
              <MessageSquare class="h-4 w-4" :stroke-width="2.2" />
              Wyślij SMS
            </BaseButton>

            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-white/10"
              @click="kopiuj"
            >
              <Check v-if="skopiowano" class="h-4 w-4 text-emerald-400" :stroke-width="2.6" />
              <Copy v-else class="h-4 w-4" :stroke-width="2.2" />
              {{ skopiowano ? 'Skopiowano' : 'Kopiuj numer' }}
            </button>
          </div>
        </div>

        <!-- E-mail -->
        <div v-reveal="90" class="surface-dark flex flex-col p-8">
          <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.07] text-amp-400">
            <Mail class="h-5 w-5" :stroke-width="2" />
          </span>

          <p class="mt-6 text-xs font-medium uppercase tracking-wider text-graphite-400">
            E-mail
          </p>

          <a
            :href="`mailto:${firma.email}`"
            class="mt-2 block break-all font-display text-xl font-semibold text-white transition-colors hover:text-amp-400 sm:text-2xl"
          >
            {{ firma.email }}
          </a>

          <p class="mt-3 flex-1 text-base leading-relaxed text-graphite-400">
            Wygodne przy większych zleceniach — możesz od razu dołączyć rzut
            budynku, projekt instalacji albo zdjęcia rozdzielnicy. Odpisuję
            zwykle tego samego dnia roboczego.
          </p>

          <BaseButton :to="`mailto:${firma.email}`" variant="secondary" class="mt-7">
            <Mail class="h-4 w-4" :stroke-width="2.2" />
            Napisz wiadomość
          </BaseButton>
        </div>
      </div>

      <!-- ── Adres, godziny, podpowiedź ────────────────────────────────── -->
      <div class="mx-auto mt-5 grid max-w-4xl gap-5 md:grid-cols-2">
        <div v-reveal="60" class="surface-dark p-8">
          <div class="flex items-start gap-4">
            <span class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-amp-400">
              <MapPin class="h-4 w-4" :stroke-width="2" />
            </span>
            <div>
              <p class="text-xs uppercase tracking-wider text-graphite-500">Adres</p>
              <p class="mt-1.5 font-display text-base font-semibold text-white">
                {{ firma.nazwaPelna }}
              </p>
              <p class="mt-1 text-base leading-relaxed text-graphite-300">
                {{ firma.adres.ulica }}<br >
                {{ firma.adres.kod }} {{ firma.adres.miejscowosc }}
              </p>
            </div>
          </div>

          <div class="mt-7 flex items-start gap-4 border-t border-white/8 pt-6">
            <span class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-amp-400">
              <Clock class="h-4 w-4" :stroke-width="2" />
            </span>
            <div class="flex-1">
              <p class="text-xs uppercase tracking-wider text-graphite-500">Godziny pracy</p>
              <ul class="mt-2 space-y-1.5 text-base">
                <li
                  v-for="g in firma.godziny"
                  :key="g.dni"
                  class="flex justify-between gap-4"
                >
                  <span class="text-graphite-400">{{ g.dni }}</span>
                  <span :class="g.od ? 'text-graphite-200' : 'text-graphite-500'">
                    {{ g.od ? `${g.od}–${g.do}` : 'zamknięte' }}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <BaseButton :to="trasaHref" variant="secondary" block class="mt-7">
            <Navigation class="h-4 w-4" :stroke-width="2.2" />
            Wyznacz trasę
          </BaseButton>
        </div>

        <div v-reveal="120" class="surface-dark p-8">
          <p class="eyebrow">
            <span class="current-line relative h-px w-8 overflow-hidden bg-amp-500/40" aria-hidden="true" />
            Zanim zadzwonisz
          </p>

          <p class="mt-4 text-base leading-relaxed text-graphite-400">
            Nie musisz nic przygotowywać — ale im więcej z tych rzeczy powiesz
            od razu, tym szybciej podam konkretną cenę zamiast widełek.
          </p>

          <ul class="mt-6 space-y-3.5">
            <li
              v-for="(p, i) in przedTelefonem"
              :key="i"
              class="flex items-start gap-3 text-base leading-relaxed text-graphite-200"
            >
              <span
                class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amp-500/15 font-display text-[0.65rem] font-bold text-amp-400"
              >
                {{ i + 1 }}
              </span>
              {{ p }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
