<script setup lang="ts">
const edition = defineProps<{ remastered?: boolean }>()
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useLocaleStore } from '../../stores/locale'
import { useAudio } from '../../composables/useAudio'
import { useRoundTimer } from '../../composables/useRoundTimer'
import { useBoardFocus } from './useBoardFocus'
import { useTableChallenge } from './useTableChallenge'
import CrtFrame from '../../components/CrtFrame.vue'

const router = useRouter()
const locale = useLocaleStore()
const { sfx } = useAudio()
const challengeNames = [['Salto em cadeia', 'Chain jump'], ['Corrida à coroa', 'Crown race'], ['Duelo de damas', 'King duel']]
const challenge = useTableChallenge('damas', challengeNames.length)
const { index: challengeIndex, moves: challengeMoves, best, result: challengeResult } = challenge

type Piece = { color: 'r' | 'b' | 'R' | 'B' | null } // r/b normal, R/B king
const board = ref<Piece[][]>([])
const turn = ref<'r' | 'b'>('r')
const selected = ref<{ r: number; c: number } | null>(null)
const continuingJump = ref(false)
const validMoves = ref<{ r: number; c: number; jump?: { r: number; c: number } }[]>([])
const log = ref<string[]>([])
const status = ref<'playing' | 'won' | 'lost'>('playing')
const { schedule, cancel } = useRoundTimer()

function initBoard() {
  board.value = Array(8).fill(null).map(() => Array(8).fill(null))
  if (edition.remastered) {
    const setups: [number, number, 'r' | 'b' | 'R' | 'B'][][] = [
      [[5, 0, 'R'], [6, 3, 'r'], [4, 1, 'b'], [2, 3, 'b']],
      [[2, 1, 'r'], [5, 4, 'r'], [6, 7, 'b'], [3, 6, 'b']],
      [[6, 1, 'R'], [5, 6, 'r'], [1, 2, 'B'], [2, 5, 'b']],
    ]
    for (const [row, col, color] of setups[challengeIndex.value]) board.value[row][col] = { color }
    return
  }
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 8; c++) {
      if ((r + c) % 2 === 1) board.value[r][c] = { color: 'b' }
    }
  }
  for (let r = 5; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if ((r + c) % 2 === 1) board.value[r][c] = { color: 'r' }
    }
  }
}

const { focusIndex, navigate } = useBoardFocus()
function describe(piece: Piece) {
  const colour = piece.color.toLowerCase() === 'r' ? (locale.isPt ? 'vermelha' : 'red') : (locale.isPt ? 'preta' : 'black')
  const king = piece.color === piece.color.toUpperCase()
  return colour + ' · ' + (king ? (locale.isPt ? 'dama' : 'king') : (locale.isPt ? 'peça' : 'man'))
}
function squareLabel(r: number, c: number, piece: Piece | null) {
  const destination = validMoves.value.some(move => move.r === r && move.c === c)
  const occupancy = piece ? describe(piece) : (locale.isPt ? 'vazia' : 'empty')
  return String.fromCharCode(65 + c) + (8 - r) + ' · ' + occupancy
    + (destination ? (locale.isPt ? ' · destino possível' : ' · available move') : '')
}

function start() {
  if (edition.remastered) challenge.begin()
  focusIndex.value = 40
  cancel()
  initBoard()
  continuingJump.value = false
  turn.value = 'r'
  if (edition.remastered) {
    const { from } = availableMoves()[0]
    focusIndex.value = from.r * 8 + from.c
  }
  selected.value = null
  validMoves.value = []
  log.value = [locale.current === 'pt-BR' ? 'Vermelho começa.' : 'Red starts.']
  status.value = 'playing'
}

function getMoves(r: number, c: number) {
  const piece = board.value[r][c]
  if (!piece || piece.color.toLowerCase() !== turn.value) return []
  const moves: typeof validMoves.value = []
  const dirs = piece.color === piece.color.toUpperCase()
    ? [[-1, -1], [-1, 1], [1, -1], [1, 1]]
    : turn.value === 'r' ? [[-1, -1], [-1, 1]] : [[1, -1], [1, 1]]
  for (const [dr, dc] of dirs) {
    const nr = r + dr, nc = c + dc
    if (nr < 0 || nr >= 8 || nc < 0 || nc >= 8) continue
    if (!board.value[nr][nc]) {
      moves.push({ r: nr, c: nc })
    } else {
      const jr = nr + dr, jc = nc + dc
      if (jr >= 0 && jr < 8 && jc >= 0 && jc < 8 && !board.value[jr][jc]) {
        const jp = board.value[nr][nc]
        if (jp && jp.color.toLowerCase() !== turn.value) {
          moves.push({ r: jr, c: jc, jump: { r: nr, c: nc } })
        }
      }
    }
  }
  return moves
}

function select(r: number, c: number) {
  if (status.value !== 'playing' || turn.value !== 'r') return
  const p = board.value[r][c]
  if (p && p.color.toLowerCase() === turn.value) {
    if (continuingJump.value) return
    selected.value = { r, c }
    validMoves.value = availableMoves().filter(({ from }) => from.r === r && from.c === c).map(({ mv }) => mv)
    sfx.select()
  } else if (selected.value) {
    const mv = validMoves.value.find((m) => m.r === r && m.c === c)
    if (mv) {
      move(mv)
    }
  }
}

function move(mv: { r: number; c: number; jump?: { r: number; c: number } }) {
  if (!selected.value) return
  if (edition.remastered && turn.value === 'r') challengeMoves.value++
  const { r, c } = selected.value
  const piece = board.value[r][c]!
  board.value[r][c] = null
  board.value[mv.r][mv.c] = piece
  if (mv.jump) {
    board.value[mv.jump.r][mv.jump.c] = null
    sfx.hit()
  } else sfx.tick()
  // King promotion
  if (piece.color === 'r' && mv.r === 0) board.value[mv.r][mv.c] = { color: 'R' }
  if (piece.color === 'b' && mv.r === 7) board.value[mv.r][mv.c] = { color: 'B' }
  const promoted = board.value[mv.r][mv.c]!.color !== piece.color
  const jumps = mv.jump && !promoted ? getMoves(mv.r, mv.c).filter(next => next.jump) : []
  continuingJump.value = jumps.length > 0
  if (continuingJump.value) {
    selected.value = { r: mv.r, c: mv.c }
    validMoves.value = jumps
    if (turn.value === 'b') schedule(() => move(jumps[Math.floor(Math.random() * jumps.length)]), 500)
    return
  }
  selected.value = null
  validMoves.value = []
  // Check win
  const redCount = board.value.flat().filter((p) => p && p.color.toLowerCase() === 'r').length
  const blackCount = board.value.flat().filter((p) => p && p.color.toLowerCase() === 'b').length
  if (redCount === 0) { endGame(false); return }
  if (blackCount === 0) { endGame(true); return }
  // AI: simple move for black
  turn.value = turn.value === 'r' ? 'b' : 'r'
  const nextMoves = availableMoves()
  if (nextMoves.length === 0) {
    endGame(turn.value === 'b')
  } else if (turn.value === 'b') {
    schedule(() => aiMove(nextMoves), 500)
  }
}

function endGame(won: boolean) {
  status.value = won ? 'won' : 'lost'
  if (edition.remastered) challenge.finish(won ? Math.max(50, 300 - challengeMoves.value * 5) : 0)
  if (won) sfx.win()
  else sfx.lose()
}

function availableMoves() {
  const allMoves: { from: { r: number; c: number }; mv: { r: number; c: number; jump?: { r: number; c: number } } }[] = []
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const mvs = getMoves(r, c)
      for (const m of mvs) allMoves.push({ from: { r, c }, mv: m })
    }
  }
  const captures = allMoves.filter(({ mv }) => mv.jump)
  return captures.length ? captures : allMoves
}

function aiMove(allMoves: ReturnType<typeof availableMoves>) {
  if (status.value !== 'playing' || turn.value !== 'b') return
  const choice = allMoves[Math.floor(Math.random() * allMoves.length)]
  selected.value = choice.from
  validMoves.value = getMoves(choice.from.r, choice.from.c)
  move(choice.mv)
}

function onKey(e: KeyboardEvent) {
  if (status.value !== 'playing') return
  if (e.key === 'Escape' && !continuingJump.value) {
    selected.value = null
    validMoves.value = []
  }
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))

function onQuit() { router.push('/') }
</script>

<template>
  <CrtFrame
    :status="status"
    title="DAMAS"
    @restart="start"
    @quit="onQuit"
  >
    <div v-if="board.length === 0" class="text-center py-6">
      <p class="text-ink-muted text-sm mb-4">
        {{ locale.current === 'pt-BR' ? 'Você é vermelho. Clique para selecionar, depois no destino. Capturas são obrigatórias.' : 'You are red. Click to select, then destination. Captures are mandatory.' }}
      </p>
      <button class="arcade-btn arcade-btn-amber" @click="start">▶ START</button>
    </div>
    <div v-else class="space-y-2">
      <div v-if="edition.remastered" class="rounded-lg border border-cyan/40 bg-surface-800 p-3">
        <strong class="text-cyan">{{ challengeNames[challengeIndex][locale.isPt ? 0 : 1] }}</strong>
        <p class="text-xs text-ink-muted">{{ locale.isPt ? 'Jogadas' : 'Moves' }} {{ challengeMoves }} · {{ locale.isPt ? 'Recorde' : 'Best' }} {{ best }}<span v-if="challengeResult !== null"> · {{ locale.isPt ? 'Pontos' : 'Points' }} {{ challengeResult }}</span></p>
      </div>
      <p class="text-xs text-amber">{{ locale.isPt ? 'VEZ:' : 'TURN:' }} <span :class="turn === 'r' ? 'text-danger' : 'text-ink'">{{ turn === 'r' ? (locale.current === 'pt-BR' ? 'VERMELHO' : 'RED') : (locale.current === 'pt-BR' ? 'PRETO' : 'BLACK') }}</span></p>
      <div :class="{ 'salon-board': edition.remastered }" class="grid grid-cols-8 gap-0 bg-void-deep border border-surface-600 mx-auto" style="width: 100%; max-width: 30rem;" @keydown="navigate" role="group" :aria-label="locale.isPt ? 'Tabuleiro, use as setas para navegar' : 'Board, use arrow keys to navigate'">
        <template v-for="(row, r) in board" :key="`r-${r}`">
          <button type="button"
            :aria-label="squareLabel(r, c, piece)"
            :aria-pressed="selected?.r === r && selected?.c === c"
            :tabindex="focusIndex === r * 8 + c ? 0 : -1"
            @focus="focusIndex = r * 8 + c"
            v-for="(piece, c) in row"
            :key="`c-${r}-${c}`"
            class="aspect-square min-w-0 p-0 grid place-items-center cursor-pointer focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber"
            :class="[
              (r + c) % 2 === 0 ? 'bg-surface-700' : 'bg-void-deep',
              selected?.r === r && selected?.c === c ? 'ring-2 ring-amber' : '',
              validMoves.some((m) => m.r === r && m.c === c) ? 'ring-2 ring-cyan' : '',
            ]"
            @click="select(r, c)"
          >
            <span
              v-if="piece"
              class="w-3/4 h-3/4 rounded-full border-2 font-display text-xs grid place-items-center"
              :class="piece.color.toLowerCase() === 'r' ? 'bg-danger border-amber text-amber' : 'bg-surface-800 border-ink text-ink'"
            >{{ piece.color === piece.color.toUpperCase() ? '★' : '' }}</span>
          </button>
        </template>
      </div>
      <p v-if="status === 'won'" class="amber-phosphor text-shadow-neon font-display text-center">{{ locale.isPt ? '★ VOCÊ VENCEU ★' : '★ YOU WIN ★' }}</p>
      <p v-else-if="status === 'lost'" class="danger-phosphor text-shadow-neon font-display text-center">{{ locale.isPt ? '✕ DERROTADO ✕' : '✕ DEFEAT ✕' }}</p>
    </div>
  </CrtFrame>
</template>

<style scoped>
.salon-board { border:6px solid #806b49; border-radius:.45rem; overflow:hidden; box-shadow:0 10px 25px #07100d55; }
.salon-board .bg-surface-700 { background:#435b50; }
.salon-board .bg-void-deep { background:#243a35; }
.salon-board button { position:relative; }
.salon-board button[aria-pressed="true"] { outline:3px solid #ffc875; outline-offset:-3px; }
.salon-board button.ring-cyan::after { content:''; position:absolute; bottom:8%; right:8%; width:16%; height:16%; background:#9df8e1; border-radius:50%; }
.salon-board button:focus-visible { outline:3px solid white; outline-offset:-3px; }
.salon-board .rounded-full { box-shadow:inset 0 -3px 0 #0006,inset 0 2px 0 #ffffff36,0 2px 3px #07100d99; }
</style>
