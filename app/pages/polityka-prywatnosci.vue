<script setup lang="ts">
/**
 * ⚠️ DOKUMENT WZORCOWY — przed publikacją warto dać go do sprawdzenia osobie
 * znającej RODO. Opisuje stan faktyczny tej strony: brak formularza, brak
 * analityki, brak własnych plików cookie; jedyny element zewnętrzny to mapa
 * Google ładowana dopiero po kliknięciu przez odwiedzającego.
 */
import { firma } from '~/data/firma'

useMeta({
  tytul: 'Polityka prywatności',
  opis: `Informacja o przetwarzaniu danych osobowych — ${firma.nazwaPelna}.`,
  sciezka: '/polityka-prywatnosci',
})

const sekcje = [
  {
    tytul: 'Kto jest administratorem danych',
    tresc: [
      `Administratorem danych osobowych jest ${firma.nazwaPelna}, ${firma.adres.ulica}, ${firma.adres.kod} ${firma.adres.miejscowosc}.`,
      `Kontakt w sprawach dotyczących danych osobowych: telefon ${firma.telefon}, e-mail ${firma.email}.`,
    ],
  },
  {
    tytul: 'Jakie dane zbieramy',
    tresc: [
      'Strona nie zawiera formularza kontaktowego ani żadnego innego mechanizmu zbierania danych. Nie prowadzimy newslettera i nie zakładamy kont użytkowników.',
      'Dane osobowe otrzymujemy wyłącznie wtedy, gdy sam(a) je przekażesz — dzwoniąc pod podany numer telefonu albo pisząc na podany adres e-mail. Zwykle jest to imię, numer telefonu lub adres e-mail oraz adres miejsca wykonania usługi.',
    ],
  },
  {
    tytul: 'W jakim celu i na jakiej podstawie',
    tresc: [
      'Dane przekazane w rozmowie lub w wiadomości wykorzystujemy wyłącznie po to, żeby odpowiedzieć na zapytanie, przygotować wycenę i — jeśli dojdzie do współpracy — wykonać oraz rozliczyć usługę.',
      'Podstawą przetwarzania jest podjęcie działań na Twoje żądanie przed zawarciem umowy oraz wykonanie umowy (art. 6 ust. 1 lit. b RODO), a w zakresie dokumentacji księgowej — obowiązek prawny (art. 6 ust. 1 lit. c RODO).',
    ],
  },
  {
    tytul: 'Jak długo przechowujemy dane',
    tresc: [
      'Zapytania, które nie zakończyły się zleceniem, usuwamy po zakończeniu korespondencji. Dane związane ze zrealizowanymi usługami przechowujemy przez okres wymagany przepisami podatkowymi i przez czas przedawnienia ewentualnych roszczeń.',
    ],
  },
  {
    tytul: 'Pliki cookie i narzędzia zewnętrzne',
    tresc: [
      'Ta strona nie zapisuje własnych plików cookie i nie korzysta z narzędzi analitycznych ani reklamowych. Nie śledzimy odwiedzających.',
      'Na stronie osadzona jest mapa Google. Ładuje się ona dopiero po kliknięciu przycisku „Pokaż mapę" — do tego momentu żadne zapytanie do Google nie zostaje wysłane. Po uruchomieniu mapy zastosowanie mają zasady prywatności Google LLC.',
    ],
  },
  {
    tytul: 'Komu przekazujemy dane',
    tresc: [
      'Danych nie sprzedajemy ani nie udostępniamy w celach marketingowych. Mogą one trafić wyłącznie do podmiotów obsługujących nas w zakresie niezbędnym do wykonania usługi — biura rachunkowego, dostawcy poczty elektronicznej oraz firmy hostującej stronę.',
    ],
  },
  {
    tytul: 'Twoje prawa',
    tresc: [
      'Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia lub ograniczenia przetwarzania, a także prawo do przenoszenia danych i wniesienia sprzeciwu wobec przetwarzania.',
      'Przysługuje Ci również prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).',
      'Podanie danych jest dobrowolne, ale bez numeru telefonu lub adresu e-mail nie będziemy w stanie odpowiedzieć na zapytanie ani wykonać usługi.',
    ],
  },
]
</script>

<template>
  <article>
    <header class="relative isolate overflow-hidden bg-graphite-950 pt-32 pb-14 lg:pt-40 lg:pb-20">
      <div class="absolute inset-0 -z-10 grid-pattern opacity-40" />
      <div class="container-x">
        <p class="eyebrow">
          <span class="current-line relative h-px w-8 overflow-hidden bg-amp-500/40" aria-hidden="true" />
          Informacja prawna
        </p>
        <h1 class="mt-4 text-3xl text-white sm:text-4xl lg:text-5xl">
          Polityka prywatności
        </h1>
        <p class="mt-5 max-w-2xl leading-relaxed text-graphite-300">
          Krótko i bez prawniczego żargonu: co dzieje się z danymi, które
          przekazujesz, kontaktując się z GM Usługi Elektryczne.
        </p>
      </div>
    </header>

    <section class="section-y bg-sand-50 text-graphite-900">
      <div class="container-x max-w-3xl">
        <div
          v-for="(s, i) in sekcje"
          :key="s.tytul"
          v-reveal="i * 60"
          class="border-b border-sand-200 py-9 first:pt-0 last:border-0"
        >
          <h2 class="text-xl text-graphite-900">{{ s.tytul }}</h2>
          <div class="mt-4 space-y-3.5">
            <p
              v-for="(p, j) in s.tresc"
              :key="j"
              class="leading-relaxed text-graphite-600"
            >
              {{ p }}
            </p>
          </div>
        </div>

        <p v-reveal class="mt-10 text-sm text-graphite-500">
          W razie pytań dotyczących tej polityki zadzwoń pod
          <a
            :href="`tel:${firma.telefonRaw}`"
            class="font-medium text-graphite-900 underline underline-offset-4 hover:text-amp-600"
          >{{ firma.telefon }}</a>
          lub napisz na
          <a
            :href="`mailto:${firma.email}`"
            class="font-medium text-graphite-900 underline underline-offset-4 hover:text-amp-600"
          >{{ firma.email }}</a>.
        </p>
      </div>
    </section>
  </article>
</template>
