<script setup lang="ts">
import { Phone, Mail, MapPin, Star } from '@lucide/vue'
import { firma, uslugi } from '~/data/firma'

const rok = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-white/8 bg-graphite-950">
    <div class="container-x py-16 lg:py-20">
      <div class="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
        <!-- Firma -->
        <div>
          <AppLogo />

          <p class="mt-6 max-w-sm text-base leading-relaxed text-graphite-400">
            Instalacje elektryczne, modernizacje, pomiary z protokołem i usuwanie
            awarii. Białystok, gmina Juchnowiec Kościelny i okolice powiatu
            białostockiego.
          </p>

          <div v-if="firma.social.google || firma.social.facebook" class="mt-7 flex gap-3">
            <a
              v-if="firma.social.google"
              :href="firma.social.google"
              target="_blank"
              rel="noopener noreferrer"
              class="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 text-graphite-300 transition-colors hover:border-amp-500/50 hover:text-amp-400"
              aria-label="Opinie w Google"
            >
              <Star class="h-4 w-4" :stroke-width="2" />
            </a>
            <a
              v-if="firma.social.facebook"
              :href="firma.social.facebook"
              target="_blank"
              rel="noopener noreferrer"
              class="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 text-graphite-300 transition-colors hover:border-amp-500/50 hover:text-amp-400"
              aria-label="Facebook"
            >
              <!-- Lucide nie zawiera już ikon marek — logotyp wstawiony wprost -->
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 8.5V7c0-.83.67-1 1.5-1H17V3h-2.5A4 4 0 0 0 11 7v1.5H8.5V12H11v9h3v-9h2.5l.5-3.5H14Z" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Usługi -->
        <nav aria-labelledby="stopka-uslugi">
          <p id="stopka-uslugi" class="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Usługi
          </p>
          <ul class="mt-5 space-y-2.5">
            <li v-for="u in uslugi" :key="u.slug">
              <NuxtLink
                :to="`/uslugi/${u.slug}`"
                class="text-base text-graphite-400 transition-colors hover:text-amp-400"
              >
                {{ u.tytul }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <!-- Kontakt -->
        <div>
          <p class="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Kontakt
          </p>

          <ul class="mt-5 space-y-4 text-base">
            <li>
              <a
                :href="`tel:${firma.telefonRaw}`"
                class="flex items-center gap-3 text-graphite-300 transition-colors hover:text-amp-400"
              >
                <Phone class="h-4 w-4 shrink-0 text-amp-500" :stroke-width="2" />
                {{ firma.telefon }}
              </a>
            </li>
            <li>
              <a
                :href="`mailto:${firma.email}`"
                class="flex items-center gap-3 break-all text-graphite-300 transition-colors hover:text-amp-400"
              >
                <Mail class="h-4 w-4 shrink-0 text-amp-500" :stroke-width="2" />
                {{ firma.email }}
              </a>
            </li>
            <li class="flex items-start gap-3 text-graphite-400">
              <MapPin class="mt-0.5 h-4 w-4 shrink-0 text-amp-500" :stroke-width="2" />
              <span>
                {{ firma.adres.ulica }}<br >
                {{ firma.adres.kod }} {{ firma.adres.miejscowosc }}
              </span>
            </li>
          </ul>

          <div class="mt-7 border-t border-white/8 pt-5 text-sm">
            <p class="font-display font-semibold text-white">Godziny pracy</p>
            <ul class="mt-3 space-y-1.5 text-graphite-400">
              <li v-for="g in firma.godziny" :key="g.dni" class="flex justify-between gap-4">
                <span>{{ g.dni }}</span>
                <span :class="g.od ? 'text-graphite-300' : ''">
                  {{ g.od ? `${g.od}–${g.do}` : 'zamknięte' }}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div
        class="mt-14 flex flex-col gap-4 border-t border-white/8 pt-8 text-xs text-graphite-500 sm:flex-row sm:items-center sm:justify-between"
      >
        <p>© {{ rok }} {{ firma.nazwaPelna }}. Wszelkie prawa zastrzeżone.</p>

        <nav class="flex gap-6" aria-label="Informacje prawne">
          <NuxtLink to="/polityka-prywatnosci" class="transition-colors hover:text-graphite-300">
            Polityka prywatności
          </NuxtLink>
          <a href="#tresc" class="transition-colors hover:text-graphite-300">
            Do góry
          </a>
        </nav>
      </div>
    </div>

    <!-- Zapas miejsca pod przyklejony pasek telefonu na telefonach -->
    <div class="h-20 md:hidden" aria-hidden="true" />
  </footer>
</template>
