<script setup lang="ts">
import MapToken from './MapToken.vue'
import { computed, ref, watch } from 'vue'
import { useArcadeRecord } from '../composables/useArcadeRecord'
import { useLocaleStore } from '../stores/locale'
const props = defineProps<{ id: string }>()
const locale = useLocaleStore()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
// Each floor plan is connected. Rotation and reflection preserve its routes.
const plans = [
  ['.......', '.##.#..', '....#..', '.#...#.', '...#...', '.##....', '.......'],
  ['.......', '..#.#..', '.#...#.', '...#...', '.##.##.', '.......', '..#.#..'],
  ['.......', '.#.#.#.', '.#.....', '...##..', '.#...#.', '..#.#..', '.......'],
]
type Setting = [
  number,
  number,
  string,
  string,
  'chase' | 'water' | 'sweep' | 'fuse',
]
const settings: Record<string, Setting> = {
  'haunted-house': [0, 2, 'Relíquias', 'Relics', 'chase'],
  'death-valley': [1, 1, 'Cantis', 'Canteens', 'water'],
  'space-mines': [2, 0, 'Minas', 'Mines', 'fuse'],
  'space-rescue': [1, 3, 'Astronautas', 'Astronauts', 'water'],
  'dungeon-of-doom': [0, 1, 'Runas', 'Runes', 'chase'],
  'battle-at-traitors-castle': [1, 2, 'Postos', 'Outposts', 'sweep'],
  escape: [2, 1, 'Chaves', 'Keys', 'sweep'],
  'tower-of-terror': [2, 2, 'Selos', 'Seals', 'fuse'],
  jaws: [0, 0, 'Presas', 'Prey', 'chase'],
  'flying-witches': [1, 0, 'Ingredientes', 'Ingredients', 'water'],
  cemiterio: [0, 3, 'Lanternas', 'Lanterns', 'chase'],
  'labirinto-assombrado': [2, 3, 'Cristais', 'Crystals', 'chase'],
  'marie-celeste': [0, 0, 'Sobreviventes', 'Survivors', 'water'],
  'labirinto-3d': [1, 1, 'Marcos', 'Markers', 'chase'],
  holofote: [2, 2, 'Documentos', 'Documents', 'sweep'],
  'encontro-marcado': [0, 1, 'Despachos', 'Dispatches', 'sweep'],
}
const [plan, rotation, pt, en, rule] = settings[props.id]
const districts = {
  night: {
    floor: '#1d3031',
    wall: '#41504a',
    line: '#a4b7a1',
  },
  coast: {
    floor: '#193c40',
    wall: '#365c59',
    line: '#a9d3c3',
  },
  field: {
    floor: '#313b2d',
    wall: '#4b5941',
    line: '#d7c69b',
  },
  rail: {
    floor: '#243532',
    wall: '#45554c',
    line: '#cfbea2',
  },
  orbit: {
    floor: '#20363c',
    wall: '#3b555c',
    line: '#a1bdc4',
  },
}
const theme = [
  'haunted-house',
  'dungeon-of-doom',
  'tower-of-terror',
  'cemiterio',
  'labirinto-assombrado',
].includes(props.id)
  ? districts.night
  : ['jaws', 'marie-celeste'].includes(props.id)
    ? districts.coast
    : ['space-mines', 'space-rescue'].includes(props.id)
      ? districts.orbit
      : ['death-valley', 'flying-witches', 'labirinto-3d'].includes(props.id)
        ? districts.field
        : districts.rail
const cartography: Record<string, [string, string]> = {
  'haunted-house': ['relic', 'scout'],
  'death-valley': ['canteen', 'explorer'],
  'space-mines': ['mine', 'rover'],
  'space-rescue': ['crew', 'rover'],
  'dungeon-of-doom': ['rune', 'scout'],
  'battle-at-traitors-castle': ['tower', 'scout'],
  escape: ['key', 'courier'],
  'tower-of-terror': ['seal', 'scout'],
  jaws: ['fish', 'shark'],
  'flying-witches': ['herb', 'witch'],
  cemiterio: ['lantern', 'scout'],
  'labirinto-assombrado': ['crystal', 'explorer'],
  'marie-celeste': ['survivor', 'boat'],
  'labirinto-3d': ['marker', 'explorer'],
  holofote: ['scroll', 'courier'],
  'encontro-marcado': ['letter', 'courier'],
}
const [objectiveToken, pawn] = cartography[props.id]
const wallVariants =
  theme === districts.night
    ? [
        'M-12 9h24M-8 8V-4q0-6 4-7 5 1 5 7V8M-6-3h4m-2-2v6M3 8V-2q3-5 6 0V8',
        'M-10 8V-2l4-5 4 5v10M0 8V-2l4-8 5 8v10M2 0h4m-4 3h4',
      ]
    : theme === districts.orbit
      ? [
          'm-11 2 5-9 7-1 8 5-1 8-7 4-8-3Z M-6-3l3 3 3-2m1 5 3-1 1-2',
          'M-9 6-6-5l7-4 9 6-2 8-9 4Z M-6 3l5-2 3 4m-1-9 4 2',
        ]
      : theme === districts.coast
        ? [
            'M-12 0q4-6 8 0t8 0 8 0M-9 6q3-4 6-1t7 0',
            'm-10 4 4-7 4 2 4-6 8 11M-12 7q5 2 10 0t11 0',
          ]
        : theme === districts.field
          ? [
              'm-12 8 7-12 5 6 4-12 8 18M1 1l3-4 2 4',
              'M-11 7h19M-5 6V-7m0 6-4-3v-3m4 4 4-2v-4m4 15V-1l2-3',
            ]
          : [
              'M-11 7h22M-8 7V-2l8-6 8 6v9M-3 7V0h6v7',
              'M-11 7h21M-8 7V-5h11v12m-8-9h2m-2 3h2m9 6v-9h4v9',
            ]
const layout = ref(0)
const { best, record } = useArcadeRecord(props.id)
const bonusCell = ref(-1),
  foundBonus = ref(false),
  chain = ref(0),
  comboPoints = ref(0)
let lastPickup = -50
const discovery = ref<{ turn: number; bonus: boolean; points: number }>()

const terrain = computed(() =>
  Array.from({ length: 49 }, (_, i) => {
    let x = i % 7,
      y = Math.floor(i / 7)
    if (layout.value & 1) x = 6 - x
    for (let k = 0; k < (rotation + (layout.value >> 1)) % 4; k++)
      [x, y] = [6 - y, x]
    return plans[plan][y][x]
  }),
)
const adjacent = (a: number, b: number) =>
  Math.abs((a % 7) - (b % 7)) +
    Math.abs(Math.floor(a / 7) - Math.floor(b / 7)) ===
  1
const neighbors = (p: number) =>
  [p - 7, p + 7, p - 1, p + 1].filter(
    (n) => n >= 0 && n < 49 && terrain.value[n] !== '#' && adjacent(n, p),
  )
const position = ref(0),
  collected = ref<number[]>([]),
  turn = ref(0),
  supply = ref(18),
  foe = ref(48)
const limit = props.id === 'tower-of-terror' ? 48 : rule === 'fuse' ? 32 : 60
const board = ref<HTMLElement>()
const bearings = ref(2),
  suggested = ref<number[]>([]),
  surveyTurns = ref(0)
const instructions = computed(() =>
  rule === 'chase'
    ? tr(
        'O perseguidor avança a cada três turnos.',
        'The pursuer moves every third turn.',
      )
    : rule === 'sweep'
      ? tr(
          'O sinal triangular indica a área da patrulha.',
          'A triangle marks the patrol area.',
        )
      : rule === 'water'
        ? tr(
            'Cada coleta reabastece a reserva.',
            'Each pickup refills your supply.',
          )
        : tr(
            'O relógio avança a cada ação.',
            'The clock advances with every action.',
          ),
)
const visited = ref<number[]>([0])
const fog = ['labirinto-assombrado', 'labirinto-3d'].includes(props.id)
const ordered = [
  'encontro-marcado',
  'battle-at-traitors-castle',
  'tower-of-terror',
].includes(props.id)
const isVisible = (cell: number) =>
  !fog ||
  (surveyTurns.value > 0 && suggested.value.includes(cell)) ||
  visited.value.includes(cell) ||
  adjacent(cell, position.value) ||
  cell === position.value
const phase = ref<'ready' | 'play' | 'won' | 'lost'>('ready')
const sites = computed(() =>
  (layout.value % 3 === 2 ? [42, 6, 24] : [6, 42, 24]).map((n) =>
    terrain.value[n] === '#' ? neighbors(n)[0] : n,
  ),
)
const remaining = computed(() =>
  sites.value.filter((n) => !collected.value.includes(n)),
)
const danger = computed(() =>
  rule === 'chase'
    ? [foe.value]
    : rule === 'sweep'
      ? [7 * (1 + (Math.floor(turn.value / 2) % 5)) + 3]
      : [],
)
function survey() {
  if (phase.value !== 'play' || !bearings.value || surveyTurns.value) return
  const targets = remaining.value.length
    ? ordered
      ? remaining.value.slice(0, 1)
      : remaining.value
    : [48]
  const parent = new Map<number, number>([[position.value, -1]])
  const queue = [position.value]
  for (const cell of queue) {
    if (targets.includes(cell)) {
      const path: number[] = []
      for (let at = cell; at !== position.value; at = parent.get(at)!)
        path.unshift(at)
      suggested.value = path.slice(0, 4)
      surveyTurns.value = 3
      bearings.value--
      return
    }
    for (const next of neighbors(cell))
      if (!parent.has(next)) {
        parent.set(next, cell)
        queue.push(next)
      }
  }
}
function start() {
  layout.value = Math.floor(Math.random() * 8)
  const possible = [4, 10, 16, 22, 28, 34, 38, 46].filter(
    (n) => terrain.value[n] !== '#' && !sites.value.includes(n),
  )
  bonusCell.value = possible[Math.floor(Math.random() * possible.length)] ?? -1
  foundBonus.value = false
  chain.value = 0
  comboPoints.value = 0
  lastPickup = -50
  discovery.value = undefined
  bearings.value = 2
  suggested.value = []
  surveyTurns.value = 0
  board.value?.focus()
  visited.value = [0]
  position.value = 0
  collected.value = []
  turn.value = 0
  supply.value = 18
  foe.value = 48
  phase.value = 'play'
}
function pursue() {
  const queue = [position.value],
    seen = new Set(queue)
  for (let i = 0; i < queue.length; i++) {
    const p = queue[i]
    if (adjacent(p, foe.value)) {
      foe.value = p
      return
    }
    for (const n of neighbors(p))
      if (!seen.has(n)) {
        seen.add(n)
        queue.push(n)
      }
  }
}
function move(n: number) {
  if (
    phase.value !== 'play' ||
    (position.value !== n && !neighbors(position.value).includes(n))
  )
    return
  position.value = n
  if (surveyTurns.value) surveyTurns.value--
  turn.value++
  if (!visited.value.includes(n)) visited.value.push(n)
  if (danger.value.includes(n)) {
    phase.value = 'lost'
    return
  }
  if (rule === 'water') supply.value--
  if (ordered ? remaining.value[0] === n : remaining.value.includes(n)) {
    chain.value = turn.value - lastPickup <= 9 ? chain.value + 1 : 1
    lastPickup = turn.value
    comboPoints.value += (chain.value - 1) * 60
    discovery.value = {
      turn: turn.value,
      bonus: false,
      points: 150 + (chain.value - 1) * 60,
    }
    collected.value.push(n)
    supply.value = 18
  }
  if (n === bonusCell.value && !foundBonus.value) {
    foundBonus.value = true
    discovery.value = { turn: turn.value, bonus: true, points: 220 }
  }
  if (!remaining.value.length && n === 48) {
    phase.value = 'won'
    return
  }
  if (rule === 'chase' && turn.value % 3 === 0) pursue()
  if (danger.value.includes(n) || supply.value === 0 || turn.value >= limit)
    phase.value = 'lost'
}
const points = computed(
  () =>
    collected.value.length * 150 +
    comboPoints.value +
    (foundBonus.value ? 220 : 0) +
    (phase.value === 'won'
      ? 300 + (limit - turn.value) * 5 + bearings.value * 35
      : 0),
)
watch(phase, (state) => {
  if (state === 'won' || state === 'lost') record(points.value)
})
const directions = [
  ['ArrowUp', '↑', -7],
  ['ArrowLeft', '←', -1],
  ['ArrowDown', '↓', 7],
  ['ArrowRight', '→', 1],
] as const
const spokenMap = computed(() => {
  if (phase.value !== 'play') return ''
  const labels = locale.isPt
    ? ['cima', 'esquerda', 'baixo', 'direita']
    : ['up', 'left', 'down', 'right']
  const open = neighbors(position.value)
  const clues = directions.flatMap(([, , delta], i) => {
    const cell = position.value + delta
    if (!open.includes(cell)) return []
    const tag = danger.value.includes(cell)
      ? tr('perigo', 'danger')
      : (ordered ? remaining.value[0] === cell : remaining.value.includes(cell))
        ? locale.isPt
          ? pt
          : en
        : cell === bonusCell.value && !foundBonus.value
          ? tr('estrela', 'star')
          : cell === 48
            ? tr('saída', 'exit')
            : ''
    return [labels[i] + (tag ? ' (' + tag + ')' : '')]
  })
  return (
    tr('Linha', 'Row') +
    ' ' +
    (Math.floor(position.value / 7) + 1) +
    ', ' +
    tr('coluna', 'column') +
    ' ' +
    ((position.value % 7) + 1) +
    '. ' +
    tr('Passagens', 'Open paths') +
    ' · ' +
    clues.join(', ') +
    '.'
  )
})
function key(e: KeyboardEvent) {
  if (e.altKey || e.metaKey || e.ctrlKey) return
  const d = directions.find(([key]) => key === e.key)
  if (d && phase.value === 'play') {
    e.preventDefault()
    move(position.value + d[2])
  }
}
</script>
<template>
  <div ref="board" class="instrument map-machine" tabindex="0" @keydown="key">
    <div class="meter">
      <span class="machine-score"
        >{{ tr('Pontos', 'Score') }}
        <strong :key="points">{{ points }}</strong><b v-if="chain > 1">
          ×{{ chain }}</b
        ></span
      >
      <span v-if="best">{{ tr('Recorde', 'Best') }} {{ best }}</span>
      <span>{{ locale.isPt ? pt : en }} · {{ collected.length }} / 3</span>
      <span>
        {{ rule === 'water' ? tr('Reserva', 'Supply') : tr('Turnos', 'Turns') }}
        · {{ rule === 'water' ? supply : limit - turn }}
      </span>
    </div>
    <span class="machine-reader" aria-live="polite" aria-atomic="true">{{
      spokenMap
    }}</span>
    <div class="map-table">
      <svg
        class="chart"
        viewBox="0 0 224 233"
        role="img"
        :aria-label="tr('Mapa da expedição', 'Expedition map')"
      >
        <g
          v-for="(cell, i) in terrain"
          :key="i"
          :data-tile="cell === '#' ? 'wall' : 'floor'"
          :data-player="position === i || undefined"
          :transform="
            'translate(' +
            ((i % 7) * 32 + 16) +
            ' ' +
            (Math.floor(i / 7) * 32 + 16) +
            ')'
          "
          @click="move(i)"
        >
          <rect
            x="-15"
            y="-15"
            width="30"
            height="30"
            rx="2"
            :fill="cell === '#' ? theme.wall : theme.floor"
          />
          <rect
            v-if="!isVisible(i)"
            x="-15"
            y="-15"
            width="30"
            height="30"
            fill="#10201e"
          />
          <path
            v-if="isVisible(i) && cell === '#'"
            :d="wallVariants[(i + plan) % 2]"
            fill="none"
            :stroke="theme.line"
          />
          <path
            v-if="isVisible(i) && cell !== '#' && (i * 3) % 8 < 4"
            d="M-12 -10h3m-1 2h2m17 19h2"
            stroke="#456454"
            stroke-width=".8"
          />
          <MapToken
            v-if="isVisible(i) && i === bonusCell && !foundBonus"
            kind="bonus"
            data-bonus=""
          />
          <circle
            v-if="visited.includes(i) && position !== i"
            r="2"
            fill="#83a78c"
          />
          <path
            v-if="surveyTurns && suggested.includes(i)"
            d="M0 -12 12 0 0 12 -12 0Z"
            fill="none"
            stroke="#f5c97f"
            stroke-width="1.4"
            stroke-dasharray="3 2"
          />
          <MapToken v-if="i === 48" kind="exit" />
          <MapToken
            v-if="
              isVisible(i) &&
              (ordered ? remaining[0] === i : remaining.includes(i))
            "
            :kind="objectiveToken"
            data-objective=""
          />
          <MapToken v-if="isVisible(i) && danger.includes(i)" kind="danger" />
          <MapToken v-if="position === i" :kind="pawn" />
          <circle
            v-if="position === i && turn === discovery?.turn"
            :key="turn"
            class="pickup-ring"
            r="12"
            stroke="#f7cb82"
            fill="none"
          />
        </g>
        <text
          x="222"
          y="231"
          text-anchor="end"
          fill="#b9b89a"
          font-family="system-ui,sans-serif"
          font-size="5.3"
          aria-hidden="true"
        >
          HDMA Ltda 2026
        </text>
      </svg>
      <div class="map-key">
        <strong>{{ tr('Legenda', 'Map key') }}</strong>
        <span
          ><svg viewBox="-13 -13 26 26" aria-hidden="true">
            <MapToken :kind="pawn" /></svg
          >{{ tr('Você', 'You') }}</span
        >
        <span
          ><svg viewBox="-13 -13 26 26" aria-hidden="true">
            <MapToken :kind="objectiveToken" /></svg
          >{{ locale.isPt ? pt : en }}</span
        >
        <span
          ><svg viewBox="-13 -13 26 26" aria-hidden="true">
            <MapToken kind="exit" /></svg
          >{{ tr('Saída', 'Exit') }}</span
        >
        <span
          v-if="discovery && turn - discovery.turn < 3"
          class="discovery"
          role="status"
          :key="discovery.turn"
        >
          <svg viewBox="-13 -13 26 26" aria-hidden="true">
            <MapToken :kind="discovery.bonus ? 'bonus' : objectiveToken" />
          </svg>
          {{
            discovery.bonus ? tr('Tesouro', 'Treasure') : tr('Coleta', 'Pickup')
          }}
          +{{ discovery.points
          }}<b v-if="!discovery.bonus && chain > 1">×{{ chain }}</b>
        </span>
      </div>
    </div>
    <div class="game-controls">
      <template v-if="phase === 'play'">
        <button
          v-for="[key, glyph, delta] in directions"
          :key="key"
          :aria-label="
            {
              ArrowUp: tr('Mover para cima', 'Move up'),
              ArrowLeft: tr('Mover para a esquerda', 'Move left'),
              ArrowDown: tr('Mover para baixo', 'Move down'),
              ArrowRight: tr('Mover para a direita', 'Move right'),
            }[key]
          "
          @click="move(position + delta)"
        >
          {{ glyph }}
        </button>
        <button :disabled="!bearings || surveyTurns > 0" @click="survey">
          {{ tr('Bússola', 'Compass') }} · {{ bearings }}
        </button>
        <button @click="move(position)">
          {{ tr('Esperar', 'Wait') }}
        </button>
      </template>
      <template v-else>
        <span v-if="phase !== 'ready'" role="status">
          {{
            phase === 'won'
              ? tr('Missão cumprida', 'Mission complete')
              : tr('Expedição encerrada', 'Expedition over')
          }}
        </span>
        <button class="start-machine" @click="start">
          {{
            phase === 'ready'
              ? tr('Iniciar missão', 'Start mission')
              : tr('Jogar novamente', 'Play again')
          }}
        </button>
      </template>
    </div>
    <p class="machine-hint" aria-live="polite">
      {{
        surveyTurns
          ? tr(
              'Siga os losangos até o próximo objetivo. A rota não prevê perigos em movimento.',
              'Follow the diamonds toward the next objective. The route does not predict moving hazards.',
            )
          : instructions
      }}
      {{
        tr(
          'Colete três itens e saia pelo arco. A estrela opcional vale 220 pontos.',
          'Collect three items and leave through the arch. The optional star is worth 220 points.',
        )
      }}
    </p>
  </div>
</template>

<style scoped>
.map-table {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(0.5rem, 2vw, 1.45rem);
  padding: 0.3rem;
  background: #122d28;
}
.map-table .chart {
  margin: 0;
  min-width: 0;
}
.map-key {
  display: grid;
  gap: 0.65rem;
  align-content: center;
  padding: 0.65rem;
  border-block: 1px solid #72836e;
  color: #d5e0cf;
  font-size: 0.85rem;
}
.map-key strong {
  font: 600 1.15rem var(--arcade-display);
  color: #f4d49f;
}
.map-key span {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}
.map-key .discovery {
  padding: 0.15rem 0.38rem;
  border: 1px solid #ab8558;
  color: #ffdc9c;
  background: #253b33;
  font-variant-numeric: tabular-nums;
}
.map-key svg {
  width: 1.1rem;
  height: 1.1rem;
  flex: none;
}
@media (max-width: 65rem) {
  .map-table {
    flex-direction: column;
    gap: 0;
  }
  .map-key {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    border: 0;
    padding: 0.25rem 0.45rem;
    gap: 0.3rem 0.65rem;
  }
  .map-key strong {
    display: none;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .pickup-ring {
    transform-box: fill-box;
    transform-origin: center;
    animation: map-pickup 0.4s ease-out both;
  }
}
@keyframes map-pickup {
  from {
    opacity: 1;
    transform: scale(0.55);
  }
  to {
    opacity: 0;
    transform: scale(1.25);
  }
}
</style>
