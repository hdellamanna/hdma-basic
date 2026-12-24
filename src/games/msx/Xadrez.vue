<script setup lang="ts">
const edition = defineProps<{ remastered?: boolean }>()
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useLocaleStore } from '../../stores/locale'
import { useAudio } from '../../composables/useAudio'
import { useRoundTimer } from '../../composables/useRoundTimer'
import { useBoardFocus } from './useBoardFocus'
import GameLog from '../../components/GameLog.vue'
import { useTableChallenge } from './useTableChallenge'
import CrtFrame from '../../components/CrtFrame.vue'

const router = useRouter()
const locale = useLocaleStore()
const { sfx } = useAudio()
const challengeNames = [['Torre na coluna', 'Rook file'], ['Promoção do peão', 'Pawn promotion'], ['Ataque de cavalo', 'Knight attack']]
const challenge = useTableChallenge('xadrez', challengeNames.length)
const { index: challengeIndex, moves: challengeMoves, best, result: challengeResult } = challenge

type Piece = { type: 'p' | 'n' | 'b' | 'r' | 'q' | 'k'; color: 'w' | 'b' }
const board = ref<(Piece | null)[][]>([])
const turn = ref<'w' | 'b'>('w')
const selected = ref<{ r: number; c: number } | null>(null)
const validMoves = ref<{ r: number; c: number }[]>([])
const log = ref<string[]>([])
const status = ref<'playing' | 'won' | 'lost'>('playing')
const { schedule, cancel } = useRoundTimer()

function initBoard() {
  const empty: (Piece | null)[][] = Array(8).fill(null).map(() => Array(8).fill(null))
  if (edition.remastered) {
    const setups: [number, number, Piece['type'], Piece['color']][][] = [
      [[0, 4, 'k', 'b'], [3, 4, 'k', 'w'], [4, 0, 'r', 'w']],
      [[0, 7, 'k', 'b'], [1, 2, 'p', 'w'], [2, 3, 'k', 'w'], [4, 5, 'p', 'b']],
      [[1, 5, 'k', 'b'], [4, 4, 'n', 'w'], [4, 2, 'k', 'w'], [2, 7, 'r', 'b']],
    ]
    for (const [row, column, type, color] of setups[challengeIndex.value]) empty[row][column] = { type, color }
    return empty
  }
  const back: Piece['type'][] = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r']
  for (let c = 0; c < 8; c++) {
    empty[0][c] = { type: back[c], color: 'b' }
    empty[1][c] = { type: 'p', color: 'b' }
    empty[6][c] = { type: 'p', color: 'w' }
    empty[7][c] = { type: back[c], color: 'w' }
  }
  return empty
}

const { focusIndex, navigate } = useBoardFocus()
const names = {
  p: ['peão', 'pawn'], n: ['cavalo', 'knight'], b: ['bispo', 'bishop'],
  r: ['torre', 'rook'], q: ['rainha', 'queen'], k: ['rei', 'king'],
}
function describe(piece: Piece) {
  const colour = piece.color === 'w' ? (locale.isPt ? 'brancas' : 'white') : (locale.isPt ? 'pretas' : 'black')
  return colour + ' · ' + names[piece.type][locale.isPt ? 0 : 1]
}
function squareLabel(r: number, c: number, piece: Piece | null) {
  const destination = validMoves.value.some(move => move.r === r && move.c === c)
  const occupancy = piece ? describe(piece) : (locale.isPt ? 'vazia' : 'empty')
  return String.fromCharCode(65 + c) + (8 - r) + ' · ' + occupancy
    + (destination ? (locale.isPt ? ' · destino possível' : ' · available move') : '')
}

function start() {
  if (edition.remastered) challenge.begin()
  focusIndex.value = 52
  cancel()
  board.value = initBoard()
  turn.value = 'w'
  if (edition.remastered) focusIndex.value = board.value.flat().findIndex(piece => piece?.color === 'w' && piece.type !== 'k')
  selected.value = null
  validMoves.value = []
  log.value = [locale.current === 'pt-BR' ? 'Brancas começam.' : 'White starts.']
  status.value = 'playing'
}

function isValid(r: number, c: number) {
  return r >= 0 && r < 8 && c >= 0 && c < 8
}

function getMoves(r: number, c: number) {
  const p = board.value[r][c]
  if (!p) return []
  const moves: { r: number; c: number }[] = []
  const enemy = p.color === 'w' ? 'b' : 'w'
  if (p.type === 'p') {
    const dir = p.color === 'w' ? -1 : 1
    const startRow = p.color === 'w' ? 6 : 1
    if (isValid(r + dir, c) && !board.value[r + dir][c]) {
      moves.push({ r: r + dir, c })
      if (r === startRow && isValid(r + 2 * dir, c) && !board.value[r + 2 * dir][c]) moves.push({ r: r + 2 * dir, c })
    }
    for (const dc of [-1, 1]) {
      if (isValid(r + dir, c + dc) && board.value[r + dir][c + dc]?.color === enemy) moves.push({ r: r + dir, c: c + dc })
    }
  }
  if (p.type === 'n') {
    for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) {
      if (isValid(r + dr, c + dc) && board.value[r + dr][c + dc]?.color !== p.color) moves.push({ r: r + dr, c: c + dc })
    }
  }
  if (['b', 'r', 'q'].includes(p.type)) {
    const dirs: number[][] = []
    if (p.type !== 'b') { dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]) }
    if (p.type !== 'r') { dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]) }
    for (const [dr, dc] of dirs) {
      let nr = r + dr, nc = c + dc
      while (isValid(nr, nc)) {
        const t = board.value[nr][nc]
        if (!t) moves.push({ r: nr, c: nc })
        else { if (t.color === enemy) moves.push({ r: nr, c: nc }); break }
        nr += dr; nc += dc
      }
    }
  }
  if (p.type === 'k') {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue
        if (isValid(r + dr, c + dc) && board.value[r + dr][c + dc]?.color !== p.color) moves.push({ r: r + dr, c: c + dc })
      }
    }
  }
  return moves
}

function findKing(color: 'w' | 'b') {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board.value[r][c]?.type === 'k' && board.value[r][c]?.color === color) return { r, c }
    }
  }
  return null
}

function isInCheck(color: 'w' | 'b') {
  const k = findKing(color)
  if (!k) return false
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board.value[r][c]
      if (p && p.color !== color) {
        const m = getMoves(r, c)
        if (m.some((mm) => mm.r === k.r && mm.c === k.c)) return true
      }
    }
  }
  return false
}

function select(r: number, c: number) {
  if (status.value !== 'playing' || turn.value !== 'w') return
  const p = board.value[r][c]
  if (p && p.color === turn.value) {
    selected.value = { r, c }
    validMoves.value = getMoves(r, c)
    sfx.select()
  } else if (selected.value) {
    const mv = validMoves.value.find((m) => m.r === r && m.c === c)
    if (mv) {
      move(mv)
    }
  }
}

function move(mv: { r: number; c: number }) {
  if (!selected.value) return
  if (edition.remastered && turn.value === 'w') challengeMoves.value++
  const { r, c } = selected.value
  const piece = board.value[r][c]!
  const target = board.value[mv.r][mv.c]
  board.value[r][c] = null
  board.value[mv.r][mv.c] = piece
  // Pawn promotion
  if (piece.type === 'p' && (mv.r === 0 || mv.r === 7)) {
    board.value[mv.r][mv.c] = { type: 'q', color: piece.color }
  }
  if (target) sfx.hit(); else sfx.tick()
  selected.value = null
  validMoves.value = []
  turn.value = turn.value === 'w' ? 'b' : 'w'
  // Check checkmate
  if (!findKing('w')) { endGame(false); return }
  if (!findKing('b')) { endGame(true); return }
  if (isInCheck(turn.value)) log.value.push(locale.current === 'pt-BR' ? '⚠ Xeque!' : '⚠ Check!')
  if (turn.value === 'b') schedule(aiMove, 500)
}

function endGame(won: boolean) {
  status.value = won ? 'won' : 'lost'
  if (edition.remastered) challenge.finish(won ? Math.max(50, 300 - challengeMoves.value * 5) : 0)
  if (won) sfx.win()
  else sfx.lose()
}

function aiMove() {
  if (status.value !== 'playing' || turn.value !== 'b') return
  const allMoves: { from: { r: number; c: number }; mv: { r: number; c: number } }[] = []
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board.value[r][c]
      if (p?.color === 'b') {
        const mvs = getMoves(r, c)
        for (const m of mvs) allMoves.push({ from: { r, c }, mv: m })
      }
    }
  }
  if (allMoves.length === 0) {
    endGame(true)
    return
  }
  const choice = allMoves[Math.floor(Math.random() * allMoves.length)]
  selected.value = choice.from
  validMoves.value = getMoves(choice.from.r, choice.from.c)
  move(choice.mv)
}

const PIECE_GLYPH: Record<string, string> = {
  wp: '♙', wn: '♘', wb: '♗', wr: '♖', wq: '♕', wk: '♔',
  bp: '♟', bn: '♞', bb: '♝', br: '♜', bq: '♛', bk: '♚',
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') { selected.value = null; validMoves.value = [] }
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))

function onQuit() { router.push('/') }

const STORAGE_KEY = edition.remastered ? 'hdma-remastered:xadrez:save' : 'hdma-mlogo-era:xadrez:save'
function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ board: board.value, turn: turn.value, status: status.value, ...(edition.remastered ? { challenge: challengeIndex.value, moves: challengeMoves.value, result: challengeResult.value } : {}) }))
    log.value.push(locale.isPt ? 'Partida salva.' : 'Game saved.')
    sfx.coin()
  } catch {
    log.value.push(locale.isPt ? 'Falha ao salvar a partida.' : 'Could not save the game.')
  }
}
function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      log.value.push(locale.isPt ? 'Nenhuma partida salva.' : 'No saved game.')
      return
    }
    const data = JSON.parse(raw)
    if (!Array.isArray(data.board) || data.board.length !== 8
      || !data.board.every((row: unknown) => Array.isArray(row) && row.length === 8
        && row.every((piece) => piece === null || ((piece?.color === 'w' || piece?.color === 'b')
          && ['p', 'n', 'b', 'r', 'q', 'k'].includes(piece?.type))))
      || (data.turn !== 'w' && data.turn !== 'b')) throw new Error('Invalid board')
    cancel()
    if (edition.remastered) {
      challengeIndex.value = Number.isInteger(data.challenge) && data.challenge >= 0 && data.challenge < challengeNames.length ? data.challenge : 0
      challengeMoves.value = Number.isSafeInteger(data.moves) && data.moves >= 0 ? data.moves : 0
      challengeResult.value = Number.isSafeInteger(data.result) && data.result >= 0 ? data.result : null
    }
    board.value = data.board
    turn.value = data.turn
    selected.value = null
    validMoves.value = []
    if (!findKing('w')) status.value = 'lost'
    else if (!findKing('b')) status.value = 'won'
    else status.value = data.status === 'won' || data.status === 'lost' ? data.status : 'playing'
    if (status.value === 'playing' && turn.value === 'b') schedule(aiMove, 500)
    log.value.push(locale.current === 'pt-BR' ? '↻ Carregado' : '↻ Loaded')
  } catch {
    log.value.push(locale.isPt ? 'Falha ao carregar a partida.' : 'Could not load the game.')
  }
}
</script>

<template>
  <CrtFrame
    :status="status"
    :title="locale.current === 'pt-BR' ? 'XADREZ' : 'CHESS'"
    @restart="start"
    @quit="onQuit"
  >
    <div v-if="board.length === 0" class="text-center py-6">
      <p class="text-ink-muted text-sm mb-4">
        {{ locale.current === 'pt-BR' ? 'Xadrez simplificado. Jogue de brancas, capture o rei e salve a partida no navegador.' : 'Simplified chess. Play White, capture the king and save your game in this browser.' }}
      </p>
      <button class="arcade-btn arcade-btn-amber" @click="start">▶ START</button>
    </div>
    <div v-else class="space-y-2">
      <div v-if="edition.remastered" class="rounded-lg border border-cyan/40 bg-surface-800 p-3">
        <strong class="text-cyan">{{ challengeNames[challengeIndex][locale.isPt ? 0 : 1] }}</strong>
        <p class="text-xs text-ink-muted">{{ locale.isPt ? 'Jogadas' : 'Moves' }} {{ challengeMoves }} · {{ locale.isPt ? 'Recorde' : 'Best' }} {{ best }}<span v-if="challengeResult !== null"> · {{ locale.isPt ? 'Pontos' : 'Points' }} {{ challengeResult }}</span></p>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span :class="turn === 'w' ? 'amber-phosphor' : 'text-ink-muted'">{{ locale.current === 'pt-BR' ? 'BRANCAS' : 'WHITE' }}</span>
        <div class="flex gap-1">
          <button class="arcade-btn-ghost border border-surface-600 text-[10px] px-2 py-0.5" @click="save">{{ locale.isPt ? 'SALVAR' : 'SAVE' }}</button>
          <button class="arcade-btn-ghost border border-surface-600 text-[10px] px-2 py-0.5" @click="load">{{ locale.isPt ? 'CARREGAR' : 'LOAD' }}</button>
        </div>
        <span :class="turn === 'b' ? 'text-ink' : 'text-ink-muted'">{{ locale.current === 'pt-BR' ? 'PRETAS' : 'BLACK' }}</span>
      </div>
      <div :class="{ 'salon-board': edition.remastered }" class="grid grid-cols-8 gap-0 bg-void-deep border border-surface-600 mx-auto" style="width: 100%; max-width: 30rem;" @keydown="navigate" role="group" :aria-label="locale.isPt ? 'Tabuleiro, use as setas para navegar' : 'Board, use arrow keys to navigate'">
        <template v-for="(row, r) in board" :key="`r-${r}`">
          <button type="button"
            :aria-label="squareLabel(r, c, piece)"
            :aria-pressed="selected?.r === r && selected?.c === c"
            :tabindex="focusIndex === r * 8 + c ? 0 : -1"
            @focus="focusIndex = r * 8 + c"
            v-for="(piece, c) in row"
            :key="`c-${r}-${c}`"
            class="aspect-square min-w-0 p-0 grid place-items-center cursor-pointer focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber text-2xl"
            :class="[
              (r + c) % 2 === 0 ? 'bg-surface-700' : 'bg-void-deep',
              selected?.r === r && selected?.c === c ? 'ring-2 ring-amber' : '',
              validMoves.some((m) => m.r === r && m.c === c) ? 'ring-2 ring-cyan' : '',
            ]"
            @click="select(r, c)"
          >
            <span :class="piece?.color === 'w' ? 'text-amber' : 'text-ink'">{{ piece ? PIECE_GLYPH[piece.color + piece.type] : '' }}</span>
          </button>
        </template>
      </div>
      <GameLog :entries="log" :limit="2" class="text-xs text-ink-muted" />
      <p v-if="status === 'won'" class="amber-phosphor text-shadow-neon font-display text-center">{{ locale.isPt ? '★ VOCÊ VENCEU ★' : '★ YOU WIN ★' }}</p>
      <p v-else-if="status === 'lost'" class="danger-phosphor text-shadow-neon font-display text-center">✕ {{ locale.isPt ? 'DERROTA' : 'DEFEAT' }} ✕</p>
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
.salon-board button span { font-size:clamp(1.15rem,5vw,2.55rem); line-height:1; }
</style>
