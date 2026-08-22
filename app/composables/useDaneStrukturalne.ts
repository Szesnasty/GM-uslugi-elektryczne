import { firma, obszar, uslugi, faq } from '~/data/firma'

/**
 * Dane strukturalne schema.org (JSON-LD).
 *
 * Dla firmy lokalnej to najważniejszy element SEO po samej treści: pozwala
 * Google powiązać stronę z wizytówką w Mapach, pokazać godziny otwarcia,
 * telefon i obszar działania bezpośrednio w wynikach wyszukiwania.
 */
export function useDaneStrukturalne() {
  const dni = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

  const firmaLd = {
    '@context': 'https://schema.org',
    '@type': 'Electrician',
    '@id': `${firma.url}/#firma`,
    name: firma.nazwaPelna,
    alternateName: firma.nazwa,
    description:
      'Instalacje elektryczne, modernizacje, pomiary z protokołem, instalacje odgromowe i usuwanie awarii. Białystok i powiat białostocki.',
    url: firma.url,
    telephone: firma.telefonRaw,
    email: firma.email,
    image: `${firma.url}/og.jpg`,
    priceRange: '$$',
    founder: { '@type': 'Person', name: firma.wlasciciel },
    address: {
      '@type': 'PostalAddress',
      streetAddress: firma.adres.ulica,
      postalCode: firma.adres.kod,
      addressLocality: firma.adres.miejscowosc,
      addressRegion: firma.adres.region,
      addressCountry: firma.adres.kraj,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: firma.geo.lat,
      longitude: firma.geo.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: dni,
        opens: firma.godziny[0]?.od,
        closes: firma.godziny[0]?.do,
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: firma.godziny[1]?.od,
        closes: firma.godziny[1]?.do,
      },
    ],
    areaServed: obszar.map((m) => ({ '@type': 'City', name: m })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Usługi elektryczne',
      itemListElement: uslugi.map((u) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: u.tytul,
          description: u.krotki,
          url: `${firma.url}/uslugi/${u.slug}`,
        },
      })),
    },
  }

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.pytanie,
      acceptedAnswer: { '@type': 'Answer', text: f.odpowiedz },
    })),
  }

  return { firmaLd, faqLd }
}

/** Skrót do wpięcia dowolnego obiektu JSON-LD w <head>. */
export function useJsonLd(...bloki: Record<string, unknown>[]) {
  useHead({
    script: bloki.map((b) => ({
      type: 'application/ld+json',
      innerHTML: JSON.stringify(b),
    })),
  })
}
