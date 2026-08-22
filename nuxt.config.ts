import tailwindcss from '@tailwindcss/vite'

/**
 * Prefiks adresów.
 *
 * GitHub Pages serwuje projekt w podkatalogu `/GM-uslugi-elektryczne/`,
 * dlatego build w GitHub Actions ustawia NUXT_APP_BASE_URL. Lokalnie
 * (`npm run dev`) zmiennej nie ma i strona działa w korzeniu — tak samo
 * będzie po przeniesieniu na własną domenę.
 */
const bazowyUrl = process.env.NUXT_APP_BASE_URL || '/'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxt/fonts'],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  fonts: {
    families: [
      { name: 'Space Grotesk', provider: 'google', weights: [500, 600, 700], subsets: ['latin', 'latin-ext'] },
      { name: 'Inter', provider: 'google', weights: [400, 500, 600, 700], subsets: ['latin', 'latin-ext'] },
    ],
  },

  app: {
    baseURL: bazowyUrl,

    head: {
      htmlAttrs: { lang: 'pl' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0B1017' },
        { name: 'format-detection', content: 'telephone=yes' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: `${bazowyUrl}favicon.svg` },
        { rel: 'apple-touch-icon', href: `${bazowyUrl}apple-touch-icon.png` },
      ],
      script: [
        {
          // Oznacza dokument jako „JS działa". Animacje wejścia ukrywają
          // elementy wyłącznie pod tą klasą, więc bez JavaScriptu strona
          // pozostaje w pełni czytelna.
          innerHTML: 'document.documentElement.classList.add("js")',
          tagPosition: 'head',
        },
      ],
    },

    pageTransition: { name: 'page', mode: 'out-in' },
  },

  // Strona jest w pełni statyczna — `npm run generate` produkuje gotowy katalog
  // do wrzucenia na dowolny hosting (GitHub Pages, Netlify, Vercel, zwykły serwer WWW).
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sitemap.xml', '/robots.txt'],
    },
  },
})
