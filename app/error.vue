<script setup lang="ts">
import type { NuxtError } from '#app'
import { Phone, Home } from '@lucide/vue'
import { firma } from '~/data/firma'

const props = defineProps<{ error: NuxtError }>()

const czy404 = computed(() => props.error?.statusCode === 404)

useHead({
  title: czy404.value
    ? `Nie znaleziono strony | ${firma.nazwa}`
    : `Błąd | ${firma.nazwa}`,
  htmlAttrs: { lang: 'pl' },
})
</script>

<template>
  <div class="flex min-h-screen flex-col bg-graphite-950">
    <AppHeader />

    <main class="relative isolate flex flex-1 items-center overflow-hidden py-32">
      <div class="absolute inset-0 -z-10 grid-pattern opacity-50" />
      <div
        class="glow-breathe absolute left-1/2 top-1/3 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-amp-500/8 blur-[120px]"
      />

      <div class="container-x text-center">
        <p class="font-display text-7xl font-bold text-amp-500 sm:text-8xl">
          {{ error?.statusCode || 500 }}
        </p>

        <h1 class="mt-6 text-3xl text-white sm:text-4xl">
          {{ czy404 ? 'Tej strony tu nie ma' : 'Coś poszło nie tak' }}
        </h1>

        <p class="mx-auto mt-5 max-w-md leading-relaxed text-graphite-400">
          {{ czy404
            ? 'Adres jest nieaktualny albo zawiera literówkę. Wróć na stronę główną — albo po prostu zadzwoń, to szybsze.'
            : 'Strona chwilowo nie odpowiada. Spróbuj ponownie za moment lub zadzwoń bezpośrednio.' }}
        </p>

        <div class="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <BaseButton :to="`tel:${firma.telefonRaw}`" size="lg">
            <Phone class="h-[1.05rem] w-[1.05rem]" :stroke-width="2.4" />
            {{ firma.telefon }}
          </BaseButton>

          <BaseButton to="/" variant="secondary" size="lg" @click="clearError({ redirect: '/' })">
            <Home class="h-[1.05rem] w-[1.05rem]" :stroke-width="2.2" />
            Strona główna
          </BaseButton>
        </div>
      </div>
    </main>
  </div>
</template>
