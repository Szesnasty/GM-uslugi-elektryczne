import { firma, uslugi } from '~/data/firma'

/**
 * Mapa strony generowana z listy usług — po dodaniu usługi w `firma.ts`
 * jej podstrona pojawia się tutaj automatycznie.
 */
export default defineEventHandler((event) => {
  const baza = firma.url.replace(/\/$/, '')

  const strony = [
    { loc: '/', priority: '1.0', changefreq: 'monthly' },
    ...uslugi.map((u) => ({
      loc: `/uslugi/${u.slug}`,
      priority: '0.8',
      changefreq: 'yearly',
    })),
    { loc: '/polityka-prywatnosci', priority: '0.2', changefreq: 'yearly' },
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${strony
  .map(
    (s) => `  <url>
    <loc>${baza}${s.loc}</loc>
    <changefreq>${s.changefreq}</changefreq>
    <priority>${s.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return xml
})
