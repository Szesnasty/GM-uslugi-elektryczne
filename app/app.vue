<script setup lang="ts">
import { indeksowanie } from '~/data/firma'

/**
 * Sterowanie widocznością w wyszukiwarkach — globalnie, dla każdej podstrony
 * (łącznie ze stroną błędu). Przełącznik siedzi w `app/data/firma.ts`.
 */
useHead({
  meta: indeksowanie
    ? []
    : [
        { name: 'robots', content: 'noindex, nofollow' },
        { name: 'googlebot', content: 'noindex, nofollow' },
      ],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
