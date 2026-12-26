/**
 * The people in the pictures. A figure stands in a box about 104 wide with its feet at y = 206. It is a list of parts,
 * and every part overlaps the next one: hat on head, head on neck, neck in collar.
 */
import { h } from 'vue'

const HAT = ['M35 27C35 12 39 3 47 2C51 1 53 4 57 3C65 2 69 13 70 27V31H35Z', 'M20 29C29 24 38 23 52 23C67 23 76 24 86 30C77 36 65 35 52 35C39 35 29 35 20 29Z']
const HEAD = ['M39 27H66L67 38L70.500 44L66.500 46L66 51C65 56 61 58 57 58V72H42V56C38 48 37 38 39 27Z', 'M42 48H66V70H42Z']
const HAIR = ['M37 40C33 22 39 10 52 10C65 10 70 20 68 32L60 28L44 30L42 44Z']
const COLLAR = ['M32 74C33 62 36 54 41 48L54 64L63 54C68 57 72 63 73 74V92H32Z']
/** The long coat, hands in the pockets; the light shows between the elbow and the side. */
const COAT = ['M34 62C24 64 17 67 14 76C9 90 6 102 7 112C8 121 13 128 19 132L16 170H88L84 132C91 128 97 121 98 112C98 102 95 90 90 76C87 67 80 64 70 62ZM21 100L23 122C17 117 15 113 15 109ZM83 100L89 109C89 113 87 117 81 122Z']
/** The same coat with the right sleeve left off, for an arm that is doing something. */
const COAT_FREE = ['M34 62C24 64 17 67 14 76C9 90 6 102 7 112C8 121 13 128 19 132L16 170H88L82 124L90 92C93 80 88 66 70 62ZM21 100L23 122C17 117 15 113 15 109Z']
const LEGS = ['M27 160L31 198C25 199 20 202 19 206H50L53 164Z', 'M51 164L55 206H85C84 202 79 199 73 198L78 160Z']

/** Moves an absolute path down, so that heads and collars can be reused on people who sit. */
const lower = (dy) => (d) => d.replace(/([MLC])([^A-Z]+)/g, (_, c, xy) => c + xy.trim().split(/[\s,]+/).map((n, i) => (i % 2 ? +n + dy : n)).join(' '))
  .replace(/V([\d.]+)/g, (_, y) => `V${+y + dy}`)
const SEAT = 44
const LAP = ['M34 106C24 108 17 111 14 120C10 134 9 152 12 170H92C95 152 94 134 90 120C87 111 80 108 70 106Z', 'M14 156H90V178H14Z', 'M16 170H42L40 200H20Z', 'M62 170H88L84 200H64Z', 'M12 206C12 201 18 197 24 197H43V206Z', 'M61 206V197H80C86 197 92 201 92 206Z']

const PARTS = {
  man: [...HAT, ...HEAD, ...COLLAR, ...COAT, ...LEGS],
  /** For a man with one arm drawn by the picture itself. */
  reach: [...HAT, ...HEAD, ...COLLAR, ...COAT_FREE, ...LEGS],
  host: [...HAIR, ...HEAD, ...COLLAR, ...COAT_FREE, ...LEGS],
  /** Seated and facing us; the seat of the chair belongs at y = 176. */
  sitter: [...[...HAIR, ...HEAD, ...COLLAR].map(lower(SEAT)), ...LAP],
  woman: ['M50 0C63 0 70 9 69 21C69 31 65 37 58 39H42C35 37 31 31 31 21C30 9 37 0 50 0Z', 'M42 34H58V52H42Z',
    'M42 45C35 51 27 52 25 62L18 96L24 120L33 118L30 98L36 80L38 96C33 118 27 150 25 176H75C73 150 67 118 62 96L64 80L70 98L67 118L76 120L82 96L75 62C73 52 65 51 58 45Z',
    'M37 172L41 199L33 206H49V172Z', 'M51 172V206H67L59 199L63 172Z'],
  /** Box 50 wide, feet at y = 112. */
  child: ['M20 32H31V46H20Z', 'M20 43C12 46 8 50 7 58L2 82L9 84L12 72L8 98H43L39 70L42 84L48 82L44 58C43 50 39 46 31 43Z']
}

/** <PaperFigure who="man" fill="…" transform="…" /> */
export const PaperFigure = (props) => h('g', PARTS[props.who].map((d) => h('path', { d, 'fill-rule': 'evenodd' })))
PaperFigure.props = ['who']
