<script setup lang="ts">
import FlightSky from './FlightSky.vue'
import FlightCraft from './FlightCraft.vue'
import FlightTarget from './FlightTarget.vue'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useArcadeRecord } from '../composables/useArcadeRecord'
import { useLocaleStore } from '../stores/locale'
const props = defineProps<{ id: string }>(),
  locale = useLocaleStore()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
const dodge = ['asteroid-belt', 'iceberg'].includes(props.id),
  bombing = props.id === 'supersonic-bomber'
const board = ref<HTMLElement>()
const shields = ref(2),
  shieldUntil = ref(0)
const frontier = ['alien-snipers', 'robot-invaders', 'missile'].includes(
  props.id,
)
function shield() {
  if (
    props.id === 'star-trek' &&
    phase.value === 'play' &&
    shields.value > 0 &&
    distance.value >= shieldUntil.value
  ) {
    shields.value--
    shieldUntil.value = distance.value + 2
  }
}
const { best, record } = useArcadeRecord(props.id)
const chain = ref(0),
  bonus = ref(0),
  feedback = ref<'skim' | 'hit' | 'damage' | ''>('')
let lastBonus = -10
const eventTime = ref(-10)
function reward(kind: 'skim' | 'hit') {
  chain.value =
    distance.value - lastBonus <= 2.8 ? Math.min(chain.value + 1, 5) : 1
  lastBonus = distance.value
  eventTime.value = distance.value
  feedback.value = kind
  bonus.value += (kind === 'skim' ? 35 : 70) * chain.value
}
type Burst = {
  id: number
  x: number
  y: number
  kind: 'hit' | 'skim' | 'damage' | 'shield'
  born: number
}
const bursts = ref<Burst[]>([])
function spark(x: number, y: number, kind: Burst['kind']) {
  bursts.value.push({ id: ++serial, x, y, kind, born: distance.value })
}
function damage() {
  hull.value--
  chain.value = 0
  lastBonus = -10
  eventTime.value = distance.value
  feedback.value = 'damage'
}
const paused = ref(false)
const brakes = ref(2)
const slowUntil = ref(0)
function brake() {
  if (
    phase.value !== 'play' ||
    paused.value ||
    brakes.value === 0 ||
    distance.value < slowUntil.value
  )
    return
  brakes.value--
  chain.value = 0
  lastBonus = -10
  slowUntil.value = distance.value + 2
}
function pause() {
  if (phase.value !== 'play') return
  paused.value = !paused.value
  if (paused.value) cancelAnimationFrame(frame)
  else {
    previous = 0
    board.value?.focus()
    frame = requestAnimationFrame(tick)
  }
}
function onVisibility() {
  if (document.hidden && phase.value === 'play' && !paused.value) pause()
}
const lanes = [32, 82, 132, 182, 232],
  lane = ref(2),
  hull = ref(3),
  score = ref(0),
  distance = ref(0)
const phase = ref<'ready' | 'play' | 'won' | 'lost'>('ready')
const objects = ref<
    { id: number; lane: number; y: number; grazed?: boolean }[]
  >([]),
  shots = ref<{ id: number; lane: number; y: number }[]>([])
let frame = 0,
  previous = 0,
  untilSpawn = 0,
  cooldown = 0,
  serial = 0
function start() {
  paused.value = false
  chain.value = 0
  bonus.value = 0
  feedback.value = ''
  eventTime.value = -10
  lastBonus = -10
  brakes.value = 2
  slowUntil.value = 0
  board.value?.focus()
  shields.value = 2
  shieldUntil.value = 0
  cancelAnimationFrame(frame)
  lane.value = 2
  hull.value = 3
  score.value = 0
  distance.value = 0
  objects.value = []
  shots.value = []
  bursts.value = []
  previous = 0
  untilSpawn = 0
  cooldown = 0
  phase.value = 'play'
  frame = requestAnimationFrame(tick)
}
function tick(now: number) {
  const dt = previous ? Math.min(0.05, (now - previous) / 1000) : 0
  previous = now
  distance.value += dt
  if (bursts.value.length)
    bursts.value = bursts.value.filter(
      (effect) => distance.value - effect.born < 0.54,
    )
  const approach = distance.value < slowUntil.value ? dt * 0.45 : dt
  untilSpawn -= approach
  cooldown -= dt
  if (untilSpawn <= 0) {
    untilSpawn = props.id === 'missile' ? 0.78 : 1.08
    const track =
      props.id === 'alien-snipers' ? lane.value : Math.floor(Math.random() * 5)
    objects.value.push({ id: ++serial, lane: track, y: -12 })
    if (props.id === 'monsters-of-galacticon' || props.id === 'asteroid-belt')
      objects.value.push({ id: ++serial, lane: (track + 2) % 5, y: -12 })
  }
  for (const shot of shots.value) shot.y -= dt * 230
  for (const obj of objects.value) {
    const oldY = obj.y
    obj.y += approach * (props.id === 'iceberg' ? 68 : 95)
    if (props.id === 'pirate-dogfight' && oldY < 60 && obj.y >= 60)
      obj.lane = (obj.lane + 1) % 5
    if (props.id === 'robot-invaders' && oldY < 90 && obj.y >= 90)
      obj.lane = (obj.lane + 4) % 5
    const hit = shots.value.find(
      (s) => s.lane === obj.lane && Math.abs(s.y - obj.y) < 15,
    )
    if (hit) {
      spark(lanes[obj.lane], obj.y, 'hit')
      hit.y = -60
      obj.y = 999
      score.value++
      reward('hit')
      continue
    }
    if (
      obj.y >= 176 &&
      obj.y <= 196 &&
      !obj.grazed &&
      Math.abs(obj.lane - lane.value) === 1 &&
      dodge &&
      distance.value >= slowUntil.value
    ) {
      obj.grazed = true
      spark((lanes[obj.lane] + lanes[lane.value]) / 2, 178, 'skim')
      reward('skim')
    }
    if (obj.y >= 184 && obj.lane === lane.value) {
      const protectedHull = distance.value < shieldUntil.value
      spark(lanes[lane.value], 181, protectedHull ? 'shield' : 'damage')
      if (!protectedHull) damage()
      obj.y = 999
    } else if (obj.y >= 209) {
      if (frontier) {
        spark(lanes[obj.lane], 200, 'damage')
        damage()
      }
      obj.y = 999
    }
  }
  objects.value = objects.value.filter((o) => o.y < 220)
  shots.value = shots.value.filter((s) => s.y > 0)
  if (hull.value <= 0) {
    phase.value = 'lost'
    return
  }
  if (dodge ? distance.value >= 20 : score.value >= 6) {
    phase.value = 'won'
    return
  }
  frame = requestAnimationFrame(tick)
}
const points = computed(
  () =>
    Math.floor(distance.value * 10) +
    bonus.value +
    (phase.value === 'won' ? 200 + Math.max(hull.value, 0) * 50 : 0),
)
watch(phase, (state) => {
  if (state === 'won' || state === 'lost') record(points.value)
})
function steer(delta: number) {
  if (phase.value === 'play' && !paused.value)
    lane.value = Math.max(0, Math.min(4, lane.value + delta))
}
function fire() {
  if (phase.value !== 'play' || paused.value || dodge || cooldown > 0) return
  cooldown = 0.22
  if (bombing) {
    const hit = objects.value.find(
      (o) => o.lane === lane.value && o.y >= 120 && o.y < 184,
    )
    if (hit) {
      spark(lanes[hit.lane], hit.y, 'hit')
      objects.value = objects.value.filter((o) => o !== hit)
      score.value++
      reward('hit')
    }
  } else shots.value.push({ id: ++serial, lane: lane.value, y: 180 })
}
function key(e: KeyboardEvent) {
  if (e.ctrlKey || e.metaKey || e.altKey) return
  if (e.key === 'Escape' && phase.value === 'play') {
    e.preventDefault()
    if (!e.repeat) pause()
    return
  }
  if (paused.value || (e.key === ' ' && e.target instanceof HTMLButtonElement))
    return
  if ((e.key === 'b' || e.key === 'B') && phase.value === 'play') {
    if (!e.repeat) brake()
    return
  }
  if (
    phase.value !== 'play' ||
    !['ArrowLeft', 'ArrowRight', ' '].includes(e.key)
  )
    return
  e.preventDefault()
  if (e.key === ' ') fire()
  else steer(e.key === 'ArrowLeft' ? -1 : 1)
}
onMounted(() => document.addEventListener('visibilitychange', onVisibility))
onUnmounted(() => {
  cancelAnimationFrame(frame)
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>
<template>
  <div
    ref="board"
    class="instrument flight-machine"
    tabindex="0"
    @keydown="key"
  >
    <div class="meter">
      <span class="machine-score"
        >{{ tr('Pontos', 'Score') }} <strong>{{ points }}</strong><b
          v-if="chain > 1"
        >
          ×{{ chain }}</b
        ></span
      >
      <span v-if="best">{{ tr('Recorde', 'Best') }} {{ best }}</span>
      <span>{{ tr('Casco', 'Hull') }} · {{ Math.max(0, hull) }} / 3</span>
      <span>
        {{
          dodge
            ? Math.min(20, Math.floor(distance)) + ' / 20 s'
            : score + ' / 6'
        }}
      </span>
    </div>
    <span v-if="phase === 'play'" class="machine-reader" aria-live="polite"
      >{{ tr('Corredor', 'Lane') }} {{ lane + 1 }} / 5</span
    >
    <div class="flight-scope" :class="{ 'is-paused': paused }">
      <svg
        class="flight-chart"
        viewBox="0 0 264 222"
        role="img"
        :aria-label="tr('Corredores de aproximação', 'Approach lanes')"
      >
        <FlightSky :id="id" />
        <path
          v-for="x in lanes"
          :key="x"
          :d="'M' + x + ' 0v212'"
          stroke="#8dafa6"
          opacity=".47"
          stroke-dasharray="2 8"
        />
        <rect
          v-if="bombing"
          y="120"
          width="264"
          height="64"
          fill="#ab8846"
          opacity=".25"
        />
        <FlightTarget
          v-for="o in objects"
          :key="o.id"
          :kind="id"
          :serial="o.id"
          :transform="'translate(' + lanes[o.lane] + ' ' + o.y + ')'"
        />
        <g
          v-for="s in shots"
          :key="s.id"
          :transform="'translate(' + lanes[s.lane] + ' ' + s.y + ')'"
        >
          <path
            d="M0-2v11"
            stroke="#edbc72"
            stroke-width="3.4"
            stroke-linecap="round"
          />
          <path
            d="M0-3v8"
            stroke="#fff2cd"
            stroke-width="1.4"
            stroke-linecap="round"
          />
        </g>
        <ellipse
          v-if="shieldUntil > distance"
          :cx="lanes[lane]"
          cy="186"
          rx="19"
          ry="21"
          stroke="#8fe1c7"
          fill="none"
        />
        <FlightCraft
          :id="id"
          :running="phase === 'play' && !paused"
          :slowed="distance < slowUntil"
          :transform="'translate(' + lanes[lane] + ' 186)'"
        />
        <g
          v-for="effect in bursts"
          :key="effect.id"
          class="flight-burst"
          :data-kind="effect.kind"
          :transform="'translate(' + effect.x + ' ' + effect.y + ')'"
          fill="none"
          stroke-width="1.4"
        >
          <circle class="impact-ring" r="6" />
          <g class="impact-shards">
            <path d="M0-8v-4 M7-4l4-2 M7 4l4 2 M0 8v4 M-7 4l-4 2 M-7-4l-4-2" />
            <path
              v-if="effect.kind === 'hit' || effect.kind === 'damage'"
              d="m-4-6-1.5-2.5m11 5 2-1m-4 10 1 2m-11-4-2 1"
              stroke-width=".9"
            />
          </g>
        </g>
        <rect y="212" width="264" height="10" fill="#19372f" />
        <text
          x="258"
          y="219"
          text-anchor="end"
          fill="#b9b89a"
          font-family="system-ui,sans-serif"
          font-size="5.3"
          aria-hidden="true"
        >
          HDMA Ltda 2026
        </text>
      </svg>
      <small
        v-if="
          feedback && distance - eventTime < 1.3 && !paused && phase === 'play'
        "
        class="scope-feedback"
        >{{
          feedback === 'damage'
            ? tr('Casco atingido', 'Hull hit')
            : feedback === 'skim'
              ? tr('Rasante', 'Near miss')
              : tr('Impacto', 'Direct hit')
        }}
        <template v-if="chain">×{{ chain }}</template></small
      >
      <strong v-if="paused" class="scope-message">{{
        tr('Voo pausado', 'Flight paused')
      }}</strong>
    </div>
    <div class="game-controls">
      <template v-if="phase === 'play'">
        <template v-if="!paused">
          <button
            :aria-label="tr('Mover para a esquerda', 'Move left')"
            @click="steer(-1)"
          >
            ←
          </button>
          <button v-if="!dodge" @click="fire">
            {{ bombing ? tr('Soltar', 'Drop') : tr('Disparar', 'Fire') }}
          </button>
          <button
            v-if="id === 'star-trek'"
            :disabled="!shields || distance < shieldUntil"
            @click="shield"
          >
            {{ tr('Escudo', 'Shield') }} · {{ shields }}
          </button>
          <button
            :aria-label="tr('Mover para a direita', 'Move right')"
            @click="steer(1)"
          >
            →
          </button>
          <button :disabled="!brakes || distance < slowUntil" @click="brake">
            {{ tr('Freio', 'Brake') }} · {{ brakes }}
          </button>
        </template>
        <button @click="pause">
          {{ paused ? tr('Retomar', 'Resume') : tr('Pausar', 'Pause') }}
        </button>
      </template>
      <template v-else>
        <span v-if="phase !== 'ready'" role="status">
          {{
            phase === 'won'
              ? tr('Missão cumprida', 'Mission complete')
              : tr('Fim da partida', 'Game over')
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
    <p class="machine-hint">
      {{
        tr(
          '← → para pilotar. B reduz a aproximação por dois segundos. Esc pausa.',
          '← → to steer. B slows approaching objects for two seconds. Esc pauses.',
        )
      }}
      {{
        dodge
          ? tr(
              'Passe rente para marcar em combo.',
              'Skim obstacles to chain points.',
            )
          : tr(
              'Acerte alvos em sequência para multiplicar os pontos.',
              'Chain hits to multiply points.',
            )
      }}
    </p>
  </div>
</template>
<style scoped>
.flight-scope {
  position: relative;
  background: #12342e;
}
.scope-feedback {
  position: absolute;
  inset: 0.45rem 0.65rem auto auto;
  padding: 0.2rem 0.45rem;
  background: #17352d;
  color: #ffe2a9;
  font-weight: 700;
  pointer-events: none;
}
.scope-message {
  position: absolute;
  inset: 44% auto auto 50%;
  transform: translateX(-50%);
  padding: 0.45rem 1rem;
  border: 1px solid #bd9b68;
  background: #172a24;
  color: #ffdfaa;
  white-space: nowrap;
}
.flight-chart {
  border-inline: 1px solid #426654;
}
.flight-burst {
  pointer-events: none;
  stroke: #fee0a2;
}
.flight-burst[data-kind='damage'] {
  stroke: #ffab91;
}
.flight-burst[data-kind='shield'],
.flight-burst[data-kind='skim'] {
  stroke: #b3f1d9;
}
@media (prefers-reduced-motion: no-preference) {
  .impact-shards {
    animation: scatter 0.52s ease-out both;
  }
  .impact-ring {
    animation: ripple 0.48s ease-out both;
  }
  .is-paused .impact-shards,
  .is-paused .impact-ring {
    animation-play-state: paused;
  }
}
@keyframes scatter {
  from {
    transform: scale(0.45);
    opacity: 1;
  }
  to {
    transform: scale(1.55);
    opacity: 0;
  }
}
@keyframes ripple {
  from {
    transform: scale(0.5);
    opacity: 0.95;
  }
  to {
    transform: scale(2.3);
    opacity: 0;
  }
}
</style>
