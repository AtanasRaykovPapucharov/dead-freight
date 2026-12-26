import { computed, onBeforeUnmount, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useSound } from './useSound'

const synth = typeof window === 'undefined' ? null : window.speechSynthesis
const voices = ref([])
const refresh = () => { voices.value = synth?.getVoices() || [] }
refresh()
synth?.addEventListener?.('voiceschanged', refresh)

/** [pitch, speed]. The device brings the voice, this gives it a character. */
const CAST = {
  me: [0.8, 0.98], partner: [0.96, 1.06], vivian: [1.15, 0.9], ruby: [1.05, 0.96], brannigan: [0.65, 0.92], lena: [1.1, 0.94], hattie: [0.95, 1.12], gus: [0.7, 0.86], dutch: [0.5, 0.92],
  thorne: [0.85, 0.82], crane: [1, 0.96], sandor: [0.9, 1.06], haldane: [0.75, 0.9], walt: [0.72, 0.95], ozzie: [0.8, 0.88], grey: [0.95, 0.9], abel: [1.2, 0.92],
  dot: [1.1, 1], mina: [1.7, 1.02], fein: [0.85, 0.8], hayes: [1.25, 0.86], judge: [0.95, 0.94], fitz: [0.9, 1], driver: [0.6, 0.95], note: [0.9, 0.86]
}

export function useVoice () {
  const { locale } = useI18n()
  const sound = useSound()
  const current = ref(null) // key of the block being read
  const reading = ref(false)
  let run = 0

  const voice = computed(() => {
    const mine = voices.value.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith(locale.value))
    return mine.find((v) => v.localService) || mine[0] || null
  })

  /** `list` is [{ key, who, text }]. Resolves when the scene is read to the end or stopped. */
  function read (list) {
    stop()
    const mine = ++run
    reading.value = true
    sound.duck(true)
    // Short pieces: some engines fall silent in the middle of a long paragraph.
    const parts = list.flatMap((b) => (b.text.match(/[^.!?…]+[.!?…]*[“”"»]*\s*/g) || [b.text]).map((text) => ({ ...b, text })))
    parts.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p.text.trim())
      u.voice = voice.value
      u.lang = voice.value.lang
      ;[u.pitch, u.rate] = CAST[p.who] || [0.9, 0.95]
      u.onstart = () => { if (mine === run) current.value = p.key }
      const last = i === parts.length - 1
      if (last) u.onend = () => { if (mine === run) finish() }
      u.onerror = (e) => { if (mine === run && !['interrupted', 'canceled'].includes(e.error)) finish() }
      synth.speak(u)
    })
  }
  function finish () {
    reading.value = false
    current.value = null
    sound.duck(false)
  }
  function stop () {
    run++
    synth?.cancel()
    if (reading.value) finish()
  }

  onBeforeUnmount(stop)
  return { supported: !!synth, voice, reading, current, read, stop }
}
