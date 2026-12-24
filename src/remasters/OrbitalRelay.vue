<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useArcadeRecord } from '../composables/useArcadeRecord'
import { useLocaleStore } from '../stores/locale'

const locale = useLocaleStore()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
const stations = [
  { craft: 9, drift: -1, fuel: 9 },
  { craft: 6, drift: 2, fuel: 10 },
  { craft: 10, drift: -2, fuel: 11 },
]
const sector = (value: number) => ((value % 12) + 12) % 12
const stage = ref(0),
  craft = ref(0),
  beacon = ref(0),
  fuel = ref(0),
  pulse = ref(1)
const state = ref<'ready' | 'play' | 'won' | 'lost'>('ready')
const { best, record } = useArcadeRecord('intergalactic-games')
const points = ref(0),
  clean = ref(true),
  streak = ref(0)
const last = ref<'start' | 'miss' | 'next'>('start')
const job = computed(() => stations[stage.value])
const landing = computed(() => sector(craft.value + 2 * (1 + pulse.value)))
const rendezvous = computed(() => sector(beacon.value + 2 * job.value.drift))
const point = (i: number, radius: number) => {
  const angle = (i * Math.PI) / 6
  return {
    x: 150 + radius * Math.sin(angle),
    y: 112 - radius * Math.cos(angle),
  }
}
function prepare() {
  const shift = Math.floor(Math.random() * 12)
  const wait = Math.floor(Math.random() * 4)
  const burn = 1 + Math.floor(Math.random() * 3)
  craft.value = sector(job.value.craft + shift)
  // The initial phase has at least one reachable rendezvous within the fuel budget.
  beacon.value = sector(
    craft.value +
      wait * (1 - job.value.drift) +
      2 * (1 + burn - job.value.drift),
  )
  clean.value = true
  fuel.value = job.value.fuel
  pulse.value = 1
}
function start() {
  points.value = 0
  streak.value = 0
  stage.value = 0
  last.value = 'start'
  prepare()
  state.value = 'play'
}
function wait() {
  if (state.value !== 'play') return
  craft.value = sector(craft.value + 1)
  beacon.value = sector(beacon.value + job.value.drift)
  if (--fuel.value === 0) state.value = 'lost'
}
function launch() {
  if (state.value !== 'play' || pulse.value > fuel.value) return
  fuel.value -= pulse.value
  if (landing.value === rendezvous.value) {
    streak.value = clean.value ? streak.value + 1 : 1
    points.value += 100 * streak.value + 15 * fuel.value
    if (stage.value === stations.length - 1) {
      state.value = 'won'
      return
    }
    stage.value++
    last.value = 'next'
    prepare()
  } else {
    clean.value = false
    streak.value = 0
    const destination = rendezvous.value
    craft.value = landing.value
    beacon.value = destination
    last.value = 'miss'
    if (!fuel.value) state.value = 'lost'
  }
}
watch(state, (current) => {
  if (current === 'won' || current === 'lost') record(points.value)
})
prepare()
</script>
<template>
  <section
    class="instrument relay"
    :aria-label="tr('Mesa de órbitas', 'Orbit table')"
  >
    <div class="meter">
      <span class="machine-score"
        >{{ tr('Pontos', 'Score') }}
        <strong :key="points">{{ points }}</strong><b v-if="streak > 1">
          ×{{ streak }}</b
        ></span
      >
      <span v-if="best">{{ tr('Recorde', 'Best') }} {{ best }}</span>
      <span>{{ tr('Satélite', 'Satellite') }} {{ stage + 1 }} / 3</span>
      <span>{{ tr('Reserva', 'Reserve') }} · {{ fuel }}</span>
    </div>
    <svg
      class="orbit-plate"
      viewBox="0 0 300 218"
      role="img"
      :aria-label="
        tr(
          'Órbitas do rebocador e do satélite em doze setores',
          'Tug and satellite orbits in twelve sectors',
        )
      "
    >
      <g stroke="#8cab94" fill="none">
        <circle cx="150" cy="112" r="76" stroke-dasharray="2 4" />
        <circle cx="150" cy="112" r="56" />
        <path
          v-for="i in 12"
          :key="i"
          d="M150 26v7"
          :transform="'rotate(' + i * 30 + ' 150 112)'"
        />
      </g>
      <g
        fill="#e3d9b9"
        text-anchor="middle"
        dominant-baseline="central"
        font-size="9"
      >
        <text
          v-for="i in 12"
          :key="i"
          :x="point(i - 1, 95).x"
          :y="point(i - 1, 95).y"
        >
          {{ i }}
        </text>
      </g>
      <circle cx="150" cy="112" r="28" fill="#c79b68" />
      <path
        d="M124 110q20 -13 51 -1m-42 14q19 -9 38 -2"
        fill="none"
        stroke="#725f49"
        stroke-width="2"
      />
      <ellipse
        cx="150"
        cy="112"
        rx="42"
        ry="6"
        transform="rotate(-22 150 112)"
        stroke="#f6d9a0"
        fill="none"
        stroke-width="2"
      />
      <path
        v-if="state === 'play'"
        :d="
          'M' +
          point(craft, 56).x +
          ' ' +
          point(craft, 56).y +
          'Q150 112 ' +
          point(landing, 76).x +
          ' ' +
          point(landing, 76).y
        "
        fill="none"
        stroke="#a3e7cb"
        stroke-dasharray="3 4"
      />
      <path
        :transform="
          'translate(' + point(craft, 56).x + ' ' + point(craft, 56).y + ')'
        "
        d="M0 -7 6 6 0 3 -6 6Z"
        fill="#b3f0d7"
      />
      <path
        :transform="
          'translate(' + point(beacon, 76).x + ' ' + point(beacon, 76).y + ')'
        "
        d="M0 -7 7 0 0 7 -7 0Z"
        fill="#f3b78b"
      />
    </svg>
    <div v-if="state === 'play'" class="relay-console">
      <p class="relay-forecast">
        {{ tr('Chegada prevista', 'Predicted arrival') }}
        <strong>{{ landing + 1 }}</strong> · {{ tr('Satélite', 'Satellite') }}
        <strong>{{ rendezvous + 1 }}</strong>
      </p>
      <div class="keys" role="group" :aria-label="tr('Impulso', 'Thrust')">
        <button
          v-for="v in 3"
          :key="v"
          :aria-pressed="pulse === v"
          :class="{ lit: pulse === v }"
          @click="pulse = v"
        >
          {{ tr('Impulso', 'Thrust') }} {{ v }}
        </button>
      </div>
      <div class="game-controls">
        <button @click="wait">
          {{ tr('Avançar 1 tempo', 'Coast one beat') }}
        </button>
        <button class="start-machine" :disabled="fuel < pulse" @click="launch">
          {{ tr('Transferir', 'Transfer') }}
        </button>
      </div>
      <p role="status" class="machine-hint">
        {{
          last === 'miss'
            ? tr(
                'Os setores se desencontraram. Ajuste o próximo encontro.',
                'The sectors missed. Adjust your next encounter.',
              )
            : last === 'next'
              ? tr(
                  'Acoplamento concluído. Novo satélite à vista.',
                  'Docking complete. Next satellite in view.',
                )
              : tr(
                  'Ajuste o impulso ou avance um tempo até os dois setores de chegada coincidirem.',
                  'Choose thrust or coast until the two arrival sectors match.',
                )
        }}
      </p>
    </div>
    <div v-else class="game-controls">
      <span v-if="state !== 'ready'" role="status">{{
        state === 'won'
          ? tr('Missão cumprida', 'Mission complete')
          : tr('Reserva esgotada', 'Reserve exhausted')
      }}</span>
      <button class="start-machine" @click="start">
        {{
          state === 'ready'
            ? tr('Iniciar missão', 'Start mission')
            : tr('Jogar novamente', 'Play again')
        }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.orbit-plate {
  display: block;
  width: min(100%, 27rem);
  margin: auto;
  background: #12372f;
}
.relay .keys {
  padding: 0.35rem 0.55rem 0.85rem;
}
.relay-forecast {
  text-align: center;
  color: #e4eadb;
  padding: 0.65rem;
}
.relay-forecast strong {
  color: #ffe3ac;
  font-variant-numeric: tabular-nums;
}
</style>
