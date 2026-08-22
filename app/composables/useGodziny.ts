import { firma } from '~/data/firma'

/**
 * Status otwarcia liczony po stronie klienta.
 *
 * Świadomie NIE liczymy tego przy renderowaniu na serwerze — wynik zależy od
 * zegara i strefy czasowej odwiedzającego, więc SSR i hydracja rozjechałyby się
 * przy pierwszym renderze. Do czasu zamontowania komponentu `gotowe` jest
 * `false`, a interfejs pokazuje wtedy neutralne godziny otwarcia.
 */
export function useGodziny() {
  const gotowe = ref(false)
  const otwarte = ref(false)
  const dzisiaj = ref<(typeof firma.godziny)[number] | null>(null)

  // Poniedziałek = 0 … Niedziela = 6 (kolejność zgodna z tablicą `godziny`)
  const indeksDnia = (d: Date) => (d.getDay() + 6) % 7

  const przelicz = () => {
    const teraz = new Date()
    const i = indeksDnia(teraz)
    const wpis =
      i <= 4 ? firma.godziny[0] : i === 5 ? firma.godziny[1] : firma.godziny[2]

    dzisiaj.value = wpis ?? null

    if (!wpis?.od || !wpis?.do) {
      otwarte.value = false
      return
    }

    const minuty = teraz.getHours() * 60 + teraz.getMinutes()
    const naMinuty = (s: string) => {
      const [g = '0', m = '0'] = s.split(':')
      return Number(g) * 60 + Number(m)
    }
    otwarte.value = minuty >= naMinuty(wpis.od) && minuty < naMinuty(wpis.do)
  }

  onMounted(() => {
    przelicz()
    gotowe.value = true
    const t = setInterval(przelicz, 60_000)
    onBeforeUnmount(() => clearInterval(t))
  })

  return { gotowe, otwarte, dzisiaj }
}
