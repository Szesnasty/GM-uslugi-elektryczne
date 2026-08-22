/**
 * Dyrektywa `v-reveal` — delikatne pojawianie się sekcji przy przewijaniu.
 *
 * Użycie:
 *   <div v-reveal>…</div>
 *   <div v-reveal="120">…</div>   ← opóźnienie w ms (kaskada w siatkach)
 *
 * Plugin jest uniwersalny (nie `.client`), bo Vue musi znać dyrektywę również
 * podczas renderowania na serwerze — inaczej SSR przerywa się błędem
 * „Failed to resolve directive". Na serwerze `getSSRProps` nie dokłada nic do
 * znacznika, a cała logika żyje w `mounted`, które i tak działa tylko w
 * przeglądarce.
 */
export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | null = null

  const getObserver = () => {
    if (observer) return observer
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer?.unobserve(entry.target)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    return observer
  }

  nuxtApp.vueApp.directive('reveal', {
    getSSRProps: () => ({}),

    mounted(el: HTMLElement, binding) {
      el.classList.add('reveal')

      const delay = Number(binding.value)
      if (Number.isFinite(delay) && delay > 0) {
        el.style.setProperty('--reveal-delay', `${delay}ms`)
      }

      if (typeof IntersectionObserver === 'undefined') {
        el.classList.add('is-visible')
        return
      }

      getObserver().observe(el)
    },

    unmounted(el: HTMLElement) {
      observer?.unobserve(el)
    },
  })
})
