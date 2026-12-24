<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocaleStore } from '../stores/locale'
import { useArcadeRecord } from '../composables/useArcadeRecord'
const { best, record } = useArcadeRecord('vitral')
const expert = ref(false),
  series = ref(0),
  pointsScored = ref(0),
  newBest = ref(false)
const locale = useLocaleStore()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
type Player = 'amber' | 'jade'
const current = ref<Player>('amber'),
  loser = ref<Player>(),
  twoPlayers = ref(false),
  selected = ref(-1)
const history = ref<{ a: number; b: number; owner: Player }[]>([])
const notice = ref(false)
const points = Array.from({ length: 6 }, (_, i) => ({
  x: 150 + 104 * Math.sin((i * Math.PI) / 3),
  y: 130 - 104 * Math.cos((i * Math.PI) / 3),
  name: String.fromCharCode(65 + i),
}))
const edges = points.flatMap((_, a) =>
  points.slice(a + 1).map((_, i) => ({ a, b: a + i + 1 })),
)
const played = (a: number, b: number) =>
  history.value.find((e) => e.a === Math.min(a, b) && e.b === Math.max(a, b))
function triangle(a: number, b: number, owner: Player) {
  return points.findIndex(
    (_, c) =>
      c !== a && c !== b && played(a, c)?.owner === owner && played(b, c)?.owner === owner,
  )
}
const lastTriangle = computed(() => {
  if (!loser.value) return ''
  const last = history.value[history.value.length - 1]
  return [last.a, last.b, triangle(last.a, last.b, loser.value)]
    .map((i) => points[i].x + ',' + points[i].y)
    .join(' ')
})
function place(a: number, b: number) {
  const owner = current.value
  const loses = triangle(a, b, owner) >= 0
  history.value.push({ a: Math.min(a, b), b: Math.max(a, b), owner })
  if (loses) {
    loser.value = owner
    if (!twoPlayers.value) {
      series.value = owner === 'jade' ? series.value + 1 : 0
      pointsScored.value =
        owner === 'jade'
          ? (expert.value ? 200 : 120) +
            (15 - history.value.length) * 8 +
            Math.min(10, series.value - 1) * 20
          : history.value.length * 3
      newBest.value = record(pointsScored.value)
    }
  } else current.value = owner === 'amber' ? 'jade' : 'amber'
}
function choose(i: number) {
  if (loser.value) return
  notice.value = false
  if (selected.value === i) {
    selected.value = -1
    return
  }
  if (selected.value < 0) {
    selected.value = i
    return
  }
  const a = selected.value
  if (played(a, i)) {
    notice.value = true
    selected.value = -1
    return
  }
  selected.value = -1
  place(a, i)
  if (!twoPlayers.value && !loser.value) {
    const remaining = edges.filter((e) => !played(e.a, e.b))
    const safe = remaining.filter((e) => triangle(e.a, e.b, 'jade') === -1)
    const choices = safe.length ? safe : remaining
    // A tactical opponent takes a safe edge away from Amber, leaving Jade
    // the most room to move on its next turn. Random ties keep games varied.
    const ranked = choices.map((candidate) => {
      if (!expert.value) return { candidate, rank: 0 }
      const useful = triangle(candidate.a, candidate.b, 'amber') < 0
      history.value.push({ ...candidate, owner: 'jade' })
      const freedom = safe.filter(
        (edge) => edge !== candidate && triangle(edge.a, edge.b, 'jade') < 0,
      ).length
      history.value.pop()
      return { candidate, rank: freedom + (useful ? 2 : 0) }
    })
    const highest = Math.max(...ranked.map((item) => item.rank))
    const ties = ranked.filter((item) => item.rank === highest)
    const edge = ties[Math.floor(Math.random() * ties.length)].candidate
    place(edge.a, edge.b)
  }
}
function reset() {
  if (!loser.value && history.value.length) series.value = 0
  current.value = 'amber'
  newBest.value = false
  pointsScored.value = 0
  loser.value = undefined
  history.value = []
  selected.value = -1
  notice.value = false
}
function playerName(p: Player) {
  return p === 'amber' ? tr('Âmbar', 'Amber') : tr('Jade', 'Jade')
}
</script>
<template>
  <section class="glass-game">
    <div>
      <h2>{{ tr('O vitral de Gustavus', 'Gustavus’ stained glass') }}</h2>
      <p>
        {{
          tr(
            'Ligue duas pérolas com um filete. Quem fechar um triângulo da própria cor perde. O âmbar joga com linhas contínuas e o jade, com tracejadas.',
            'Join two pearls with a strip of glass. A triangle in your own color loses the game. Amber plays solid lines and Jade plays dashed lines.',
          )
        }}
      </p>
      <div class="score-tape" v-if="!twoPlayers">
        <span>{{ tr('Recorde', 'Best') }} {{ best }}</span
        ><span>{{ tr('Vitórias em série', 'Win streak') }} {{ series }}</span>
      </div>
      <label v-if="!twoPlayers">
        <input
          type="checkbox"
          v-model="expert"
          :disabled="history.length > 0"
          @change="series = 0"
        />
        {{ tr('Rival tático', 'Tactical rival') }}
      </label>
      <label>
        <input
          @change="series = 0"
          v-model="twoPlayers"
          type="checkbox"
          :disabled="history.length > 0"
        />
        {{ tr('Dois jogadores locais', 'Two local players') }}
      </label>
      <p role="status">
        {{
          loser
            ? playerName(loser === 'amber' ? 'jade' : 'amber') + ' · ' + tr('vitória', 'wins')
            : notice
              ? tr('Essa ligação já existe.', 'That connection is taken.')
              : playerName(current) +
                ' · ' +
                (selected < 0
                  ? tr('Escolha a primeira pérola', 'Choose the first pearl')
                  : tr('Escolha a segunda pérola', 'Choose the second pearl'))
        }}
      </p>
      <p v-if="loser && !twoPlayers" class="final-score">
        {{ pointsScored }} {{ tr('pontos', 'points') }}
        <span v-if="newBest"> · {{ tr('Novo recorde', 'New best') }}</span>
      </p>
      <button class="pavilion-button" @click="reset">
        {{ loser ? tr('Revanche', 'Rematch') : tr('Recomeçar', 'Restart') }}
      </button>
    </div>
    <div class="glass-board">
      <svg viewBox="0 0 300 260" aria-hidden="true">
        <defs>
          <radialGradient id="jade-foil">
            <stop stop-color="#368579" />
            <stop offset="1" stop-color="#12342c" />
          </radialGradient>
        </defs>
        <ellipse fill="url(#jade-foil)" cx="150" cy="130" rx="119" ry="120" />
        <ellipse cx="150" cy="130" rx="121" ry="122" stroke="#a58858" fill="none" />
        <ellipse cx="150" cy="130" rx="115" ry="116" stroke="#6b654c" fill="none" />
        <g v-for="(p, i) in points" :key="i">
          <path
            d="M150 10Q104 62 150 104Q196 62 150 10Z"
            :transform="'rotate(' + i * 60 + ' 150 130)'"
            fill="#1e554b"
            stroke="#566a52"
          />
        </g>
        <g
          v-for="i in 6"
          :key="'flower-' + i"
          :transform="'rotate(' + (i * 60 + 30) + ' 150 130)'"
        >
          <path d="M150 20Q103 78 150 108Q197 78 150 20Z" fill="#134937" stroke="#b48849" />
          <path d="M150 30Q122 69 150 95Q178 69 150 30Z" fill="#155b49" stroke="#8c864c" />
        </g>
        <polygon v-if="lastTriangle" :points="lastTriangle" fill="#e9b377" opacity=".35" />
        <line
          v-for="e in history"
          :key="'shadow-' + e.a + '-' + e.b"
          :x1="points[e.a].x"
          :x2="points[e.b].x"
          :y1="points[e.a].y"
          :y2="points[e.b].y"
          stroke="#061917"
          stroke-width="7"
        />
        <line
          v-for="e in history"
          :key="e.a + '-' + e.b"
          :x1="points[e.a].x"
          :x2="points[e.b].x"
          :y1="points[e.a].y"
          :y2="points[e.b].y"
          :stroke="e.owner === 'amber' ? '#fad08d' : '#8ee5cb'"
          :stroke-dasharray="e.owner === 'jade' ? '7 4' : undefined"
          stroke-width="3.5"
        />
      </svg>
      <button
        v-for="(p, i) in points"
        :key="i"
        :aria-pressed="selected === i"
        :class="{ occupied: selected >= 0 && Boolean(played(selected, i)) }"
        :disabled="Boolean(loser)"
        :style="{ left: p.x / 3 + '%', top: p.y / 2.6 + '%' }"
        @click="choose(i)"
      >
        {{ p.name }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.glass-game label {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-height: 44px;
  margin: 0;
}
.glass-game input {
  accent-color: var(--brass);
  width: 1.1rem;
  height: 1.1rem;
}
.glass-game .score-tape,
.final-score {
  font-size: 0.93rem;
}
.glass-game .pavilion-button {
  border-radius: 0.35rem;
}
.glass-board button {
  box-shadow:
    0 2px 6px #0006,
    inset 0 0 0 3px #ffedc3;
  transition: background 0.17s;
}
.glass-board button[aria-pressed='true'] {
  background: #abf7d5;
}
.glass-board button.occupied {
  background: #9daca3;
  box-shadow: none;
}
.glass-board polygon {
  stroke: #ffa274;
  stroke-width: 8;
}
@media (min-width: 651px) and (max-width: 960px) {
  .glass-game {
    grid-template-columns: 1fr;
  }
  .glass-board {
    max-width: 22rem;
    margin: auto;
  }
}
</style>
