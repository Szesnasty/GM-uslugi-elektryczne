<script setup lang="ts">
/**
 * Uniwersalny przycisk / link akcji.
 * Sam dobiera znacznik: NuxtLink dla tras wewnętrznych, <a> dla tel:, mailto:
 * i adresów zewnętrznych, <button> gdy nie podano `to`.
 */
const props = withDefaults(
  defineProps<{
    to?: string
    variant?: 'primary' | 'secondary' | 'ghost' | 'light'
    size?: 'md' | 'lg'
    block?: boolean
  }>(),
  { variant: 'primary', size: 'md', block: false },
)

const isExternal = computed(
  () => !!props.to && /^(https?:|tel:|mailto:|#)/.test(props.to),
)

const component = computed(() => {
  if (!props.to) return 'button'
  return isExternal.value ? 'a' : resolveComponent('NuxtLink')
})

const attrs = computed(() => {
  if (!props.to) return { type: 'button' as const }
  if (!isExternal.value) return { to: props.to }
  const external = props.to.startsWith('http')
  return {
    href: props.to,
    ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
  }
})

const variants = {
  primary:
    'bg-amp-500 text-graphite-950 hover:bg-amp-400 shadow-[0_10px_30px_-10px_rgb(255_179_0/0.65)] hover:shadow-[0_14px_38px_-10px_rgb(255_179_0/0.8)]',
  secondary:
    'border border-white/20 bg-white/[0.06] text-white backdrop-blur-sm hover:border-amp-500/60 hover:bg-white/[0.1]',
  ghost:
    'border border-graphite-300 text-graphite-900 hover:border-graphite-900 hover:bg-graphite-900 hover:text-white',
  light:
    'bg-graphite-900 text-white hover:bg-graphite-800',
} as const

const sizes = {
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-4 text-base',
} as const
</script>

<template>
  <component
    :is="component"
    v-bind="attrs"
    :class="[
      'group inline-flex items-center justify-center gap-2.5 rounded-xl font-display font-semibold',
      'transition-all duration-200 active:scale-[0.98]',
      variants[props.variant],
      sizes[props.size],
      props.block ? 'w-full' : '',
    ]"
  >
    <slot />
  </component>
</template>
