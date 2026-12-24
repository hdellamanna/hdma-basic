<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useArcadeRecord } from '../composables/useArcadeRecord'
import { useLocaleStore } from '../stores/locale'
const props = defineProps<{ id: string }>()
const locale = useLocaleStore()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
const rand = (low: number, high: number) =>
  low + Math.floor(Math.random() * (high - low + 1))
function shuffled<T>(items: T[]) {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = rand(0, i)
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}
const modes: Record<string, string> = {
  moonlander: 'landing',
  touchdown: 'landing',
  'the-wall': 'build',
  'mago-dos-numeros': 'sum',
  'skulls-of-the-pyramid': 'sum',
  'casa-maluca': 'switch',
  'the-vital-message': 'memory',
  espiobot: 'memory',
  pesadelo: 'memory',
  'beat-the-bug-eyes': 'memory',
  'olhos-espiao': 'memory',
  shootout: 'duel',
  'aspirador-de-fantasmas': 'duel',
  'evil-alien': 'radar',
  'robot-missile': 'letter',
  'mulher-aranha': 'letter',
  'secret-weapon': 'lock',
  'teste-espioes': 'sort',
}
const mode = modes[props.id] ?? 'quiz'
const panel = ref<HTMLElement>()
const { best, record } = useArcadeRecord(props.id)
const points = ref(0),
  combo = ref(0),
  wager = ref(false),
  touched = ref(false),
  clean = ref(true)
const variation = ref([0, 0, 0])
const onHold = ref(false),
  replayAvailable = ref(true),
  missed = ref(false)
const routeSlips = ref<{ from: string; to: string }[]>([])
const modeLabel = computed(() => {
  const labels: Record<string, [string, string]> = {
    landing: ['Altímetro lunar', 'Lunar altimeter'],
    build: ['Bancada de obra', 'Masonry bench'],
    sum: ['Balança de precisão', 'Precision balance'],
    switch: ['Central de relés', 'Relay board'],
    letter: ['Seletor alfabético', 'Letter dial'],
    lock: ['Três seletores', 'Three dials'],
    radar: ['Triangulação', 'Triangulation'],
    sort: ['Distribuidor de fichas', 'Ticket sorter'],
    memory: ['Memória de sinais', 'Signal memory'],
    duel: ['Sinal de prontidão', 'Ready signal'],
    quiz: ['Mesa de despacho', 'Dispatch desk'],
  }
  const label = labels[mode]
  return tr(label[0], label[1])
})
const flashId = computed(() => (lit.value < 0 ? '' : symbols.value[lit.value]))
const pressKeys = (event: KeyboardEvent) => {
  if (
    phase.value !== 'play' ||
    onHold.value ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.repeat
  )
    return
  if ((mode === 'memory' || mode === 'duel') && /^[1-4]$/.test(event.key)) {
    const index = Number(event.key) - 1
    if (index < symbols.value.length) {
      event.preventDefault()
      pressSignal(index)
    }
  }
}
const phase = ref<'ready' | 'play' | 'won' | 'lost'>('ready')
const stage = ref(1),
  lives = ref(3),
  prompt = ref(''),
  choices = ref<string[]>([]),
  answer = ref('')
const dossier = ref<{ name: string; place: string; mark: string }[]>([])
const clues = ref(''),
  sequence = ref<number[]>([]),
  progress = ref<number[]>([]),
  lit = ref(-1),
  watching = ref(false)
const altitude = ref(0),
  speed = ref(0),
  fuel = ref(0),
  target = ref(0),
  total = ref(0),
  moves = ref(0)
const digits = ref([0, 0, 0]),
  secret = ref<number[]>([]),
  lamps = ref<boolean[]>([])
let timer: ReturnType<typeof setTimeout>
const symbols = computed(() => {
  if (props.id === 'espiobot') return ['←', '→']
  if (props.id === 'the-vital-message') return ['A', 'K', 'M', 'S']
  if (props.id === 'beat-the-bug-eyes') return ['◉ I', '◉ II', '◉ III', '◉ IV']
  return ['1', '2', '3', '4']
})
// Banking progress here keeps the score stable across replay and language changes.
function nextStage() {
  combo.value = clean.value ? combo.value + 1 : 1
  points.value += (wager.value ? 200 : 100) * combo.value
  wager.value = false
  clean.value = true
  if (stage.value === 3) {
    phase.value = 'won'
    return
  }
  stage.value++
  setup()
}
function fail() {
  missed.value = true
  clean.value = false
  combo.value = 0
  lives.value = Math.max(0, lives.value - (wager.value ? 2 : 1))
  wager.value = false
  if (!lives.value) phase.value = 'lost'
}
function start() {
  clearTimeout(timer)
  points.value = 0
  combo.value = 0
  clean.value = true
  wager.value = false
  variation.value = Array.from({ length: 3 }, () => rand(0, 2))
  onHold.value = false
  panel.value?.focus()
  stage.value = 1
  lives.value = 3
  phase.value = 'play'
  setup()
}
function setup() {
  clues.value = ''
  touched.value = false
  replayAvailable.value = true
  missed.value = false
  routeSlips.value = []
  dossier.value = []
  progress.value = []
  moves.value = 0
  total.value = 0
  lit.value = -1
  watching.value = false
  const n = stage.value
  if (mode === 'landing') {
    altitude.value = 30 + n * 6 + variation.value[n - 1]
    speed.value = 3 + n
    fuel.value = 28 + n * 5
  } else if (mode === 'build') {
    target.value = 9 + n * 2 + variation.value[n - 1]
    fuel.value = 2
  } else if (mode === 'sum') {
    target.value = rand(6, 15)
    choices.value = ['1', '2', '3', '4', '5', '6']
  } else if (mode === 'switch') {
    lamps.value = Array(5).fill(true)
    for (const i of shuffled([0, 1, 2, 3, 4]).slice(0, n + 1)) flip(i)
  } else if (mode === 'letter') {
    target.value = rand(0, 25)
    digits.value = [12]
    choices.value = []
  } else if (mode === 'radar' || mode === 'lock') {
    secret.value = Array.from({ length: 3 }, () => rand(0, 3))
    digits.value = [0, 0, 0]
  } else if (mode === 'sort') {
    choices.value = shuffled(
      Array.from({ length: 4 + n }, (_, i) => String(i * 8 + rand(1, 7))),
    )
  } else if (mode === 'memory') {
    sequence.value = Array.from({ length: n + 2 }, () =>
      rand(0, symbols.value.length - 1),
    )
    replay()
  } else if (mode === 'duel') {
    timer = setTimeout(
      () => {
        lit.value = rand(0, 3)
        timer = setTimeout(() => {
          fail()
          if (phase.value === 'play') setup()
        }, 1400)
      },
      rand(900, 2200),
    )
  } else quiz()
}
function repeatSignal() {
  replayAvailable.value = false
  replay()
}
function replay() {
  clearTimeout(timer)
  progress.value = []
  watching.value = true
  let i = 0
  function show() {
    lit.value = sequence.value[i++]
    timer = setTimeout(() => {
      lit.value = -1
      if (i < sequence.value.length) timer = setTimeout(show, 240)
      else watching.value = false
    }, 680)
  }
  timer = setTimeout(show, 400)
}
function pressSignal(i: number) {
  if (phase.value !== 'play' || onHold.value || watching.value) return
  touched.value = true
  if (mode === 'duel') {
    clearTimeout(timer)
    if (i === lit.value) nextStage()
    else {
      fail()
      if (phase.value === 'play') setup()
    }
    return
  }
  if (i !== sequence.value[progress.value.length]) {
    fail()
    if (phase.value === 'play') replay()
    return
  }
  missed.value = false
  progress.value.push(i)
  if (progress.value.length === sequence.value.length) nextStage()
}
function flip(i: number) {
  lamps.value = lamps.value.map((v, j) => (Math.abs(i - j) <= 1 ? !v : v))
}
function toggle(i: number) {
  touched.value = true
  flip(i)
  moves.value++
  if (lamps.value.every(Boolean)) nextStage()
}
function burn(power: number) {
  touched.value = true
  const used = Math.min(power, fuel.value)
  fuel.value -= used
  speed.value = Math.max(
    0,
    speed.value + (props.id === 'touchdown' ? 2 : 1) - used,
  )
  altitude.value = Math.max(0, altitude.value - speed.value)
  if (!altitude.value) {
    if (speed.value <= 3) nextStage()
    else {
      fail()
      if (phase.value === 'play') setup()
    }
  }
}
function build(quarry: boolean) {
  touched.value = true
  moves.value++
  if (quarry) fuel.value += 4
  else {
    const blocks = Math.min(3, fuel.value)
    fuel.value -= blocks
    total.value += blocks
  }
  if (total.value >= target.value) nextStage()
  else if (moves.value >= stage.value + 8) {
    fail()
    if (phase.value === 'play') setup()
  }
}
function dial(index: number, delta: number) {
  touched.value = true
  const limit = mode === 'letter' ? 26 : 4
  digits.value[index] = (digits.value[index] + delta + limit) % limit
}
const letter = (i: number) => String.fromCharCode(65 + i)
function transmit() {
  touched.value = true
  moves.value++
  const values = digits.value
  let ok = false
  if (mode === 'letter') {
    ok = values[0] === target.value
    clues.value = letter(values[0]) + (values[0] < target.value ? ' ↑' : ' ↓')
  } else {
    ok = secret.value.every((v, i) => v === values[i])
    const echoes =
      mode === 'radar'
        ? secret.value
            .map((v, i) => (v === values[i] ? '✓' : v > values[i] ? '↑' : '↓'))
            .join(' ')
        : String(secret.value.filter((v, i) => v === values[i]).length) + '/3'
    clues.value = values.join(' · ') + ' → ' + echoes
  }
  if (ok) nextStage()
  else if (moves.value >= (mode === 'lock' ? 12 : mode === 'letter' ? 6 : 5)) {
    fail()
    if (phase.value === 'play') setup()
  }
}
const morse = [
  '.-',
  '-...',
  '-.-.',
  '-..',
  '.',
  '..-.',
  '--.',
  '....',
  '..',
  '.---',
  '-.-',
  '.-..',
  '--',
  '-.',
  '---',
  '.--.',
  '--.-',
  '.-.',
  '...',
  '-',
  '..-',
  '...-',
  '.--',
  '-..-',
  '-.--',
  '--..',
]
function quiz() {
  const a = rand(3, 9),
    b = rand(2, 5),
    c = rand(1, 4)
  let value: number
  switch (props.id) {
    case 'starship-takeoff':
      prompt.value =
        tr('Massa × gravidade', 'Mass × gravity') +
        ' · ' +
        a +
        ' t × ' +
        b +
        ' m/s²'
      value = a * b
      break
    case 'desert-tank-battle':
      prompt.value =
        tr('Mira + deriva', 'Sight + drift') + ' · ' + a * b + '° + ' + c + '°'
      value = a * b + c
      break
    case 'monster-wrestling':
      prompt.value =
        tr('Peso × alavanca', 'Weight × leverage') + ' · ' + (a + c) + ' × ' + b
      value = (a + c) * b
      break
    case 'diga-mestre':
      prompt.value =
        tr('Mesma família', 'Same family') +
        ' · ' +
        b +
        ', ' +
        b * 2 +
        ', ' +
        b * 3 +
        ' …'
      value = b * 4
      choices.value = shuffled(
        [value, value + 1, value - 1, value + b + 1].map(String),
      )
      answer.value = String(value)
      return
    case 'eu-acuso':
    case 'sessao-espirita': {
      const names =
        props.id === 'eu-acuso'
          ? ['Alba', 'Bento', 'Ciro', 'Dora']
          : ['Íris', 'Nox', 'Lira', 'Sol']
      const places =
        props.id === 'eu-acuso'
          ? [tr('Estação', 'Station'), tr('Jardim', 'Garden')]
          : [tr('Lua', 'Moon'), tr('Sol', 'Sun')]
      const marks =
        props.id === 'eu-acuso'
          ? [tr('Luvas', 'Gloves'), tr('Anel', 'Ring')]
          : [tr('Chama', 'Flame'), tr('Névoa', 'Mist')]
      dossier.value = shuffled(names).map((name, k) => ({
        name,
        place: places[k % 2],
        mark: marks[Math.floor(k / 2)],
      }))
      const who = dossier.value[rand(0, 3)]
      prompt.value =
        tr('Pistas', 'Clues') + ' · ' + who.place + ' / ' + who.mark
      choices.value = shuffled(names)
      answer.value = who.name
      return
    }
    case 'gerador-mensagens': {
      const stops = shuffled(['Paris', 'Oslo', 'Lima', 'Dakar', 'Roma'])
      routeSlips.value = shuffled(
        stops.map((name, i) => ({
          from: name,
          to: stops[(i + 1) % stops.length],
        })),
      )
      const legs = stage.value + 1
      prompt.value = stops[0] + ' · ' + legs
      answer.value = stops[legs]
      choices.value = shuffled(stops.filter((_, i) => i !== 0))
      return
    }
    case 'codigo-morse': {
      const i = rand(0, 25)
      answer.value = letter(i)
      prompt.value = morse[i]
      choices.value = shuffled(
        [i, (i + 3) % 26, (i + 8) % 26, (i + 11) % 26].map(letter),
      )
      return
    }
    case 'micropuzzle':
      prompt.value = [a, a + b, a + b * 2, a + b * 3, '?'].join(' · ')
      value = a + b * 4
      break
    default:
      prompt.value = [1900 + a, 1900 + a + b, 1900 + a + 2 * b, '?'].join(' → ')
      value = 1900 + a + 3 * b
  }
  answer.value = String(value)
  choices.value = shuffled([value, value + 2, value - 1, value + 3].map(String))
}
function choose(v: string) {
  touched.value = true
  if (mode === 'sum') {
    total.value += Number(v)
    moves.value++
    if (moves.value < 3) return
    if (total.value === target.value) nextStage()
    else {
      fail()
      if (phase.value === 'play') setup()
    }
    return
  }
  if (mode === 'sort') {
    if (Number(v) !== Math.min(...choices.value.map(Number))) {
      fail()
      return
    }
    choices.value = choices.value.filter((item) => item !== v)
    if (!choices.value.length) nextStage()
    return
  }
  if (v === answer.value) nextStage()
  else {
    fail()
    choices.value = choices.value.filter((item) => item !== v)
  }
}
watch(phase, (state) => {
  if (state === 'won' || state === 'lost') record(points.value)
})
const translatedFragments = [
  ['Massa × gravidade', 'Mass × gravity'],
  ['Mira + deriva', 'Sight + drift'],
  ['Peso × alavanca', 'Weight × leverage'],
  ['Mesma família', 'Same family'],
  ['Pistas', 'Clues'],
  ['Estação', 'Station'],
  ['Jardim', 'Garden'],
  ['Luvas', 'Gloves'],
  ['Anel', 'Ring'],
  ['Lua', 'Moon'],
  ['Sol', 'Sun'],
  ['Chama', 'Flame'],
  ['Névoa', 'Mist'],
] as const
watch(
  () => locale.current,
  () => {
    const translate = (text: string) =>
      translatedFragments.reduce(
        (current, [pt, en]) =>
          current.replaceAll(locale.isPt ? en : pt, locale.isPt ? pt : en),
        text,
      )
    prompt.value = translate(prompt.value)
    dossier.value = dossier.value.map((card) => ({
      ...card,
      place: translate(card.place),
      mark: translate(card.mark),
    }))
  },
)
function onVisibility() {
  if (
    document.hidden &&
    phase.value === 'play' &&
    (mode === 'memory' || mode === 'duel')
  ) {
    clearTimeout(timer)
    onHold.value = true
    lit.value = -1
  }
}
function resume() {
  onHold.value = false
  if (mode === 'memory') replay()
  else setup()
}
onMounted(() => document.addEventListener('visibilitychange', onVisibility))
onUnmounted(() => {
  clearTimeout(timer)
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>
<template>
  <div
    ref="panel"
    class="instrument signal-console"
    tabindex="-1"
    @keydown="pressKeys"
  >
    <div class="meter">
      <span class="machine-score"
        >{{ tr('Pontos', 'Score') }}
        <strong :key="points">{{ points }}</strong><b v-if="combo > 1">
          ×{{ combo }}</b
        ></span
      >
      <span v-if="best">{{ tr('Recorde', 'Best') }} {{ best }}</span>
      <span>{{ tr('Etapa', 'Stage') }} {{ stage }} / 3</span>
      <span>{{ tr('Vidas', 'Lives') }} · {{ lives }}</span>
    </div>
    <div v-if="phase !== 'play'" class="instrument-face">
      <div class="machine-attract">
        <svg viewBox="0 0 260 100" aria-hidden="true" v-once>
          <path
            d="M12 82h236 M38 82A96 96 0 0 1 222 82"
            fill="none"
            stroke="#ab865b"
            stroke-width="2"
          />
          <path
            v-for="i in 17"
            :key="i"
            d="M130 13v7"
            :transform="'rotate(' + (i - 9) * 6.4 + ' 130 109)'"
            stroke="#d2c19a"
          />
          <path d="M130 84 156 25 135 85Z" fill="#edac7d" />
          <circle cx="131" cy="84" r="7" fill="#e4c78c" />
          <path d="M20 87h220m-212 4h204" stroke="#577664" />
        </svg>
        <strong>{{ modeLabel }}</strong>
      </div>
      <p v-if="phase !== 'ready'" role="status">
        {{
          phase === 'won'
            ? tr('Missão cumprida', 'Mission complete')
            : tr('Fim da partida', 'Game over')
        }}
      </p>
      <button class="start-machine" @click="start">
        {{
          phase === 'ready'
            ? tr('Iniciar missão', 'Start mission')
            : tr('Jogar novamente', 'Play again')
        }}
      </button>
    </div>
    <div v-else-if="onHold" class="instrument-face">
      <p>{{ tr('Partida pausada', 'Game paused') }}</p>
      <button @click="resume">{{ tr('Retomar', 'Resume') }}</button>
    </div>
    <div v-else class="instrument-face">
      <template v-if="mode === 'landing'">
        <svg class="altimeter" viewBox="0 0 240 100" aria-hidden="true">
          <path
            d="M0 66Q45 42 83 55T174 47L210 40 240 47"
            stroke="#4b7565"
            fill="none"
          />
          <circle cx="177" cy="21" r="10" fill="#c4a678" />
          <path d="M163 23q13 4 31-5" stroke="#e0c89d" fill="none" />
          <path
            d="M1 92 25 84 43 88 70 77 92 88H151L176 76 199 83 220 72 239 79V100H1Z"
            fill="#60786a"
          />
          <path
            d="M91 88H151 M6 12V80 M6 12H15 M6 46H15 M6 80H15"
            stroke="#e5c489"
            fill="none"
          />
          <g :transform="'translate(120 ' + (78 - altitude * 1.35) + ')'">
            <path
              d="M-7 4 -5 -5 0 -9 5 -5 7 4Z M-5 3 -10 9H-14 M5 3 10 9H14"
              stroke="#ffdb99"
              fill="#386859"
              stroke-width="2"
            />
          </g>
        </svg>
        <p>{{ altitude }} m · {{ speed }} m/s</p>
        <meter
          :aria-label="tr('Altitude', 'Altitude')"
          :value="altitude"
          min="0"
          max="50"
        ></meter>
        <small
          >{{ tr('Combustível', 'Fuel') }} · {{ fuel }} ·
          {{
            tr('Toque seguro até 3 m/s', 'Safe touchdown at 3 m/s or less')
          }}</small
        >
        <div class="keys">
          <button v-for="v in [0, 1, 2, 4, 6]" :key="v" @click="burn(v)">
            Δ {{ v }}
          </button>
        </div>
      </template>
      <template v-else-if="mode === 'build'">
        <div class="masonry" aria-hidden="true">
          <i v-for="i in target" :key="i" :class="{ set: i <= total }" />
        </div>
        <p>{{ total }} / {{ target }}</p>
        <small>
          {{ tr('Pedras', 'Stone') }} · {{ fuel }} |
          {{ tr('Turnos', 'Turns') }} · {{ stage + 8 - moves }}
        </small>
        <div class="keys">
          <button @click="build(true)">
            {{ tr('Extrair +4', 'Quarry +4') }}
          </button>
          <button @click="build(false)">
            {{ tr('Construir 3', 'Build 3') }}
          </button>
        </div>
      </template>
      <template v-else-if="mode === 'switch'">
        <p>{{ tr('Abra as cinco portas', 'Open all five doors') }}</p>
        <div class="keys">
          <button
            v-for="(lamp, i) in lamps"
            :key="i"
            :aria-pressed="lamp"
            :class="{ lit: lamp }"
            @click="toggle(i)"
          >
            {{ i + 1 }} {{ lamp ? '○' : '×' }}
          </button>
        </div>
      </template>
      <template
        v-else-if="mode === 'letter' || mode === 'lock' || mode === 'radar'"
      >
        <p>
          {{
            mode === 'letter'
              ? tr('Letra secreta', 'Secret letter')
              : mode === 'radar'
                ? 'X · Y · Z'
                : tr('Combinação', 'Combination')
          }}
        </p>
        <div class="keys">
          <div v-for="(v, i) in digits" :key="i" class="dial">
            <button :aria-label="'− ' + (i + 1)" @click="dial(i, -1)">−</button>
            <b>{{ mode === 'letter' ? letter(v) : v }}</b>
            <button :aria-label="'+ ' + (i + 1)" @click="dial(i, 1)">+</button>
          </div>
        </div>
        <small aria-live="polite">{{ clues }}</small>
        <button @click="transmit">
          {{ tr('Transmitir', 'Transmit') }}
        </button>
      </template>
      <template v-else-if="mode === 'duel' || mode === 'memory'">
        <p aria-live="polite">
          {{
            mode === 'duel'
              ? lit < 0
                ? tr('Aguarde…', 'Wait…')
                : tr('Agora!', 'Now!')
              : watching
                ? tr('Observe', 'Watch')
                : tr('Sua vez', 'Your turn')
          }}
        </p>
        <div class="keys">
          <button
            v-for="(s, i) in symbols"
            :key="i"
            :aria-pressed="lit === i"
            :class="{ lit: lit === i }"
            :disabled="watching"
            @click="pressSignal(i)"
          >
            {{ s }}
          </button>
        </div>
        <small
          >{{
            watching || mode === 'duel'
              ? flashId || '—'
              : progress.length + ' / ' + sequence.length
          }}
          · {{ tr('Teclas', 'Keys') }} 1–{{ symbols.length }}</small
        >
        <button
          v-if="mode === 'memory' && !watching && replayAvailable"
          @click="repeatSignal"
        >
          {{ tr('Rever uma vez', 'Replay once') }}
        </button>
      </template>
      <template v-else>
        <p>
          {{
            mode === 'sort'
              ? tr('Escolha o menor', 'Choose the lowest')
              : mode === 'sum'
                ? total + ' / ' + target
                : prompt
          }}
        </p>
        <small v-if="mode === 'sum'">
          {{ 3 - moves }} {{ tr('escolhas restantes', 'choices left') }}
        </small>
        <template v-if="routeSlips.length">
          <small>{{
            tr(
              'Cidade de partida · número de trechos. Qual o destino final?',
              'Starting city · number of legs. Where does the telegram arrive?',
            )
          }}</small>
          <ul
            class="post-slips"
            :aria-label="tr('Bilhetes de rota', 'Route tickets')"
          >
            <li v-for="slip in routeSlips" :key="slip.from">
              {{ slip.from }} → {{ slip.to }}
            </li>
          </ul>
        </template>
        <dl v-if="dossier.length" class="dossier">
          <div v-for="card in dossier" :key="card.name">
            <dt>{{ card.name }}</dt>
            <dd>{{ card.place }} · {{ card.mark }}</dd>
          </div>
        </dl>
        <div class="keys">
          <button v-for="v in choices" :key="v" @click="choose(v)">
            {{ v }}
          </button>
        </div>
      </template>
      <button
        v-if="!touched && !wager && lives > 1"
        class="wager-control"
        @click="wager = true"
      >
        {{ tr('Dobrar a aposta', 'Double the stakes') }}
      </button>
      <small v-if="!touched && !wager && lives > 1">{{
        tr(
          'Aposta opcional: dobro de pontos ou perda de duas vidas.',
          'Optional wager: double the points or lose two lives.',
        )
      }}</small>
      <small v-if="wager">{{
        tr(
          'Aposta dupla: acerto vale o dobro, erro custa duas vidas.',
          'Double stakes: double the points, two lives on a miss.',
        )
      }}</small>
      <small v-if="missed && phase === 'play'" role="status">{{
        tr('Uma tentativa usada.', 'One attempt used.')
      }}</small>
    </div>
  </div>
</template>
<style scoped>
.masonry {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  width: min(80%, 18rem);
  gap: 3px;
  transform: skewX(-5deg);
}
.masonry i {
  aspect-ratio: 1.85;
  border: 1px solid #767961;
}
.masonry .set {
  background: #be9365;
  border-color: #e4bc93;
}
.post-slips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: center;
}
.post-slips li {
  color: #25382f;
  background: #ecdabc;
  padding: 0.3rem 0.7rem;
  border-block: 1px dashed #72644d;
}
</style>
