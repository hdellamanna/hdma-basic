<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocaleStore } from '../stores/locale'
import { useArcadeRecord } from '../composables/useArcadeRecord'
const { best, record } = useArcadeRecord('observatory')
const score = ref(0),
  attempts = ref(3),
  high = ref(false)
const locale = useLocaleStore()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
// Generate from valid slider positions, so even the strictest job has a solution.
function makeVoyages() {
  return [0, 1, 2].map((leg) => {
    const v = (6 + leg + Math.floor(Math.random() * 2)) / 10
    const years = 5 * (leg + 1) + Math.floor(Math.random() * 5)
    const lightYears = Math.round(years * v * 2) / 2
    const earth = Math.round((lightYears / v) * 10) / 10
    return { earth, crew: Math.ceil((lightYears / v) * Math.sqrt(1 - v * v) * 10) / 10 }
  })
}
const voyages = ref(makeVoyages())
const stage = ref(0),
  velocity = ref(6),
  distance = ref(5),
  phase = ref<'ready' | 'play' | 'won' | 'lost'>('ready'),
  feedback = ref<'date' | 'crew' | null>(null)
const speed = computed(() => velocity.value / 10)
const earth = computed(() => distance.value / speed.value)
const ship = computed(() => earth.value * Math.sqrt(1 - speed.value ** 2))
const job = computed(() => voyages.value[stage.value])
const digits = (n: number) =>
  n.toLocaleString(locale.isPt ? 'pt-BR' : 'en', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 1,
  })
function start() {
  voyages.value = makeVoyages()
  score.value = 0
  attempts.value = 3
  high.value = false
  stage.value = 0
  velocity.value = 6
  distance.value = 5
  feedback.value = null
  phase.value = 'play'
}
function depart() {
  if (phase.value !== 'play') return
  const deviation = Math.abs(earth.value - job.value.earth)
  if (deviation > 0.500001 || ship.value > job.value.crew + 1e-8) {
    feedback.value = deviation > 0.500001 ? 'date' : 'crew'
    attempts.value--
    if (!attempts.value) {
      phase.value = 'lost'
      high.value = record(score.value)
    }
    return
  }
  score.value +=
    100 +
    Math.max(0, 50 - Math.round(deviation * 100)) +
    attempts.value * 10 +
    (9 - velocity.value) * 10
  feedback.value = null
  if (stage.value === voyages.value.length - 1) {
    phase.value = 'won'
    high.value = record(score.value)
    return
  }
  stage.value++
  velocity.value = 6
  distance.value = 5
}
</script>
<template>
  <section class="observatory">
    <div class="observatory-body">
      <div class="score-tape">
        <span>{{ tr('Observatório do Tempo', 'Time Observatory') }}</span
        ><span>{{ tr('Recorde', 'Best') }} {{ best }}</span>
      </div>
      <p v-if="phase === 'ready'">
        {{
          tr(
            'Sincronize três retornos com o relógio da Terra. Quanto mais rápido o voo, menos a tripulação envelhece. Acerte a data usando a menor velocidade possível para ganhar bônus. Você tem três tentativas.',
            'Time three returns by the Earth clock. The faster the ship, the less the crew ages. Hit the date at the lowest speed possible for a bonus. You have three chances.',
          )
        }}
      </p>
      <template v-if="phase === 'play'">
        <div class="score-tape">
          <span>{{ score }} {{ tr('pontos', 'points') }}</span
          ><span>{{ tr('Tentativas', 'Attempts') }} {{ attempts }}</span>
        </div>
        <p class="forecast">
          {{ tr('Missão', 'Mission') }} {{ stage + 1 }}/3 ·
          {{ tr('Retorno em', 'Return in') }} {{ digits(job.earth) }}
          {{ tr('anos terrestres (±0,5). Limite a bordo', 'Earth years (±0.5). Ship limit') }}
          · {{ digits(job.crew) }} {{ tr('anos', 'years') }}
        </p>
        <dl class="time-clocks">
          <div v-for="(v, i) in [earth, ship]" :key="i">
            <dt>{{ i ? tr('Nave', 'Ship') : tr('Terra', 'Earth') }}</dt>
            <dd
              :class="{
                synced: i ? ship <= job.crew + 1e-8 : Math.abs(earth - job.earth) <= 0.500001,
              }"
            >
              <svg viewBox="0 0 80 80" aria-hidden="true">
                <circle cx="40" cy="40" r="36" />
                <path
                  v-for="j in 12"
                  :key="j"
                  d="M40 6v5"
                  :transform="'rotate(' + j * 30 + ' 40 40)'"
                />
                <path
                  class="clock-hand"
                  d="M40 40V15"
                  :transform="'rotate(' + v * 30 + ' 40 40)'"
                />
              </svg>
              <b>{{ digits(v) }}</b>
              {{ tr('anos', 'years') }}
            </dd>
          </div>
        </dl>
        <label>
          {{ tr('Velocidade', 'Speed') }}
          <strong>{{ digits(speed) }} c</strong>
          <input
            @input="feedback = null"
            v-model.number="velocity"
            type="range"
            min="3"
            max="9"
          />
        </label>
        <label>
          {{ tr('Percurso', 'Route') }}
          <strong> {{ digits(distance) }} {{ tr('anos-luz', 'light years') }} </strong>
          <input
            @input="feedback = null"
            v-model.number="distance"
            type="range"
            min="1"
            max="20"
            step=".5"
          />
        </label>
        <p
          v-if="Math.abs(earth - job.earth) <= 0.500001 && ship <= job.crew + 1e-8"
          class="synced"
        >
          {{ tr('Relógios alinhados.', 'Clocks aligned.') }}
        </p>
        <button @click="depart">
          {{ tr('Autorizar viagem', 'Authorize voyage') }}
        </button>
        <p
          v-if="
            feedback && (Math.abs(earth - job.earth) > 0.500001 || ship > job.crew + 1e-8)
          "
          role="status"
        >
          {{
            feedback === 'date'
              ? tr(
                  'A data de retorno está fora da janela. Ajuste o percurso.',
                  'The return date is outside the window. Adjust the route.',
                )
              : tr(
                  'A tripulação envelheceria demais. Tente uma velocidade maior.',
                  'The crew would age too much. Try a higher speed.',
                )
          }}
        </p>
      </template>
      <template v-else>
        <p v-if="phase === 'won'" role="status">
          {{
            tr(
              'Os três voos chegaram na data prevista.',
              'All three flights reached their scheduled dates.',
            )
          }}
        </p>
        <p v-if="phase === 'lost'" role="status">
          {{
            tr('A última janela de retorno se fechou.', 'The final return window has closed.')
          }}
        </p>
        <p v-if="phase !== 'ready'">
          {{ score }} {{ tr('pontos', 'points') }}
          <strong v-if="high"> · {{ tr('Novo recorde', 'New best') }}</strong>
        </p>
        <button @click="start">
          {{
            phase === 'ready'
              ? tr('Abrir as efemérides', 'Open the ephemeris')
              : tr('Repetir os voos', 'Replay voyages')
          }}
        </button>
      </template>
    </div>
  </section>
</template>

<style scoped>
.time-clocks dd {
  display: grid;
  justify-items: center;
}
.time-clocks .synced svg,
.synced,
.time-clocks .synced b {
  color: var(--mint);
  stroke: var(--mint);
}
.time-clocks svg {
  width: clamp(5rem, 11vw, 8rem);
}
.time-clocks .clock-hand {
  transition: transform 0.2s ease-out;
}
</style>
