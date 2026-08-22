/**
 * Buduje ścieżkę do pliku z katalogu `public/` z uwzględnieniem `app.baseURL`.
 *
 * Po co: GitHub Pages serwuje projekt w podkatalogu
 * (`/GM-uslugi-elektryczne/`), a nie w korzeniu domeny. Zapisany na sztywno
 * `src="/img/hero.jpg"` prowadziłby wtedy do korzenia `szesnasty.github.io`
 * i zwracał 404. Nuxt sam podmienia prefiks tylko w zasobach, które przetwarza
 * przez Vite — pliki z `public/` referowane w szablonach trzeba prefiksować
 * samodzielnie.
 *
 * Przy publikacji pod własną domeną (baseURL = "/") funkcja nie zmienia nic.
 */
export function zasob(sciezka: string): string {
  const baza = useRuntimeConfig().app.baseURL || '/'
  return `${baza.replace(/\/$/, '')}/${sciezka.replace(/^\//, '')}`
}
