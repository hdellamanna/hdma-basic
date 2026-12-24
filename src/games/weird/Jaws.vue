<script setup lang="ts">
import '../tile-map.css'
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useLocaleStore } from '../../stores/locale'
import { useAudio } from '../../composables/useAudio'
import CrtFrame from '../../components/CrtFrame.vue'

const router = useRouter()
const locale = useLocaleStore()
const { sfx } = useAudio()

const GRID = [
  'DDDDDDDDDD',
  'D........D',
  'D..D.DD..D',
  'D........D',
  'DD.D.DD.DD',
  'D........D',
  'D..D.D...D',
  'D........D',
  'D.DD.DD..D',
  'DDDDDDDDDD',
]
const W = 10, H = 10
const player = ref({ x: 1, y: 1 })
const hunter = ref({ x: 8, y: 8 })
const people = ref<{ x: number; y: number; eaten: boolean }[]>([])
const score = ref(0)
const moves = ref(0)
const status = ref<'playing' | 'won' | 'lost'>('playing')
const letters = ['a', 'z', 'n', 'm'] as const
type Letter = typeof letters[number]
const keys = ref<Letter[]>([...letters])
const directions = [{ dx: 0, dy: -1 }, { dx: -1, dy: 0 }, { dx: 0, dy: 1 }, { dx: 1, dy: 0 }]

function start() {
  player.value = { x: 1, y: 1 }
  hunter.value = { x: 8, y: 8 }
  score.value = 0
  moves.value = 0
  people.value = []
  const water = GRID.flatMap((row, y) => Array.from(row, (tile, x) => ({ tile, x, y })))
    .filter(({ tile, x, y }) => tile === '.'
      && (x !== player.value.x || y !== player.value.y)
      && (x !== hunter.value.x || y !== hunter.value.y))
  for (let i = 0; i < 5; i++) {
    const [{ x, y }] = water.splice(Math.floor(Math.random() * water.length), 1)
    people.value.push({ x, y, eaten: false })
  }
  keys.value = [...letters]
  status.value = 'playing'
}

function shuffleKeys() {
  const arr = [...keys.value]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  if (arr.every((key, i) => key === keys.value[i])) arr.push(arr.shift()!)
  keys.value = arr
}

function move(key: Letter) {
  if (status.value !== 'playing' || !people.value.length) return
  const d = directions[keys.value.indexOf(key)]
  const nx = player.value.x + d.dx
  const ny = player.value.y + d.dy
  if (nx < 1 || nx > W - 2 || ny < 1 || ny > H - 2) return
  if (GRID[ny][nx] === 'D') return
  player.value = { x: nx, y: ny }
  moves.value++
  // Eat person
  const person = people.value.find((p) => p.x === nx && p.y === ny && !p.eaten)
  if (person) {
    person.eaten = true
    score.value++
    sfx.coin()
    shuffleKeys()
  }
  // Move hunter
  if (Math.random() < 0.5) {
    const hdx = Math.sign(player.value.x - hunter.value.x)
    const hdy = Math.sign(player.value.y - hunter.value.y)
    if (Math.random() < 0.5 && hdx !== 0) {
      const hx = hunter.value.x + hdx
      if (GRID[hunter.value.y][hx] !== 'D') hunter.value.x = hx
    } else if (hdy !== 0) {
      const hy = hunter.value.y + hdy
      if (GRID[hy][hunter.value.x] !== 'D') hunter.value.y = hy
    }
  }
  if (hunter.value.x === player.value.x && hunter.value.y === player.value.y) {
    status.value = 'lost'
    sfx.lose()
  } else if (people.value.every((p) => p.eaten)) {
    status.value = 'won'
    sfx.win()
  }
}

function onKey(e: KeyboardEvent) {
  const k = e.key.toLowerCase()
  if (!e.defaultPrevented && !e.altKey && !e.ctrlKey && !e.metaKey && letters.includes(k as Letter)) move(k as Letter)
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))

function onQuit() { router.push('/') }
</script>

<template>
  <CrtFrame
    :score="score"
    :status="status"
    :title="locale.current === 'pt-BR' ? 'JAWS' : 'JAWS'"
    @restart="start"
    @quit="onQuit"
  >
    <div v-if="people.length === 0" class="text-center py-6">
      <p class="text-ink-muted text-sm mb-2">
        {{ locale.current === 'pt-BR' ? 'Você é o tubarão (J). Alcance cinco banhistas (P) e evite o caçador (H).' : 'You are the shark (J). Reach five swimmers (P) and avoid the hunter (H).' }}
      </p>
      <p class="text-cyan text-xs mb-4">{{ locale.current === 'pt-BR' ? 'As teclas mudam a cada captura.' : 'The keys change after every catch.' }}</p>
      <button class="arcade-btn arcade-btn-amber" @click="start">▶ START</button>
    </div>
    <div v-else class="space-y-2">
      <p class="text-xs flex items-center justify-between">
        <span class="text-cyan">{{ locale.current === 'pt-BR' ? 'CAPTURAS' : 'CAUGHT' }} <span class="text-amber">{{ score }}</span>/5</span>
        <span class="text-ink-dim">↑ {{ keys[0].toUpperCase() }} · ← {{ keys[1].toUpperCase() }} · ↓ {{ keys[2].toUpperCase() }} · → {{ keys[3].toUpperCase() }}</span>
      </p>
      <div class="game-tile-map bg-void-deep p-1 border border-surface-600" :style="{ '--columns': W }">
        <template v-for="(row, y) in GRID" :key="`r-${y}`">
          <div
            v-for="(cell, x) in row"
            :key="`c-${y}-${x}`"
            class="game-map-cell border border-surface-700"
          >
            <span v-if="player.x === x && player.y === y" class="phosphor font-bold">J</span>
            <span v-else-if="hunter.x === x && hunter.y === y" class="danger-phosphor font-bold">H</span>
            <span v-else-if="cell === 'D'" class="text-ink-dim">#</span>
            <span v-else-if="people.some((p) => p.x === x && p.y === y && !p.eaten)" class="amber-phosphor">P</span>
          </div>
        </template>
      </div>
      <div v-if="status === 'playing'" class="grid grid-cols-4 gap-1">
        <button v-for="letter in letters" :key="letter" class="arcade-btn-ghost border border-surface-600 py-2" @click="move(letter)">{{ letter.toUpperCase() }}</button>
      </div>
      <p class="text-ink-dim text-xs">{{ locale.current === 'pt-BR' ? 'As teclas mudam a cada captura.' : 'The keys change after every catch.' }}</p>
      <p v-if="status === 'won'" class="amber-phosphor text-shadow-neon font-display text-center">★ {{ locale.current === 'pt-BR' ? 'BARRIGA CHEIA' : 'FULL BELLY' }} ★</p>
      <p v-else-if="status === 'lost'" class="danger-phosphor text-shadow-neon font-display text-center">✕ {{ locale.current === 'pt-BR' ? 'CAPTURADO' : 'CAUGHT' }} ✕</p>
    </div>
  </CrtFrame>
</template>
