<script setup lang="ts">
const edition = defineProps<{ remastered?: boolean }>()
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useLocaleStore } from '../../stores/locale'
import { useAudio } from '../../composables/useAudio'
import { useRoundTimer } from '../../composables/useRoundTimer'
import { useTableChallenge } from './useTableChallenge'
import CrtFrame from '../../components/CrtFrame.vue'

const router = useRouter()
const locale = useLocaleStore()
const { sfx } = useAudio()
const challengeNames = [['Escada', 'Staircase'], ['Corredores', 'Corridors'], ['Moldura', 'Frame']]
const challenge = useTableChallenge('gustavus', challengeNames.length)
const { index: challengeIndex, moves: challengeMoves, best, result: challengeResult } = challenge

const SIZE = 5 // 5x5 grid of dots = 4x4 boxes
const horiz = ref<boolean[][]>([])
const vert = ref<boolean[][]>([])
const boxes = ref<string[][]>([])
const turn = ref<'P' | 'A'>('P')
const scores = ref({ P: 0, A: 0 })
const status = ref<'playing' | 'won' | 'lost'>('playing')
const { schedule, cancel } = useRoundTimer()

function start() {
  if (edition.remastered) challenge.begin()
  cancel()
  horiz.value = Array(SIZE).fill(null).map(() => Array(SIZE - 1).fill(false))
  vert.value = Array(SIZE - 1).fill(null).map(() => Array(SIZE).fill(false))
  boxes.value = Array(SIZE - 1).fill(null).map(() => Array(SIZE - 1).fill(null))
  if (edition.remastered) {
    for (let i = 0; i < SIZE - 1; i++) {
      if (challengeIndex.value === 0) {
        horiz.value[i][i] = true
        vert.value[i][SIZE - 1 - i] = true
      } else if (challengeIndex.value === 1) {
        vert.value[i][1] = true
        vert.value[i][3] = true
        horiz.value[2][i] = true
      } else {
        horiz.value[0][i] = true
        horiz.value[SIZE - 1][i] = true
        vert.value[i][0] = true
        vert.value[i][SIZE - 1] = true
      }
    }
  }
  scores.value = { P: 0, A: 0 }
  turn.value = 'P'
  status.value = 'playing'
  sfx.start()
}

function getBox(r: number, c: number) {
  // returns 'P' or 'A' if completed, null if not
  if (r < 0 || r >= SIZE - 1 || c < 0 || c >= SIZE - 1) return null
  if (boxes.value[r][c]) return boxes.value[r][c]
  return null
}

function placeH(r: number, c: number) {
  if (status.value !== 'playing') return
  if (horiz.value[r][c]) return
  if (turn.value !== 'P') return
  if (edition.remastered) challengeMoves.value++
  horiz.value[r][c] = true
  sfx.tick()
  if (!finish() && status.value === 'playing') {
    turn.value = 'A'
    schedule(aiMove, 300)
  }
}

function placeV(r: number, c: number) {
  if (status.value !== 'playing') return
  if (vert.value[r][c]) return
  if (turn.value !== 'P') return
  if (edition.remastered) challengeMoves.value++
  vert.value[r][c] = true
  sfx.tick()
  if (!finish() && status.value === 'playing') {
    turn.value = 'A'
    schedule(aiMove, 300)
  }
}

function finish() {
  let made = false
  for (let r = 0; r < SIZE - 1; r++) {
    for (let c = 0; c < SIZE - 1; c++) {
      if (!boxes.value[r][c] && horiz.value[r][c] && horiz.value[r + 1][c] && vert.value[r][c] && vert.value[r][c + 1]) {
        boxes.value[r][c] = turn.value
        scores.value[turn.value as keyof typeof scores.value]++
        made = true
        sfx.coin()
      }
    }
  }
  // Check game over
  const totalBoxes = (SIZE - 1) * (SIZE - 1)
  if (scores.value.P + scores.value.A >= totalBoxes) {
    status.value = scores.value.P > scores.value.A ? 'won' : 'lost'
    if (edition.remastered) challenge.finish(scores.value.P * 25)
    if (status.value === 'won') sfx.win(); else sfx.lose()
  }
  return made
}

function aiMove() {
  if (status.value !== 'playing' || turn.value !== 'A') return
  const options: { r: number; c: number; dir: 'h' | 'v' }[] = []
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE - 1; c++) {
      if (!horiz.value[r][c]) options.push({ r, c, dir: 'h' })
    }
  }
  for (let r = 0; r < SIZE - 1; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (!vert.value[r][c]) options.push({ r, c, dir: 'v' })
    }
  }
  if (options.length === 0) return
  function wouldCloseBox(r: number, c: number) {
    if (r < 0 || r >= SIZE - 1 || c < 0 || c >= SIZE - 1 || boxes.value[r][c]) return false
    return [
      horiz.value[r][c], horiz.value[r + 1][c],
      vert.value[r][c], vert.value[r][c + 1],
    ].filter(Boolean).length === 3
  }
  const scoring = options.filter(({ dir, r, c }) => {
    const adjacent = dir === 'h' ? [r - 1, c] : [r, c - 1]
    return wouldCloseBox(r, c) || wouldCloseBox(adjacent[0], adjacent[1])
  })
  const choices = scoring.length ? scoring : options
  const choice = choices[Math.floor(Math.random() * choices.length)]
  if (choice.dir === 'h') horiz.value[choice.r][choice.c] = true
  else vert.value[choice.r][choice.c] = true
  const made = finish()
  if (status.value !== 'playing') return
  if (made) schedule(aiMove, 300)
  else turn.value = 'P'
}

function onQuit() { router.push('/') }

const totalBoxes = (SIZE - 1) * (SIZE - 1)
</script>

<template>
  <CrtFrame
    :status="status"
    title="GUSTAVUS"
    @restart="start"
    @quit="onQuit"
  >
    <div v-if="horiz.length === 0" class="text-center py-6">
      <p class="text-ink-muted text-sm mb-4">
        {{ locale.current === 'pt-BR' ? 'Feche quadrados para pontuar e jogar de novo. Você é P e o adversário é A.' : 'Close boxes to score and play again. You are P and your opponent is A.' }}
      </p>
      <button class="arcade-btn arcade-btn-amber" @click="start">▶ START</button>
    </div>
    <div v-else class="space-y-2">
      <div v-if="edition.remastered" class="rounded-lg border border-cyan/40 bg-surface-800 p-3">
        <strong class="text-cyan">{{ challengeNames[challengeIndex][locale.isPt ? 0 : 1] }}</strong>
        <p class="text-xs text-ink-muted">{{ locale.isPt ? 'Jogadas' : 'Moves' }} {{ challengeMoves }} · {{ locale.isPt ? 'Recorde' : 'Best' }} {{ best }}<span v-if="challengeResult !== null"> · {{ locale.isPt ? 'Pontos' : 'Points' }} {{ challengeResult }}</span></p>
      </div>
      <p class="text-xs flex items-center justify-between">
        <span class="cyan-phosphor">P <span class="text-amber">{{ scores.P }}</span></span>
        <span class="text-ink-muted">/ {{ totalBoxes }}</span>
        <span class="magenta-phosphor">A <span class="text-amber">{{ scores.A }}</span></span>
      </p>
      <div class="relative bg-void-deep border border-surface-600 mx-auto p-2" style="max-width: 360px;">
        <svg viewBox="0 0 200 200" class="w-full h-auto" :class="{ 'salon-lines': edition.remastered }">
          <!-- Dots -->
          <g fill="#39ff14">
            <template v-for="r in SIZE" :key="`dr-${r}`">
              <circle
                v-for="c in SIZE"
                :key="`d-${r}-${c}`"
                :cx="20 + (c - 1) * 40"
                :cy="20 + (r - 1) * 40"
                r="2"
              />
            </template>
          </g>
          <!-- Boxes -->
          <template v-for="(row, r) in boxes" :key="`br-${r}`">
            <g v-for="(owner, c) in row" :key="`b-${r}-${c}`">
              <rect
                v-if="owner"
                :x="20 + c * 40"
                :y="20 + r * 40"
                width="40"
                height="40"
                :fill="owner === 'P' ? '#00f0ff' : '#ff00ff'"
                opacity="0.4"
              />
              <text
                v-if="owner"
                :x="40 + c * 40"
                :y="45 + r * 40"
                text-anchor="middle"
                :fill="owner === 'P' ? '#00f0ff' : '#ff00ff'"
                font-family="monospace"
                font-size="14"
                font-weight="bold"
              >{{ owner }}</text>
            </g>
          </template>
          <!-- Horizontal lines (clickable) -->
          <g v-for="(row, r) in horiz" :key="`hr-${r}`">
            <rect
              v-for="(used, c) in row"
              :key="`h-${r}-${c}`"
              :x="20 + c * 40 + 4"
              :y="20 + r * 40 - 2"
              width="32"
              height="4"
              :fill="used ? '#ffb000' : 'transparent'"
              class="cursor-pointer hover:fill-amber/30" :stroke="edition.remastered ? 'transparent' : undefined" :stroke-width="edition.remastered ? 12 : undefined"
              role="button" :tabindex="used ? -1 : 0" :aria-disabled="used" :aria-label="'H ' + (r+1) + ',' + (c+1)"
              @keydown.enter.prevent="placeH(r,c)" @keydown.space.prevent="placeH(r,c)"
              @click="placeH(r, c)"
            />
          </g>
          <!-- Vertical lines (clickable) -->
          <g v-for="(row, r) in vert" :key="`vr-${r}`">
            <rect
              v-for="(used, c) in row"
              :key="`v-${r}-${c}`"
              :x="20 + c * 40 - 2"
              :y="20 + r * 40 + 4"
              width="4"
              height="32"
              :fill="used ? '#ffb000' : 'transparent'"
              class="cursor-pointer hover:fill-amber/30" :stroke="edition.remastered ? 'transparent' : undefined" :stroke-width="edition.remastered ? 12 : undefined"
              role="button" :tabindex="used ? -1 : 0" :aria-disabled="used" :aria-label="'V ' + (r+1) + ',' + (c+1)"
              @keydown.enter.prevent="placeV(r,c)" @keydown.space.prevent="placeV(r,c)"
              @click="placeV(r, c)"
            />
          </g>
        </svg>
      </div>
      <p v-if="status === 'won'" class="amber-phosphor text-shadow-neon font-display text-center">{{ locale.isPt ? '★ VENCEU ★' : '★ YOU WIN ★' }}</p>
      <p v-else-if="status === 'lost'" class="danger-phosphor text-shadow-neon font-display text-center">{{ locale.isPt ? '✕ PERDEU ✕' : '✕ YOU LOST ✕' }}</p>
    </div>
  </CrtFrame>
</template>

<style scoped>
.salon-lines { background:radial-gradient(ellipse at top,#354437,#142825); border-radius:.5rem; }
.salon-lines [role="button"][aria-disabled="false"] { fill:#51665c; }
.salon-lines [role="button"][aria-disabled="false"]:hover,.salon-lines [role="button"]:focus-visible { fill:#95d8c9; outline:none; }
</style>
