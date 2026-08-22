/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  GM USŁUGI ELEKTRYCZNE — CENTRALNY PLIK KONFIGURACYJNY
 * ─────────────────────────────────────────────────────────────────────────────
 *  To jedyne miejsce, w którym zmieniasz dane firmy. Cała strona (nagłówek,
 *  stopka, kontakt, dane strukturalne dla Google) czyta stąd.
 *
 *  ⚠️  PRZED PUBLIKACJĄ UZUPEŁNIJ WSZYSTKIE POLA OZNACZONE "DO UZUPEŁNIENIA".
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const firma = {
  nazwa: 'GM Usługi Elektryczne',
  nazwaPelna: 'GM Usługi Elektryczne Grzegorz Markiewicz',
  wlasciciel: 'Grzegorz Markiewicz',
  tagline: 'Instalacje elektryczne — Białystok i okolice',

  // Potwierdzone z wizytówki Google.
  telefon: '604 502 298',
  telefonRaw: '+48604502298',

  // ⚠️ DO UZUPEŁNIENIA — jeśli firma nie ma e-maila, usuń sekcję e-mail z kontaktu.
  email: 'kontakt@gm-elektryczne.pl',

  adres: {
    ulica: 'Niewodnica Nargilewska-Kolonia 26',
    kod: '16-061',
    miejscowosc: 'Niewodnica Nargilewska',
    region: 'podlaskie',
    kraj: 'PL',
  },

  // Współrzędne siedziby (Niewodnica Nargilewska-Kolonia).
  // ⚠️ DO WERYFIKACJI — dokładna lokalizacja posesji.
  geo: { lat: 53.0731, lng: 23.1361 },

  // Dni robocze wg wizytówki Google (zamknięcie 17:00).
  // ⚠️ Sobota DO POTWIERDZENIA — wizytówka pokazywała tylko dzień bieżący.
  godziny: [
    { dni: 'Poniedziałek – Piątek', od: '07:00', do: '17:00' },
    { dni: 'Sobota', od: '08:00', do: '14:00' },
    { dni: 'Niedziela', od: null, do: null }, // zamknięte
  ],

  // ⚠️ `google` prowadzi przez wyszukiwarkę Map — działa, ale lepiej podmienić
  // na bezpośredni link do wizytówki (w Mapach: Udostępnij → Kopiuj link).
  // Puste ('') = przycisk się nie pokazuje.
  social: {
    google: 'https://www.google.com/maps/search/?api=1&query=GM+US%C5%81UGI+ELEKTRYCZNE+Grzegorz+Markiewicz+Niewodnica+Nargilewska',
    facebook: '',
  },

  // Adres, pod którym strona faktycznie stoi — z niego budują się adresy
  // kanoniczne, sitemap i dane dla Google.
  // ⚠️ Po podpięciu własnej domeny zmień na np. 'https://gm-elektryczne.pl'
  //    i usuń NUXT_APP_BASE_URL z .github/workflows/deploy.yml.
  url: 'https://szesnasty.github.io/GM-uslugi-elektryczne',
} as const

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PRZEŁĄCZNIK INDEKSOWANIA
 * ─────────────────────────────────────────────────────────────────────────────
 *  `false` = strona jest niewidoczna dla Google i innych wyszukiwarek:
 *            wszystkie podstrony dostają <meta name="robots" content="noindex, nofollow">,
 *            a /robots.txt blokuje całą witrynę.
 *
 *  Ustaw `true` dopiero wtedy, gdy treści są zatwierdzone i strona stoi pod
 *  docelową domeną (patrz `firma.url`). To jedyne miejsce do zmiany —
 *  meta tagi i robots.txt czytają stąd.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const indeksowanie = false

/**
 * Atuty pokazywane w pasku zaufania pod hero.
 * ⚠️ DO WERYFIKACJI z właścicielem — to deklaracje handlowe, nie dane z rejestrów.
 */
export const atuty = [
  { tytul: 'Wieloletnie doświadczenie', opis: 'Setki instalacji w domach i mieszkaniach na Podlasiu.' },
  { tytul: 'Bezpłatna wycena', opis: 'Dojazd na oględziny i kosztorys bez opłat.' },
  { tytul: 'Protokoły z pomiarów', opis: 'Dokumentacja do odbioru i do ubezpieczyciela.' },
  { tytul: 'Faktura VAT', opis: 'Pełna dokumentacja dla firm i osób prywatnych.' },
] as const

export type Usluga = {
  slug: string
  ikona: string
  tytul: string
  krotki: string
  intro: string
  zakres: string[]
  dlaczego: string
}

/** Zakres usług — na podstawie profilu firmy w katalogach branżowych. */
export const uslugi: Usluga[] = [
  {
    slug: 'instalacje-elektryczne',
    ikona: 'dom',
    tytul: 'Instalacje elektryczne w domach',
    krotki: 'Kompletna instalacja w domu jednorodzinnym — od rozplanowania punktów po pierwsze włączenie światła.',
    intro:
      'Wykonuję instalacje elektryczne w domach jednorodzinnych i mieszkaniach — od stanu surowego aż po odbiór. Zaczynamy od spokojnej rozmowy na budowie: gdzie realnie staną meble, gdzie będzie biurko, telewizor, ekspres. Dopiero z tego wynika rozmieszczenie gniazd i łączników, a nie odwrotnie.',
    zakres: [
      'Trasowanie i bruzdowanie pod przewody',
      'Układanie przewodów, puszki, rozgałęzienia',
      'Montaż osprzętu: gniazda, łączniki, ramki',
      'Obwody dedykowane: kuchnia, pralnia, kotłownia, garaż',
      'Zasilanie pompy ciepła, rekuperacji, fotowoltaiki',
      'Instalacja teletechniczna: internet, TV, domofon',
    ],
    dlaczego:
      'Dobrze zaplanowana instalacja jest niewidoczna — po prostu wszystko działa tam, gdzie powinno. Źle zaplanowaną poznaje się po przedłużaczach ciągnących się przez pokój.',
  },
  {
    slug: 'modernizacja-instalacji',
    ikona: 'odswiez',
    tytul: 'Wymiana i modernizacja instalacji',
    krotki: 'Stare aluminium, brak uziemienia, korki zamiast bezpieczników — wymiana instalacji w starszym domu.',
    intro:
      'Instalacje z lat 70. i 80. projektowano pod żarówkę i radio, nie pod indukcję, pralkę i pompę ciepła. Wymieniam takie instalacje kompleksowo albo etapami — tak, żeby dało się normalnie mieszkać w trakcie prac.',
    zakres: [
      'Wymiana przewodów aluminiowych na miedziane',
      'Doprowadzenie uziemienia do wszystkich obwodów',
      'Wymiana rozdzielnicy i zabezpieczeń',
      'Rozdzielenie przeciążonych obwodów',
      'Modernizacja etapami — pokój po pokoju',
      'Naprawa po nas: gipsowanie bruzd, uzupełnienia',
    ],
    dlaczego:
      'Najczęstszy sygnał ostrzegawczy to wybijające korki przy włączeniu czajnika i pralki naraz. To nie kaprys instalacji — to informacja, że jest przeciążona.',
  },
  {
    slug: 'rozdzielnice',
    ikona: 'rozdzielnica',
    tytul: 'Rozdzielnice i tablice rozdzielcze',
    krotki: 'Montaż, rozbudowa i uporządkowanie rozdzielnicy — z czytelnym opisem każdego obwodu.',
    intro:
      'Rozdzielnica to serce instalacji i jedyne miejsce, do którego zagląda się w kryzysie. Składam ją tak, żeby każdy domownik — nie tylko elektryk — wiedział, co wyłączyć.',
    zakres: [
      'Montaż nowych rozdzielnic natynkowych i podtynkowych',
      'Rozbudowa istniejącej tablicy o nowe obwody',
      'Wyłączniki różnicowoprądowe (RCD) i nadprądowe',
      'Ochrona przepięciowa dla elektroniki i fotowoltaiki',
      'Czytelne, trwałe opisy wszystkich obwodów',
      'Uporządkowanie okablowania i dokumentacja',
    ],
    dlaczego:
      'Opisana rozdzielnica to konkretna oszczędność czasu przy każdej awarii i każdym remoncie — również dla kolejnego fachowca po latach.',
  },
  {
    slug: 'pomiary-elektryczne',
    ikona: 'miernik',
    tytul: 'Pomiary elektryczne i protokoły',
    krotki: 'Pomiary odbiorcze i okresowe wraz z protokołem — do odbioru budynku i dla ubezpieczyciela.',
    intro:
      'Wykonuję pomiary odbiorcze nowych instalacji oraz okresowe kontrole istniejących. Każdy pomiar kończy się protokołem — dokumentem, który realnie przydaje się przy odbiorze domu, sprzedaży nieruchomości i likwidacji szkody.',
    zakres: [
      'Skuteczność ochrony przeciwporażeniowej',
      'Rezystancja izolacji przewodów',
      'Pomiar wyłączników różnicowoprądowych (RCD)',
      'Rezystancja uziemienia i instalacji odgromowej',
      'Ciągłość przewodów ochronnych',
      'Protokół pomiarowy z oceną i zaleceniami',
    ],
    dlaczego:
      'Bez protokołu z pomiarów ubezpieczyciel po pożarze instalacji ma wygodny argument, żeby obniżyć albo zakwestionować odszkodowanie.',
  },
  {
    slug: 'oswietlenie',
    ikona: 'zarowka',
    tytul: 'Oświetlenie wewnętrzne i zewnętrzne',
    krotki: 'Montaż oświetlenia LED, taśm, opraw sufitowych, podświetleń i lamp wokół domu.',
    intro:
      'Światło decyduje o tym, jak mieszka się w domu bardziej niż kolor ścian. Montuję oświetlenie zaplanowane warstwami — główne, punktowe i nastrojowe — żeby dało się je dopasować do pory dnia.',
    zakres: [
      'Oprawy sufitowe, halogeny, oczka podtynkowe',
      'Taśmy LED: podszafkowe, w suficie, w schodach',
      'Oświetlenie elewacji, tarasu i podjazdu',
      'Czujniki ruchu i zmierzchu',
      'Ściemniacze i sterowanie strefowe',
      'Wymiana starych opraw na energooszczędne LED',
    ],
    dlaczego:
      'Jeden mocny punkt na środku sufitu to najtańsze i najgorsze rozwiązanie oświetleniowe. Kilka słabszych źródeł zawsze wygląda lepiej i mniej męczy oczy.',
  },
  {
    slug: 'instalacje-odgromowe',
    ikona: 'piorun',
    tytul: 'Instalacje odgromowe',
    krotki: 'Montaż i pomiary instalacji odgromowej — ochrona budynku i elektroniki przed wyładowaniami.',
    intro:
      'Podlasie ma sporo burz, a coraz więcej domów ma na dachu fotowoltaikę i pełno elektroniki w środku. Instalacja odgromowa razem z ochroną przepięciową to najtańsze ubezpieczenie tego wszystkiego.',
    zakres: [
      'Montaż zwodów poziomych i pionowych',
      'Przewody odprowadzające i uziomy',
      'Ochrona przepięciowa w rozdzielnicy',
      'Zabezpieczenie instalacji fotowoltaicznej',
      'Pomiary rezystancji uziemienia',
      'Przeglądy i naprawy istniejących instalacji',
    ],
    dlaczego:
      'Piorun nie musi trafić w dom, żeby zniszczyć elektronikę. Wystarczy wyładowanie w pobliżu i przepięcie w sieci.',
  },
  {
    slug: 'alarmy-i-domofony',
    ikona: 'tarcza',
    tytul: 'Alarmy, monitoring i domofony',
    krotki: 'Systemy alarmowe, kamery i wideodomofony — montaż i podłączenie do instalacji domowej.',
    intro:
      'Montuję systemy alarmowe, monitoring i wideodomofony. Najlepszy moment na okablowanie to etap budowy — ale w gotowym domu też da się to zrobić porządnie, bez kucia połowy ścian.',
    zakres: [
      'Centrale alarmowe, czujki ruchu i otwarcia',
      'Kamery zewnętrzne i wewnętrzne, rejestratory',
      'Wideodomofony i domofony',
      'Elektrozaczepy i sterowanie bramą',
      'Okablowanie pod przyszły system na etapie budowy',
      'Konfiguracja podglądu na telefonie',
    ],
    dlaczego:
      'Przewód poprowadzony na etapie budowy kosztuje kilkadziesiąt złotych. Ten sam przewód w wykończonym domu to już kucie, gipsowanie i malowanie.',
  },
  {
    slug: 'podlaczenie-agd',
    ikona: 'agd',
    tytul: 'Podłączanie AGD i urządzeń',
    krotki: 'Płyty indukcyjne, piekarniki, pralki, pompy ciepła — podłączenie zgodne z instrukcją i przepisami.',
    intro:
      'Podłączam urządzenia wymagające osobnego obwodu i odpowiedniego przekroju przewodu. Płyta indukcyjna czy pompa ciepła podpięta „na gniazdko" to najprostsza droga do przepalonej instalacji i utraty gwarancji.',
    zakres: [
      'Płyty indukcyjne i ceramiczne',
      'Piekarniki, zmywarki, pralki, suszarki',
      'Pompy ciepła i klimatyzacja',
      'Podgrzewacze wody i ogrzewanie podłogowe',
      'Wykonanie dedykowanego obwodu zasilającego',
      'Ładowarki do samochodów elektrycznych',
    ],
    dlaczego:
      'Producenci sprzętu wymagają podłączenia przez osobę z uprawnieniami. Bez tego reklamacja bywa odrzucana już na pierwszym pytaniu serwisu.',
  },
  {
    slug: 'awarie-i-naprawy',
    ikona: 'klucz',
    tytul: 'Awarie i naprawy',
    krotki: 'Brak prądu, wybijający bezpiecznik, iskrzące gniazdko — lokalizacja usterki i naprawa.',
    intro:
      'Usuwam awarie w domach, mieszkaniach i lokalach usługowych. Najpierw znajduję przyczynę, a dopiero potem wymieniam elementy — wymiana bezpiecznika bez ustalenia, dlaczego wybijał, to tylko odroczenie problemu.',
    zakres: [
      'Lokalizacja zwarć i przerw w obwodach',
      'Wybijające bezpieczniki i wyłączniki RCD',
      'Iskrzące i przegrzewające się gniazda',
      'Wymiana uszkodzonego osprzętu',
      'Naprawa oświetlenia i włączników',
      'Awaryjne zabezpieczenie instalacji po zalaniu',
    ],
    dlaczego:
      'Gniazdko, które się grzeje albo przypaliło ramkę, to nie kwestia estetyki — to stan bezpośrednio poprzedzający pożar.',
  },
]

/** Jak wygląda współpraca — sekcja „Proces". */
export const proces = [
  {
    nr: '01',
    tytul: 'Telefon i rozmowa',
    opis: 'Dzwonisz i mówisz, co jest do zrobienia. Przy drobnych sprawach często od razu przez telefon powiem, ile to będzie kosztowało.',
  },
  {
    nr: '02',
    tytul: 'Oględziny i wycena',
    opis: 'Przyjeżdżam, oglądam instalację na miejscu i przygotowuję konkretną wycenę. Oględziny i kosztorys są bezpłatne.',
  },
  {
    nr: '03',
    tytul: 'Ustalony termin',
    opis: 'Umawiamy termin i trzymam się go. Jeśli coś się zmienia, dowiadujesz się o tym wcześniej, a nie w dniu prac.',
  },
  {
    nr: '04',
    tytul: 'Wykonanie i porządek',
    opis: 'Robota wykonana, gruz sprzątnięty, obwody opisane. Dostajesz protokół z pomiarów i fakturę.',
  },
]

/**
 * Opinie klientów — przepisane z wizytówki Google (wszystkie 5★).
 *
 * To prawdziwe wypowiedzi konkretnych osób, więc treści nie zmieniamy ani nie
 * skracamy. Przy dopisywaniu kolejnych zachowaj oryginalną pisownię —
 * „wygładzona" opinia od razu brzmi jak napisana przez firmę.
 *
 * Ustawienie `export const opinie = []` ukrywa całą sekcję.
 */
export const opinie = [
  {
    tresc:
      'Serdecznie polecam usługi Pana Grzegorza. Wykonał u nas instalację elektryczną na bardzo wysokim poziomie. '
      + 'Prace zostały zrealizowane niezwykle dokładnie i starannie z dbałością o każdy szczegół. '
      + 'Pan Grzegorz jest osobą punktualną, słowną i terminową – wszystkie ustalenia były dotrzymywane zgodnie z planem. '
      + 'Dodatkowo bardzo dobry kontakt i profesjonalne podejście sprawiły, że współpraca przebiegała bezproblemowo. '
      + 'Na uwagę zasługują również konkurencyjne ceny przy zachowaniu wysokiej jakości wykonania. '
      + 'Z pełnym przekonaniem polecam każdemu, kto szuka rzetelnego i fachowego elektryka.',
    autor: 'Kornelia K.',
    kiedy: '2 miesiące temu',
  },
  {
    tresc:
      'Polecam pana Grzegorza za jego zaangażowanie w wykonywaną pracę, profesjonalizm i uczciwość. '
      + 'Poprosiliśmy go o kompleksowe zajęcie się elektryką w naszym mieszkaniu, w tym o wymianę instalacji na nową, '
      + 'poprowadzenie przewodów pod sufit podwieszany oraz rozmieszczenie gniazdek internetowych w zaplanowanych przez nas miejscach. '
      + 'Wszystko zostało wykonane bez zarzutów, w 100% spełnia swoją rolę i wygląda estetycznie. '
      + 'Od początku służył radami oraz polecił nam sklepy, gdzie w rozsądnej cenie mogliśmy kupić osprzęt elektryczny. '
      + 'Duży plus za kulturę osobistą. Pan Grzegorz zdecydowanie zna się na kwestiach związanych z elektryką – warto skorzystać z jego usług.',
    autor: 'Ewa P.',
    kiedy: 'rok temu',
  },
  {
    tresc:
      'Serdecznie polecam! Pan Grzegorz nie dość, że świetnie zna się na swojej pracy i pomaga rozwiązywać wszystkie problemy, '
      + 'to jeszcze poprawia wszystkie niedokładności po poprzednich przeróbkach – przy dużej dawce humoru i ogromnym profesjonalizmie. '
      + 'Bardzo, bardzo polecam każdemu!',
    autor: 'Marta Milewska',
    kiedy: 'miesiąc temu',
  },
  {
    tresc:
      'Korzystam z usług elektrycznych od paru lat i współpraca układa się wzorowo. '
      + 'Wszystko robione na czas, zgodnie z normami i moimi oczekiwaniami. Obsługa profesjonalna. '
      + 'Szczerze polecam! Najlepszy elektryk w mieście.',
    autor: 'Expert Wykończenia',
    kiedy: '2 lata temu',
  },
]

/** Cechy, które Google wyliczyło z treści opinii — konkretniejsze niż same gwiazdki. */
export const cechyZOpinii = ['punktualność', 'rzetelność', 'kontakt z klientem']

/** Obszar działania — miejscowości wokół siedziby firmy. */
export const obszar = [
  'Białystok',
  'Juchnowiec Kościelny',
  'Niewodnica Nargilewska',
  'Kleosin',
  'Księżyno',
  'Ignatki',
  'Olmonty',
  'Grabówka',
  'Zaścianki',
  'Sobolewo',
  'Turośń Kościelna',
  'Zabłudów',
  'Choroszcz',
  'Wasilków',
  'Supraśl',
  'Łapy',
  'Dobrzyniewo Duże',
  'Horodniany',
]

/** Najczęstsze pytania — treść pod wyszukiwarkę i pod realne wątpliwości klientów. */
export const faq = [
  {
    pytanie: 'Ile kosztuje wykonanie instalacji elektrycznej w domu?',
    odpowiedz:
      'Cena zależy przede wszystkim od metrażu i liczby punktów elektrycznych, a nie od samej powierzchni domu. Dwa domy po 140 m² mogą różnić się kosztem instalacji nawet dwukrotnie, jeśli w jednym jest 90 punktów, a w drugim 160. Dlatego wyceniam po oględzinach na miejscu — oględziny i kosztorys są bezpłatne.',
  },
  {
    pytanie: 'Czy dojeżdżacie poza Białystok?',
    odpowiedz:
      'Tak. Działam w Białymstoku i całej gminie Juchnowiec Kościelny, a także w okolicznych miejscowościach powiatu białostockiego — m.in. Kleosin, Księżyno, Ignatki, Turośń Kościelna, Zabłudów, Choroszcz, Wasilków i Łapy. Przy dalszych lokalizacjach wystarczy zadzwonić i ustalimy, czy dam radę dojechać.',
  },
  {
    pytanie: 'Czy wystawiacie fakturę VAT?',
    odpowiedz:
      'Tak, wystawiam faktury VAT — zarówno dla firm, jak i dla osób prywatnych. Przy instalacjach w budynkach mieszkalnych obowiązuje stawka VAT 8%.',
  },
  {
    pytanie: 'Po czym poznać, że instalacja nadaje się do wymiany?',
    odpowiedz:
      'Najczęstsze sygnały to: wybijające bezpieczniki przy włączeniu kilku urządzeń naraz, gniazda bez bolca uziemiającego, przewody aluminiowe zamiast miedzianych, korki topikowe zamiast wyłączników nadprądowych oraz gniazda, które się nagrzewają lub przypalają. Jeśli rozpoznajesz choć dwa z tych punktów, warto zrobić pomiary.',
  },
  {
    pytanie: 'Jak szybko można umówić termin?',
    odpowiedz:
      'Awarie staram się obsługiwać najszybciej jak się da — zwykle w ciągu jednego, dwóch dni. Większe prace, jak instalacja w całym domu, planujemy z wyprzedzeniem i dopasowujemy do harmonogramu budowy.',
  },
  {
    pytanie: 'Czy po pracach zostaje bałagan?',
    odpowiedz:
      'Nie. Po zakończeniu prac sprzątam po sobie, a bruzdy po przewodach są zagipsowane. Obwody w rozdzielnicy zostają opisane, więc wiadomo, co za co odpowiada.',
  },
]

/**
 * Galeria realizacji.
 * ⚠️ PODMIEŃ NA PRAWDZIWE ZDJĘCIA: wrzuć plik do `public/img/realizacje/`
 * pod tą samą nazwą — reszta zadziała sama. Zdjęcia własnych prac budują
 * zaufanie nieporównywalnie lepiej niż zdjęcia stockowe.
 */
export const realizacje = [
  { plik: 'realizacja-1.jpg', alt: 'Rozdzielnica elektryczna z opisanymi obwodami', podpis: 'Rozdzielnica domowa', opis: 'Dom jednorodzinny, Kleosin' },
  { plik: 'realizacja-2.jpg', alt: 'Instalacja elektryczna w budynku w stanie surowym', podpis: 'Instalacja od podstaw', opis: 'Stan surowy, Księżyno' },
  { plik: 'realizacja-3.jpg', alt: 'Pomiary elektryczne miernikiem instalacyjnym', podpis: 'Pomiary odbiorcze', opis: 'Protokół do odbioru' },
  { plik: 'realizacja-4.jpg', alt: 'Oświetlenie LED w suficie podwieszanym', podpis: 'Oświetlenie LED', opis: 'Salon, Białystok' },
  { plik: 'realizacja-5.jpg', alt: 'Montaż gniazd elektrycznych w ścianie', podpis: 'Montaż osprzętu', opis: 'Mieszkanie, Białystok' },
  { plik: 'realizacja-6.jpg', alt: 'Instalacja odgromowa na dachu budynku', podpis: 'Instalacja odgromowa', opis: 'Dom z fotowoltaiką' },
]

/**
 * Sekcja „O mnie".
 * ⚠️ DO PERSONALIZACJI — to szkic napisany na podstawie ogólnodostępnego opisu
 * firmy. Grzegorz powinien przeczytać ten tekst i poprawić go pod siebie:
 * dopisać konkretny staż, uprawnienia (np. SEP E/D), typy realizacji.
 * Tekst pisany w pierwszej osobie — tak brzmi wiarygodniej niż „firma oferuje".
 */
export const oMnie = {
  naglowek: 'Elektryk stąd, nie z ogłoszenia na drugim końcu Polski',
  akapity: [
    'Nazywam się Grzegorz Markiewicz i prowadzę GM Usługi Elektryczne. Mieszkam i pracuję w Niewodnicy Nargilewskiej, kilkanaście minut od Białegostoku — więc kiedy mówię, że przyjadę po południu, to nie jest to obietnica składana z dwustu kilometrów.',
    'Zajmuję się elektryką od lat: nowymi instalacjami w domach jednorodzinnych, wymianą starych instalacji w budynkach z poprzedniej epoki, pomiarami i awariami. Pracuję sam albo w małym zespole, więc na budowie masz kontakt z osobą, która faktycznie trzyma w ręce przewód, a nie z konsultantem z biura.',
    'Nie sprzedaję rozwiązań, których nie potrzebujesz. Jeśli wystarczy wymienić jeden wyłącznik zamiast całej rozdzielnicy — powiem to wprost. Klienci wracają do mnie po latach przy kolejnym remoncie i to jest najuczciwsza recenzja tej roboty, jaką znam.',
  ],
  liczby: [
    { wartosc: 'Podlasie', etykieta: 'Obszar działania' },
    { wartosc: '1 dzień', etykieta: 'Typowy czas reakcji na awarię' },
    { wartosc: '100%', etykieta: 'Robót z protokołem pomiarów' },
  ],
  podpis: 'Grzegorz Markiewicz',
  podpisRola: 'właściciel, GM Usługi Elektryczne',
}
