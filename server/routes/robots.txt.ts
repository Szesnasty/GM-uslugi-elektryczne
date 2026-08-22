import { firma, indeksowanie } from '~/data/firma'

/**
 * robots.txt generowany z przełącznika `indeksowanie` (app/data/firma.ts).
 * Dopóki jest wyłączony, blokujemy całą witrynę i nie ogłaszamy mapy strony.
 */
export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')

  if (!indeksowanie) {
    return [
      '# Strona w przygotowaniu — indeksowanie wyłączone.',
      '# Włącz je, ustawiając `indeksowanie = true` w app/data/firma.ts',
      'User-agent: *',
      'Disallow: /',
      '',
    ].join('\n')
  }

  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${firma.url.replace(/\/$/, '')}/sitemap.xml`,
    '',
  ].join('\n')
})
