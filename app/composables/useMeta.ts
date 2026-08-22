import { firma } from '~/data/firma'

/** Spójne meta tagi (tytuł, opis, Open Graph, canonical) dla każdej podstrony. */
export function useMeta(opcje: {
  tytul: string
  opis: string
  sciezka: string
  obraz?: string
}) {
  const pelnyTytul = `${opcje.tytul} | ${firma.nazwa}`
  const url = `${firma.url}${opcje.sciezka}`
  const obraz = `${firma.url}${opcje.obraz ?? '/og.jpg'}`

  useHead({
    title: pelnyTytul,
    link: [{ rel: 'canonical', href: url }],
    meta: [
      { name: 'description', content: opcje.opis },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: firma.nazwaPelna },
      { property: 'og:locale', content: 'pl_PL' },
      { property: 'og:title', content: pelnyTytul },
      { property: 'og:description', content: opcje.opis },
      { property: 'og:url', content: url },
      { property: 'og:image', content: obraz },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: pelnyTytul },
      { name: 'twitter:description', content: opcje.opis },
      { name: 'twitter:image', content: obraz },
    ],
  })
}
