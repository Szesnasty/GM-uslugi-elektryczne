<script setup lang="ts">
import { Phone, MessageSquare } from '@lucide/vue'
import { firma } from '~/data/firma'

/**
 * Przyklejony pasek z telefonem — tylko na wąskich ekranach.
 * Pojawia się dopiero po minięciu hero, gdzie numer i tak jest widoczny,
 * żeby nie zasłaniać pierwszego ekranu.
 */
const widoczny = ref(false)

const onScroll = () => { widoczny.value = window.scrollY > 620 }

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="translate-y-full opacity-0"
    leave-active-class="transition duration-200 ease-in"
    leave-to-class="translate-y-full opacity-0"
  >
    <div
      v-if="widoczny"
      class="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-graphite-950/95 px-4 py-3 backdrop-blur-lg md:hidden"
      style="padding-bottom: max(0.75rem, env(safe-area-inset-bottom))"
    >
      <div class="flex gap-3">
        <a
          :href="`tel:${firma.telefonRaw}`"
          class="flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-amp-500 px-4 py-3.5 font-display font-bold text-graphite-950 active:scale-[0.98]"
        >
          <Phone class="h-4 w-4" :stroke-width="2.4" />
          Zadzwoń
        </a>

        <a
          href="#kontakt"
          class="flex items-center justify-center gap-2.5 rounded-xl border border-white/15 px-5 py-3.5 font-display font-semibold text-white active:scale-[0.98]"
        >
          <MessageSquare class="h-4 w-4" :stroke-width="2.2" />
          Napisz
        </a>
      </div>
    </div>
  </Transition>
</template>
