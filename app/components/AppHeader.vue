<script setup lang="ts">
import { Menu, X, Phone } from '@lucide/vue'
import { firma } from '~/data/firma'

const nav = [
  { label: 'Usługi', to: '/#uslugi' },
  { label: 'O mnie', to: '/#o-mnie' },
  { label: 'Realizacje', to: '/#realizacje' },
  { label: 'Obszar', to: '/#obszar' },
  { label: 'Pytania', to: '/#faq' },
  { label: 'Kontakt', to: '/#kontakt' },
]

const scrolled = ref(false)
const open = ref(false)
const route = useRoute()

const onScroll = () => { scrolled.value = window.scrollY > 24 }

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

// Menu mobilne: zamykamy przy zmianie trasy i blokujemy przewijanie tła
watch(() => route.fullPath, () => { open.value = false })
watch(open, (v) => {
  if (import.meta.client) document.body.style.overflow = v ? 'hidden' : ''
})
onBeforeUnmount(() => {
  if (import.meta.client) document.body.style.overflow = ''
})

const onKeydown = (e: KeyboardEvent) => { if (e.key === 'Escape') open.value = false }
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-300"
    :class="scrolled || open
      ? 'border-b border-white/10 bg-graphite-950/90 backdrop-blur-lg'
      : 'border-b border-transparent bg-transparent'"
    @keydown="onKeydown"
  >
    <div class="container-x flex h-20 items-center justify-between gap-6">
      <NuxtLink to="/" class="shrink-0" aria-label="Strona główna">
        <AppLogo />
      </NuxtLink>

      <!-- Nawigacja — desktop -->
      <nav class="hidden items-center gap-1 lg:flex" aria-label="Nawigacja główna">
        <NuxtLink
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          class="rounded-lg px-3.5 py-2 text-base font-medium text-graphite-300 transition-colors hover:bg-white/5 hover:text-white"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-3">
        <!-- Telefon: najważniejsze CTA na całej stronie -->
        <a
          :href="`tel:${firma.telefonRaw}`"
          class="hidden items-center gap-2.5 rounded-xl bg-amp-500 px-5 py-3 font-display text-sm font-bold text-graphite-950 transition-all hover:bg-amp-400 active:scale-[0.98] sm:inline-flex"
        >
          <Phone class="h-4 w-4" :stroke-width="2.4" />
          {{ firma.telefon }}
        </a>

        <button
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
          :aria-expanded="open"
          aria-controls="menu-mobilne"
          :aria-label="open ? 'Zamknij menu' : 'Otwórz menu'"
          @click="open = !open"
        >
          <X v-if="open" class="h-5 w-5" />
          <Menu v-else class="h-5 w-5" />
        </button>
      </div>
    </div>

    <!-- Nawigacja — mobile -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-3 opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="-translate-y-3 opacity-0"
    >
      <nav
        v-if="open"
        id="menu-mobilne"
        class="border-t border-white/10 bg-graphite-950/97 backdrop-blur-lg lg:hidden"
        aria-label="Nawigacja mobilna"
      >
        <div class="container-x flex flex-col gap-1 py-5">
          <NuxtLink
            v-for="item in nav"
            :key="item.to"
            :to="item.to"
            class="rounded-lg px-4 py-3.5 font-display text-base font-medium text-graphite-200 transition-colors hover:bg-white/5 hover:text-white"
          >
            {{ item.label }}
          </NuxtLink>

          <BaseButton :to="`tel:${firma.telefonRaw}`" size="lg" class="mt-3">
            <Phone class="h-[1.05rem] w-[1.05rem]" :stroke-width="2.4" />
            Zadzwoń: {{ firma.telefon }}
          </BaseButton>
        </div>
      </nav>
    </Transition>
  </header>
</template>
