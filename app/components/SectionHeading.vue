<script setup lang="ts">
/** Powtarzalny nagłówek sekcji: nadtytuł z „przewodem", tytuł i lead. */
withDefaults(
  defineProps<{
    eyebrow: string
    title: string
    lead?: string
    align?: 'left' | 'center'
    tone?: 'dark' | 'light'
    as?: string
  }>(),
  { align: 'left', tone: 'dark', as: 'h2' },
)
</script>

<template>
  <div
    v-reveal
    :class="[
      'max-w-3xl',
      align === 'center' ? 'mx-auto text-center' : '',
    ]"
  >
    <p class="eyebrow">
      <span
        class="current-line relative h-px w-8 overflow-hidden bg-amp-500/40"
        aria-hidden="true"
      />
      {{ eyebrow }}
    </p>

    <component
      :is="as"
      class="mt-4 text-3xl leading-[1.12] sm:text-4xl lg:text-[2.75rem]"
      :class="tone === 'dark' ? 'text-white' : 'text-graphite-900'"
    >
      {{ title }}
    </component>

    <p
      v-if="lead"
      class="mt-5 text-base leading-relaxed sm:text-lg"
      :class="tone === 'dark' ? 'text-graphite-300' : 'text-graphite-500'"
    >
      {{ lead }}
    </p>
  </div>
</template>
