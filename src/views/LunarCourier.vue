<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { useArcadeRecord } from '../composables/useArcadeRecord'
import { useLocaleStore } from '../stores/locale'

const locale = useLocaleStore()
const copy = computed(() =>
  locale.isPt
    ? {
        title: 'Correio Lunar',
        intro:
          'Entregue os três cilindros de correio antes que a bateria do veículo acabe.',
        rule: 'Cada passo custa 1 de energia. Estacione nas placas solares para recarregar. Crateras bloqueiam a passagem.',
        controls:
          'Use as setas, os botões de direção ou toque numa casa vizinha.',
        energy: 'Energia',
        delivered: 'Entregas',
        restart: 'Recomeçar',
        classic: 'Jogar Moonlander clássico',
        won: 'As três entregas chegaram.',
        lost: 'Bateria esgotada. Recomece e planeje as recargas.',
        basic: 'Baixar o Correio Lunar em BASIC',
        rover: 'Veículo',
        crater: 'Cratera',
        station: 'Estação de correio',
        solar: 'Placa solar',
        terrain: 'Terreno',
        directions: ['Cima', 'Esquerda', 'Baixo', 'Direita'],
      }
    : {
        title: 'Lunar Courier',
        intro:
          'Deliver all three mail capsules before your rover runs out of power.',
        rule: 'Every step costs 1 energy. Stop at solar panels to recharge. Craters block your path.',
        controls:
          'Use the arrow keys, the direction buttons or tap an adjacent tile.',
        energy: 'Energy',
        delivered: 'Deliveries',
        restart: 'Restart',
        classic: 'Play classic Moonlander',
        won: 'All three deliveries arrived.',
        lost: 'Battery depleted. Restart and plan your recharge stops.',
        basic: 'Download Lunar Courier in BASIC',
        rover: 'Rover',
        crater: 'Crater',
        station: 'Mail station',
        solar: 'Solar panel',
        terrain: 'Terrain',
        directions: ['Up', 'Left', 'Down', 'Right'],
      },
)

const terrain = ['R..#..', '.#.S.M', '...#..', '#.M#..', 'S...#.', '...S.M']
const width = terrain[0].length
const express = ref(false)
const capacity = computed(() => (express.value ? 6 : 8))
const moves = ref(0)
const normalRecord = useArcadeRecord('courier-postal')
const expressRecord = useArcadeRecord('courier-express')
const board = ref<HTMLElement>()
const postcard = ref(false)
const series = ref(0)
const lastDelivery = ref(-50)
const bonus = ref(0)
const sheet = ref(0)
const layouts = [
  terrain,
  ['R..#..', '.#..SM', '..S#..', '#M.#..', '...S#.', '....M.'],
  ['R..#..', '.#..S.', '...#M.', '.MS#..', '.#..#S', '...M..'],
]
const stationLabels = ['Jura', 'Nectaris', 'Imbrium']
const tiles = computed(() => layouts[sheet.value].flatMap((row) => [...row]))
const stampNames = computed(() =>
  Object.fromEntries(
    tiles.value
      .flatMap((tile, i) => (tile === 'M' ? [i] : []))
      .map((site, i) => [site, stationLabels[i]]),
  ),
)
const stations = 3
const souvenir = computed(() => [4, 13, 14][sheet.value])
const high = computed(
  () => (express.value ? expressRecord : normalRecord).best.value,
)
const direction = [
  { key: 'ArrowUp', glyph: '↑', dx: 0, dy: -1 },
  { key: 'ArrowLeft', glyph: '←', dx: -1, dy: 0 },
  { key: 'ArrowDown', glyph: '↓', dx: 0, dy: 1 },
  { key: 'ArrowRight', glyph: '→', dx: 1, dy: 0 },
]
const position = ref(tiles.value.indexOf('R'))
const energy = ref(capacity.value)
const delivered = ref<number[]>([])
const cleared = computed(() => delivered.value.length === stations)
const finished = computed(() => cleared.value || energy.value === 0)

function walkable(index: number) {
  if (
    index < 0 ||
    index >= tiles.value.length ||
    finished.value ||
    tiles.value[index] === '#'
  )
    return false
  const distance =
    Math.abs((index % width) - (position.value % width)) +
    Math.abs(Math.floor(index / width) - Math.floor(position.value / width))
  return distance === 1
}

function move(index: number) {
  if (!walkable(index)) return
  position.value = index
  moves.value++
  energy.value = tiles.value[index] === 'S' ? capacity.value : energy.value - 1
  if (express.value && index === souvenir.value) postcard.value = true
  if (tiles.value[index] === 'M' && !delivered.value.includes(index)) {
    series.value = moves.value - lastDelivery.value <= 5 ? series.value + 1 : 1
    lastDelivery.value = moves.value
    bonus.value += 50 * (series.value - 1)
    delivered.value.push(index)
  }
}

function step(dx: number, dy: number) {
  const x = (position.value % width) + dx
  const y = Math.floor(position.value / width) + dy
  if (x >= 0 && x < width && y >= 0 && y < terrain.length) move(y * width + x)
}

const points = computed(
  () =>
    delivered.value.length * 150 +
    bonus.value +
    (postcard.value ? 160 : 0) +
    (cleared.value
      ? 300 + Math.max(0, 40 - moves.value) * 8 + energy.value * 10
      : 0),
)
watch(finished, (done) => {
  if (done) (express.value ? expressRecord : normalRecord).record(points.value)
})
function reset() {
  sheet.value = express.value ? 1 + Math.floor(Math.random() * 2) : 0
  postcard.value = false
  series.value = 0
  lastDelivery.value = -50
  bonus.value = 0
  position.value = tiles.value.indexOf('R')
  energy.value = capacity.value
  moves.value = 0
  delivered.value = []
}

function keydown(event: KeyboardEvent) {
  if (
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.repeat ||
    finished.value
  )
    return
  const control = direction.find(({ key }) => key === event.key)
  if (!control) return
  event.preventDefault()
  step(control.dx, control.dy)
}

function tileName(tile: string, index: number) {
  const name =
    tile === '#'
      ? copy.value.crater
      : tile === 'S'
        ? copy.value.solar
        : tile === 'M'
          ? copy.value.station + ' ' + stampNames.value[index]
          : copy.value.terrain
  const location = `${Math.floor(index / width) + 1}, ${(index % width) + 1}`
  return index === position.value
    ? `${copy.value.rover} · ${name} (${location})`
    : `${name} (${location})`
}

function selectRoute(value: boolean) {
  if (express.value === value || (moves.value > 0 && !finished.value)) return
  express.value = value
  reset()
}
async function visit(index: number) {
  move(index)
  await nextTick()
  board.value?.focus({ preventScroll: true })
}
</script>

<template>
  <section class="lunar-courier">
    <div class="courier-story">
      <RouterLink to="/" class="pavilion-link"
        >←
        {{ locale.isPt ? 'Voltar ao salão' : 'Back to the hall' }}</RouterLink
      >
      <div class="courier-print" aria-hidden="true">
        <img src="/images/floor/lune.avif" alt="" width="320" height="240" />
      </div>
      <h1>{{ copy.title }}</h1>
      <p>{{ copy.intro }}</p>
      <p>{{ copy.rule }}</p>
      <p>{{ copy.controls }}</p>
      <RouterLink
        :to="{
          name: 'play',
          params: { manualId: 'space-1982', gameId: 'moonlander' },
        }"
        class="pavilion-link"
        >{{ copy.classic }}</RouterLink
      >
      <p>
        <a class="pavilion-link" href="/basic/correio-lunar.bas" download>{{
          copy.basic
        }}</a>
      </p>
    </div>

    <div
      ref="board"
      class="courier-cabinet"
      tabindex="0"
      :aria-label="copy.title"
      @keydown="keydown"
    >
      <div
        class="route-switch"
        role="group"
        :aria-label="locale.isPt ? 'Tipo de rota' : 'Route type'"
      >
        <button
          v-for="option in [false, true]"
          :key="String(option)"
          :aria-pressed="option === express"
          :disabled="moves > 0 && !finished"
          @click="selectRoute(option)"
        >
          {{
            option
              ? locale.isPt
                ? 'Expressa · 6'
                : 'Express · 6'
              : locale.isPt
                ? 'Postal · 8'
                : 'Postal · 8'
          }}
        </button>
      </div>
      <div class="courier-hud" role="status" aria-atomic="true">
        <span
          >{{ locale.isPt ? 'Pontos' : 'Score' }}
          <strong>{{ points }}</strong><b v-if="series > 1">
            ×{{ series }}</b
          ></span
        >
        <span
          >{{ copy.energy }} <strong>{{ energy }}/{{ capacity }}</strong></span
        >
        <span
          >{{ copy.delivered }}
          <strong>{{ delivered.length }}/{{ stations }}</strong></span
        >
        <span
          >{{ locale.isPt ? 'Passos' : 'Steps' }}
          <strong>{{ moves }}</strong></span
        >
      </div>
      <div class="courier-board">
        <button
          v-for="(tile, index) in tiles"
          :key="index"
          type="button"
          class="courier-tile"
          :class="{
            crater: tile === '#',
            solar: tile === 'S',
            station: tile === 'M',
            rover: position === index,
            delivered: delivered.includes(index),
          }"
          :aria-label="tileName(tile, index)"
          :disabled="!walkable(index)"
          @click="visit(index)"
        >
          <svg
            v-if="
              position === index ||
              ['#', 'S', 'M'].includes(tile) ||
              (express && index === souvenir && !postcard)
            "
            aria-hidden="true"
            viewBox="0 0 32 32"
          >
            <g
              v-if="position === index"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M4 19h3l3-7h11l3 4h4v5H4zM15 12l-1-5 7-3M9 15h8" />
              <circle cx="9" cy="23" r="3" />
              <circle cx="23" cy="23" r="3" />
            </g>
            <path
              v-else-if="express && index === souvenir && !postcard"
              d="M16 3l4 8 9 2-6 7 1 9-8-4-8 4 1-9-6-7 9-2Z"
              fill="#fac78f"
            />
            <path
              v-else-if="tile === 'S'"
              d="m6 7 17-2 4 14-18 2Zm3 5 15-2m-9-4 4 14m-3 1 1 5m-6 1 11-1"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
            />
            <path
              v-else-if="tile === 'M' && delivered.includes(index)"
              d="m6 17 7 7 14-16"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
            />
            <path
              v-else-if="tile === 'M'"
              d="M4 9h24v15H4Zm1 1 11 8 11-8"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            />
            <g v-else fill="none" stroke="#526759">
              <ellipse cx="15" cy="17" rx="11" ry="7" />
              <path d="M6 16q6-8 16-2" />
            </g>
          </svg>
        </button>
      </div>
      <ul class="postal-stamps" :aria-label="copy.delivered">
        <li
          v-for="(name, index) in stampNames"
          :key="name"
          :class="{ stamped: delivered.includes(Number(index)) }"
        >
          <span aria-hidden="true">{{
            delivered.includes(Number(index)) ? '✓ ' : ''
          }}</span
          >{{ name }}
        </li>
      </ul>
      <p v-if="express" class="courier-record">
        {{
          locale.isPt
            ? 'O cartão-postal dourado vale 160 pontos. Entregas em até cinco passos formam combos.'
            : 'The gold postcard earns 160 points. Chain deliveries within five steps for a combo.'
        }}
      </p>
      <p v-if="high" class="courier-record">
        {{ locale.isPt ? 'Recorde da rota' : 'Route record' }} · {{ high }}
      </p>
      <p v-if="finished" class="courier-result" role="status">
        {{ cleared ? copy.won : copy.lost }}
      </p>
      <div class="courier-controls">
        <button
          v-for="(control, index) in direction"
          :key="control.key"
          type="button"
          :disabled="finished"
          :aria-label="copy.directions[index]"
          @click="step(control.dx, control.dy)"
        >
          {{ control.glyph }}
        </button>
        <button type="button" class="courier-reset" @click="reset">
          {{ copy.restart }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.courier-print {
  width: min(100%, 20rem);
  height: clamp(7rem, 13vw, 11rem);
  margin-block: 0.5rem 0.9rem;
  overflow: hidden;
  border: 3px double #af936c;
}
.courier-print img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 42%;
}
.route-switch {
  display: flex;
  gap: 0.45rem;
  flex-wrap: wrap;
  margin-bottom: 0.65rem;
}
.route-switch button {
  min-height: 44px;
  padding-inline: 0.7rem;
  border: 1px solid #9b9e80;
}
.route-switch button[aria-pressed='true'] {
  background: #f2d49d;
  color: #1b332a;
}
.route-switch button:disabled:not([aria-pressed='true']) {
  opacity: 0.58;
}
.postal-stamps {
  display: flex;
  gap: 0.3rem 0.55rem;
  flex-wrap: wrap;
  margin-block: 0.65rem;
  font: 500 0.86rem var(--arcade-text);
}
.postal-stamps li {
  padding: 0.25rem 0.55rem;
  border: 1px dashed #a99b7a;
  color: #ded8bd;
}
.postal-stamps .stamped {
  color: #17352d;
  background: #bbd4bc;
  border-color: #759c83;
}
.courier-record {
  font-size: 0.93rem;
  color: #f6d49d;
}
.courier-tile svg {
  width: 62%;
  height: 62%;
  margin: auto;
}
.courier-cabinet:focus-visible {
  outline: 2px solid #f5d79a;
  outline-offset: 2px;
}
.lunar-courier {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 29rem);
  gap: clamp(1.5rem, 7vw, 5rem);
  padding: clamp(1rem, 6vw, 5rem) clamp(1rem, 4vw, 3.5rem);
  font-family: var(--arcade-text);
}
.courier-story h1 {
  margin-block: 0.8rem 1.15rem;
  color: var(--brass);
  font: 600 clamp(3rem, 6vw, 5rem)/0.98 var(--arcade-display);
}
.courier-story p {
  max-width: 40ch;
  margin-bottom: 0.95rem;
  color: var(--parchment-muted);
}
.courier-cabinet {
  align-self: start;
  padding: clamp(0.65rem, 2vw, 1.4rem);
  background: #243c36;
  border: 1px solid var(--filigree);
}
.courier-hud {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.25rem 0.8rem;
  margin-bottom: 0.7rem;
}
.courier-hud strong {
  color: var(--brass);
  font-variant-numeric: tabular-nums;
}
.courier-board {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0.2rem;
  padding: 0.3rem;
  background: #101f1d;
}
.courier-tile {
  aspect-ratio: 1;
  min-width: 0;
  background: #35423b;
  color: var(--paper);
  font-size: clamp(1rem, 4vw, 2rem);
}
.courier-tile:not(:disabled) {
  box-shadow: inset 0 0 0 1px #8c9b76;
}
.courier-tile:not(:disabled):hover {
  box-shadow: inset 0 0 0 2px var(--brass);
}
.courier-tile.crater {
  background: #1a2926;
}
.courier-tile.solar {
  background: #263d58;
  color: #d4e1f3;
}
.courier-tile.station {
  color: #ffd895;
  background: #634037;
}
.courier-tile.delivered {
  color: #ace3ac;
}
.courier-tile.rover {
  color: var(--petrol);
  background: var(--brass);
}
.courier-result {
  margin-top: 0.8rem;
}
.courier-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 0.8rem;
}
.courier-controls button {
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding-inline: 0.5rem;
  border: 1px solid var(--filigree);
}
.courier-controls button:hover:not(:disabled) {
  background: var(--petrol);
}
.courier-controls button:disabled {
  opacity: 0.45;
}
.courier-reset {
  margin-inline-start: auto;
}
@media (max-width: 720px) {
  .lunar-courier {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
    padding-top: 0.65rem;
  }
  .courier-story {
    display: flow-root;
  }
  .courier-print {
    float: right;
    width: 4.8rem;
    height: 5.2rem;
    margin-left: 0.6rem;
  }
  .courier-story h1 {
    font-size: clamp(2.5rem, 10vw, 4rem);
    margin-block: 0.35rem;
  }
  .courier-story p {
    margin-block-end: 0.45rem;
  }
  .courier-story .pavilion-link {
    min-height: 44px;
  }
}
</style>
