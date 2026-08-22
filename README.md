# GM Usługi Elektryczne — strona wizytówka

Strona firmy **GM Usługi Elektryczne Grzegorz Markiewicz** (Niewodnica
Nargilewska-Kolonia, powiat białostocki). Nuxt 4 + Tailwind CSS 4, w całości
statyczna — po zbudowaniu to zwykłe pliki HTML, które działają na dowolnym
hostingu.

---

## 🔒 Strona jest ukryta przed Google

Indeksowanie jest **wyłączone**: każda podstrona ma
`<meta name="robots" content="noindex, nofollow">`, a `/robots.txt` blokuje
całą witrynę.

Przełącznik jest jeden — w [`app/data/firma.ts`](app/data/firma.ts):

```ts
export const indeksowanie = false   // ← zmień na true, gdy strona ma być widoczna
```

Po zmianie trzeba przebudować (`npm run generate`). Zanim to zrobisz, ustaw
docelową domenę w `firma.url` — z niej biorą się adresy kanoniczne, sitemap
i dane dla Google.

---

## ⚠️ Zanim strona pójdzie na produkcję

Treści i dane siedzą w jednym pliku:
**[`app/data/firma.ts`](app/data/firma.ts)** — nie trzeba szukać po komponentach.

### ✅ Potwierdzone

| Co | Wartość |
|---|---|
| Telefon | `604 502 298` (z wizytówki Google) |
| Adres | Niewodnica Nargilewska-Kolonia 26, 16-061 Niewodnica Nargilewska |
| Opinie | 4 prawdziwe opinie 5★ przepisane z wizytówki Google |
| Godziny (pn–pt) | 07:00–17:00 |

### ⚠️ Wciąż do uzupełnienia

| Co | Gdzie | Uwaga |
|---|---|---|
| **Adres e-mail** | `firma.email` | Placeholder `kontakt@gm-elektryczne.pl`. Jeśli firma nie ma e-maila — usuń kartę „E-mail" z `SectionKontakt.vue` i pole z hero. |
| **Godziny w sobotę** | `firma.godziny` | Wizytówka pokazywała tylko dzień bieżący. Przyjęte 8:00–14:00 — do potwierdzenia. |
| **Tekst „O mnie"** | `oMnie` | Szkic na podstawie ogólnodostępnego opisu firmy. Grzegorz powinien go przeczytać i poprawić pod siebie (staż, uprawnienia SEP, typy realizacji). |
| **Atuty i liczby** | `atuty`, `oMnie.liczby` | Deklaracje handlowe („bezpłatna wycena", „faktura VAT") — do potwierdzenia z właścicielem. |
| **Współrzędne** | `firma.geo` | Przybliżone dla miejscowości — warto wskazać dokładną posesję. |
| **Domena** | `firma.url` | Ustaw docelowy adres przed włączeniem indeksowania. |
| **Link do wizytówki Google** | `firma.social.google` | Działa przez wyszukiwarkę Map. Lepiej podmienić na bezpośredni link (w Mapach: *Udostępnij → Kopiuj link*). |
| **Facebook** | `firma.social.facebook` | Puste = przycisk się nie pokazuje. |

### O opiniach

Opinie w `firma.ts` to **prawdziwe wypowiedzi z wizytówki Google**, przepisane
bez zmian w treści. Przy dopisywaniu kolejnych zachowaj oryginalną pisownię —
„wygładzona" opinia od razu brzmi jak napisana przez firmę.

Świadomie **nie** dodałem do danych strukturalnych znacznika `aggregateRating`
(średnia ocen). Google nie akceptuje ocen przepisanych z cudzego serwisu jako
własnych danych o firmie — gwiazdki i tak pokazują się przy wizytówce w Mapach.

### Zdjęcia

Wszystkie grafiki to **markowe placeholdery** wygenerowane pod kolorystykę
strony — wyglądają celowo, a nie jak brakujący obrazek. Podmiana to wrzucenie
pliku o tej samej nazwie:

```
public/img/hero.jpg                  ← tło sekcji powitalnej (1200×1500)
public/img/grzegorz.jpg              ← portret do sekcji „O mnie" (1000×1250)
public/img/realizacje/realizacja-1…6.jpg  ← galeria (1200×900)
public/og.jpg                        ← podgląd przy udostępnianiu linku (1200×630)
```

Podpisy pod zdjęciami w galerii zmienia się w `realizacje` w `firma.ts`.

> **Warto wiedzieć:** dla firmy usługowej zdjęcia własnych realizacji budują
> zaufanie nieporównywalnie lepiej niż zdjęcia stockowe. Nawet telefonem —
> byle w dziennym świetle i ostro. Wystarczy 6 dobrych kadrów: rozdzielnica
> z opisanymi obwodami, instalacja w stanie surowym, miernik przy pomiarach,
> gotowe oświetlenie, montaż osprzętu, instalacja odgromowa.

---

## Uruchomienie

```bash
npm install      # instalacja zależności (raz)
npm run dev      # podgląd na http://localhost:3000
npm run generate # build statyczny → katalog .output/public
npm run preview  # podgląd zbudowanej wersji
```

### Publikacja — GitHub Pages (aktywna)

Strona publikuje się **automatycznie przy każdym pushu na `main`**.
Workflow: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

🔗 **https://szesnasty.github.io/GM-uslugi-elektryczne/**

Ręczne uruchomienie: zakładka *Actions* → *Build i publikacja na GitHub Pages*
→ *Run workflow*.

#### Dlaczego jest tam `NUXT_APP_BASE_URL`

GitHub Pages serwuje projekt w **podkatalogu** (`/GM-uslugi-elektryczne/`),
a nie w korzeniu domeny. Bez prefiksu wszystkie obrazy, style i skrypty
wskazywałyby na `szesnasty.github.io/img/…` i zwracałyby 404.

Obsługują to trzy rzeczy:
- `NUXT_APP_BASE_URL` w workflow → `app.baseURL` w `nuxt.config.ts`
- helper [`zasob()`](app/utils/zasob.ts) → ścieżki do plików z `public/`
  w szablonach (Nuxt sam ich nie prefiksuje)
- `public/.nojekyll` → bez tego GitHub pomija katalog `_nuxt`

#### Przejście na własną domenę

1. W `firma.ts` ustaw `url: 'https://twoja-domena.pl'`
2. W `deploy.yml` usuń sekcję `env:` z `NUXT_APP_BASE_URL`
3. Dodaj plik `public/CNAME` z samą nazwą domeny
4. W ustawieniach DNS wskaż domenę na GitHub Pages

`zasob()` przy `baseURL = "/"` nie zmienia ścieżek, więc nic więcej nie trzeba ruszać.

### Inne hostingi

`npm run generate` tworzy katalog **`.output/public`** z gotowymi plikami HTML —
działa na Netlify, Vercel, Cloudflare Pages albo zwykłym hostingu FTP.
Node.js po stronie serwera nie jest potrzebny.

## Struktura

```
app/
├─ data/firma.ts          ← WSZYSTKIE treści i dane firmy (jedyne miejsce do edycji)
├─ assets/css/main.css    ← system designu: kolory, typografia, animacje
├─ components/
│  ├─ AppHeader / AppFooter / AppLogo / CallBar
│  ├─ BaseButton / SectionHeading / IkonaUslugi
│  └─ Section*.vue        ← kolejne sekcje strony głównej
├─ composables/
│  ├─ useGodziny.ts       ← status „teraz odbieram" liczony po stronie klienta
│  ├─ useMeta.ts          ← tytuły, opisy, Open Graph
│  └─ useDaneStrukturalne.ts ← dane schema.org dla Google
├─ pages/
│  ├─ index.vue
│  ├─ uslugi/[slug].vue   ← podstrona generowana dla każdej usługi z firma.ts
│  └─ polityka-prywatnosci.vue
└─ plugins/reveal.ts      ← animacja pojawiania się sekcji

server/routes/sitemap.xml.ts ← mapa strony budowana z listy usług
```

**Dodanie nowej usługi** = dopisanie obiektu do tablicy `uslugi` w `firma.ts`.
Kafelek na stronie głównej, podstrona, wpis w stopce i pozycja w `sitemap.xml`
pojawią się same.

---

## Co strona już ma

**SEO / Google**
- Dane strukturalne `Electrician` (adres, telefon, godziny, obszar działania,
  katalog usług) — to one pozwalają Google powiązać stronę z wizytówką w Mapach.
- Dane `FAQPage` — pytania mogą pokazać się bezpośrednio w wynikach wyszukiwania.
- Osobna podstrona pod każdą usługę (9 podstron) z własnymi meta tagami —
  celuje w zapytania typu „pomiary elektryczne Białystok".
- `sitemap.xml`, `robots.txt`, adresy kanoniczne, Open Graph.
- Nazwy miejscowości z powiatu białostockiego w treści (`obszar`).

**Dostępność i wydajność**
- Strona działa bez JavaScriptu: treść jest w HTML-u, akordeon FAQ to natywny
  `<details>`, animacje wyłączają się same.
- Respektuje systemowe „ogranicz ruch" (`prefers-reduced-motion`).
- Widoczny focus klawiatury, link „Przejdź do treści", opisy ARIA.
- Fonty pobierane lokalnie przez `@nuxt/fonts` — bez zapytań do Google Fonts.
- Mapa Google ładuje się **dopiero po kliknięciu** — strona startuje szybciej
  i nie ustawia cookies bez zgody odwiedzającego.

**Pod telefon**
- Przyklejony pasek „Zadzwoń / Napisz" pojawiający się po minięciu hero.
- Numer telefonu klikalny wszędzie, dodatkowo SMS i kopiowanie numeru.

---

## Kontakt bez formularza

Sekcja kontaktu zawiera wyłącznie telefon i e-mail — świadomie, bez formularza.
Dzięki temu strona jest w 100% statyczna (brak backendu, brak przetwarzania
danych, prostsza polityka prywatności), a klient trafia od razu na numer,
który i tak jest najszybszą drogą kontaktu w tej branży.

Gdyby formularz kiedyś był potrzebny, najprościej podpiąć zewnętrzną usługę
(Formspree, Web3Forms) — wystarczy zwykły `<form action="…" method="POST">`,
bez zmian w architekturze projektu.

---

## Polityka prywatności

`app/pages/polityka-prywatnosci.vue` opisuje stan faktyczny: brak formularza,
brak analityki, brak własnych cookies, mapa Google ładowana na żądanie.
Dokument jest wzorcowy — przed publikacją warto dać go do sprawdzenia osobie
znającej RODO.
