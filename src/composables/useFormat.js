import { useI18n } from 'vue-i18n'

/** Clock and money the way each language writes them: 23:10 and 40 $, or 11:10 p.m. and $40. */
export function useFormat () {
  const { t, locale } = useI18n()
  const hour = (hhmm) => {
    if (locale.value !== 'en') return hhmm
    const [h, m] = hhmm.split(':').map(Number)
    return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'a.m.' : 'p.m.'}`
  }
  return {
    clock: ([day, hhmm]) => `${t(`day.${day}`)}, ${hour(hhmm)}`,
    money: (n) => (locale.value === 'en' ? `$${Math.abs(n)}` : `${Math.abs(n)} $`)
  }
}
