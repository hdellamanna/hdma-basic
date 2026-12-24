<script setup lang="ts">
const edition = defineProps<{ remastered?: boolean }>()
/**
 * Logo Language — full turtle graphics interpreter
 * Reconstructed from Apple Logo II / LogoWriter (1985).
 * Type commands like: FD 50, RT 90, REPEAT 4 [FD 50 RT 90], TO SQUARE END
 */
import { ref, onMounted, watch, nextTick } from 'vue'
import { useLocaleStore } from '../../stores/locale'
import GameLog from '../../components/GameLog.vue'
import { useAudio } from '../../composables/useAudio'
import { LogoInterpreter, type TurtleState, type Procedure } from './interpreter'

const locale = useLocaleStore()
const { sfx } = useAudio()

const SCOPE = 'logo'
const W = 760
const H = 480

const canvasRef = ref<HTMLCanvasElement | null>(null)
const state = ref<TurtleState>({
  x: 0, y: 0, heading: 0, penDown: true, visible: true,
  color: '#7CFC00', width: 2,
})
const log = ref<string[]>([])
const firstLogIndex = ref(0)
const labels = ref<{ text: string; x: number; y: number }[]>([])
const started = ref(false)
const rosette = 'REPEAT 12 [REPEAT 4 [FD 55 RT 90] RT 30]'
const input = ref(edition.remastered ? rosette : '')
const recipe = ref<'rosette' | 'stars' | 'spiral'>('rosette')
const petals = ref(12)
const penColor = ref(4)
const draftKey = 'hdma:logo:workshop:draft'
const workshopNotice = ref('')
const busy = ref(false)

function workshopCode() {
  const count = petals.value
  const color = 'SETCOLOR ' + penColor.value
  if (recipe.value === 'spiral') return `CS ${color} MAKE "L 5
REPEAT ${count * 3} [FD :L RT 89 MAKE "L :L + 2]`
  const motif = recipe.value === 'stars' ? 'REPEAT 5 [FD 75 RT 144]' : 'REPEAT 4 [FD 55 RT 90]'
  return `CS ${color}
REPEAT ${count} [${motif} RT ${360 / count}]`
}
function saveDraft() {
  try {
    localStorage.setItem(draftKey, input.value)
    workshopNotice.value = locale.isPt ? 'Código salvo neste navegador.' : 'Code saved in this browser.'
  } catch {
    workshopNotice.value = locale.isPt ? 'Falha ao salvar o código.' : 'Could not save the code.'
  }
}
async function drawRecipe() {
  if (busy.value) return
  input.value = workshopCode()
  await submit()
}
function exportDrawing() {
  if (!canvasRef.value) return
  const link = document.createElement('a')
  link.href = canvasRef.value.toDataURL('image/png')
  link.download = 'logo-workshop.png'
  link.click()
}
const programs = ref<{ name: string; code: string }[]>([
  { name: 'SQUARE', code: 'TO SQUARE :S\nREPEAT 4 [FD :S RT 90]\nEND' },
  { name: 'STAR', code: 'TO STAR :S\nREPEAT 5 [FD :S RT 144]\nEND' },
  { name: 'SPIRAL', code: 'TO SPIRAL\nMAKE "S 5\nREPEAT 40 [FD :S RT 91 MAKE "S :S + 3]\nEND' },
  { name: 'FLOWER', code: 'TO FLOWER :P\nREPEAT 8 [REPEAT 60 [FD 1 RT 6] RT 45]\nEND' },
  { name: 'TREE', code: 'TO TREE :LEN\nIF :LEN < 5 [STOP]\nFD :LEN\nLT 30 TREE :LEN * 0.7\nRT 60 TREE :LEN * 0.7\nLT 30\nBK :LEN\nEND' },
])

const history = ref<string[]>([])
const histIdx = ref(-1)
const showHelp = ref(false)
const showProgramList = ref(false)
const procedures = ref<Procedure[]>([])

let interp: LogoInterpreter

const i18n = {
  title: { 'pt-BR': 'LOGO LANGUAGE', en: 'LOGO LANGUAGE' },
  subtitle: { 'pt-BR': 'Apple Logo · Turtle Graphics', en: 'Apple Logo · Turtle Graphics' },
  prompt: '?',
  pressStart: { 'pt-BR': 'PRESSIONE ENTER PARA INICIAR', en: 'PRESS ENTER TO START' },
  help: { 'pt-BR': 'AJUDA', en: 'HELP' },
  examples: { 'pt-BR': 'EXEMPLOS', en: 'EXAMPLES' },
  reset: { 'pt-BR': 'LIMPAR', en: 'CLEAR' },
  hint: {
    'pt-BR': 'Digite comandos Logo: FD 50 RT 90 REPEAT 4 [FD 50 RT 90]  TO SQUARE :S REPEAT 4 [FD :S RT 90] END',
    en: 'Type Logo commands: FD 50 RT 90 REPEAT 4 [FD 50 RT 90]  TO SQUARE :S REPEAT 4 [FD :S RT 90] END'
  },
  helpText: {
    'pt-BR': `Comandos Logo:
  FD n   avança n pixels
  BK n   recua n pixels
  RT n   gira direita n graus
  LT n   gira esquerda n graus
  PU     levanta caneta
  PD     abaixa caneta
  HOME   vai ao centro
  CS     limpa a tela
  REPEAT n [ ... ]   repete n vezes
  SETXY x y   move para (x,y)
  SETH n      define direção (0=cima, 90=direita)
  SETCOLOR n  muda cor (0-5)
  WAIT n      espera n ms
  PRINT x     imprime valor
  LABEL "txt  escreve texto
  TO nome :a :b ... END   define procedimento
  MAKE "x v   cria variável
  :x          lê variável`,
    en: `Logo commands:
  FD n   forward n pixels
  BK n   back n pixels
  RT n   turn right n degrees
  LT n   turn left n degrees
  PU     pen up
  PD     pen down
  HOME   go to center
  CS     clear screen
  REPEAT n [ ... ]   repeat n times
  SETXY x y   move to (x,y)
  SETH n      set heading (0=up, 90=right)
  SETCOLOR n  change color (0-5)
  WAIT n      wait n ms
  PRINT x     print value
  LABEL "txt  draw text
  TO name :a :b ... END   define procedure
  MAKE "x v   set variable
  :x          read variable`
  },
  cs: { 'pt-BR': 'Tela limpa', en: 'Screen cleared' },
  procList: { 'pt-BR': 'PROCEDIMENTOS DEFINIDOS', en: 'DEFINED PROCEDURES' },
  noProcs: { 'pt-BR': '(nenhum ainda)', en: '(none yet)' },
  run: { 'pt-BR': 'RODAR', en: 'RUN' },
}

function setupCanvas() {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  // Initial state
  interp = new LogoInterpreter({
    init: { x: 0, y: 0 },
    onDraw: (from, to, color, width) => {
      ctx.strokeStyle = color
      ctx.lineWidth = width
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(W / 2 + from.x, H / 2 - from.y)
      ctx.lineTo(W / 2 + to.x, H / 2 - to.y)
      ctx.stroke()
    },
    onClear: () => {
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, W, H)
      // draw subtle grid
      ctx.strokeStyle = 'rgba(124, 252, 0, 0.05)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = 0; x < W; x += 40) {
        ctx.moveTo(x, 0); ctx.lineTo(x, H)
      }
      for (let y = 0; y < H; y += 40) {
        ctx.moveTo(0, y); ctx.lineTo(W, y)
      }
      ctx.stroke()
      labels.value = []
    },
    onPrint: (text) => {
      log.value.push(`PRINT: ${text}`)
    },
    onLabel: (text, x, y) => {
      labels.value.push({ text, x, y })
      ctx.fillStyle = interp.state.color
      ctx.font = '14px ui-monospace, monospace'
      ctx.fillText(text, W / 2 + x, H / 2 - y)
    },
    onTurtle: (s) => {
      state.value = { ...s }
    },
    wait: (ms) => new Promise<void>((resolve) => setTimeout(resolve, ms)),
  })
  interp.reset()
  started.value = true
}

function appendLog(msg: string) {
  log.value.push(msg)
  if (log.value.length > 200) {
    log.value.shift()
    firstLogIndex.value++
  }
}

async function runCode(code: string) {
  if (!interp) return
  appendLog(`> ${code.split('\n')[0]}${code.includes('\n') ? ' …' : ''}`)
  const result = await interp.run(code)
  procedures.value = result.procedures
  if (result.errors.length) {
    for (const e of result.errors) appendLog('! ' + e)
  }
  sfx.type()
}

async function submit() {
  const line = input.value.trim()
  if (!line || busy.value) return
  history.value.push(line)
  if (history.value.length > 50) history.value.shift()
  histIdx.value = history.value.length
  if (!edition.remastered) input.value = ''
  busy.value = true
  try { await runCode(line) } finally { busy.value = false }
}

function loadExample(p: { name: string; code: string }) {
  input.value = p.code
  showProgramList.value = false
}

function clearAll() {
  if (!interp) return
  interp.reset()
  appendLog(locale.current === 'pt-BR' ? 'Tela limpa.' : 'Screen cleared.')
  procedures.value = []
  labels.value = []
  sfx.tick()
}

function onKeyUp(e: KeyboardEvent) {
  if (e.key === 'ArrowUp') {
    if (history.value.length === 0) return
    histIdx.value = Math.max(0, histIdx.value - 1)
    input.value = history.value[histIdx.value] ?? ''
  } else if (e.key === 'ArrowDown') {
    if (history.value.length === 0) return
    histIdx.value = Math.min(history.value.length, histIdx.value + 1)
    input.value = history.value[histIdx.value] ?? ''
  }
}

onMounted(async () => {
  await nextTick()
  setupCanvas()
  if (edition.remastered) {
    input.value = workshopCode()
    try {
      const saved = localStorage.getItem(draftKey)
      if (saved !== null) {
        input.value = saved
        workshopNotice.value = locale.isPt ? 'Código salvo recuperado. Execute para desenhar.' : 'Saved code restored. Run it to draw.'
      }
    } catch { /* The workshop also works without browser storage. */ }
    await runCode(workshopCode())
  }
})

watch(() => locale.current, () => {
  appendLog(locale.current === 'pt-BR' ? 'Idioma alterado.' : 'Language switched.')
})

defineExpose({ clearAll })
</script>

<template>
  <div class="font-mono text-sm space-y-3">
    <header class="flex flex-wrap items-baseline justify-between gap-2 border-b border-surface-600 pb-2">
      <h2 class="font-display text-lg tracking-widest phosphor text-shadow-neon">
        <span class="text-cyan">&gt;</span> {{ i18n.title[locale.current] }}
      </h2>
      <span class="text-[10px] tracking-widest text-ink-muted">APPLE LOGO II · 1985</span>
    </header>

    <section v-if="edition.remastered" class="logo-workshop">
      <h3>{{ locale.isPt ? 'Oficina de padrões' : 'Pattern workshop' }}</h3>
      <div class="workshop-tools">
        <label>{{ locale.isPt ? 'Figura' : 'Shape' }}
          <select v-model="recipe"><option value="rosette">{{ locale.isPt ? 'Rosácea' : 'Rosette' }}</option><option value="stars">{{ locale.isPt ? 'Estrelas' : 'Stars' }}</option><option value="spiral">{{ locale.isPt ? 'Espiral' : 'Spiral' }}</option></select>
        </label>
        <label>{{ locale.isPt ? 'Repetições' : 'Repeats' }} · {{ petals }}
          <input v-model.number="petals" type="range" min="4" max="24" />
        </label>
        <label>{{ locale.isPt ? 'Cor da tinta' : 'Ink color' }}
          <select v-model.number="penColor"><option :value="0">{{ locale.isPt ? 'Verde' : 'Green' }}</option><option :value="2">{{ locale.isPt ? 'Ouro' : 'Gold' }}</option><option :value="4">{{ locale.isPt ? 'Azul' : 'Blue' }}</option></select>
        </label>
      </div>
      <button type="button" :disabled="busy" @click="drawRecipe">{{ locale.isPt ? 'Gerar padrão' : 'Generate pattern' }}</button>
      <button type="button" @click="exportDrawing">{{ locale.isPt ? 'Baixar PNG' : 'Download PNG' }}</button>
    </section>
    <!-- Canvas -->
    <div class="crt-frame p-2 bg-black">
      <div class="relative">
        <canvas ref="canvasRef" :width="W" :height="H" class="block w-full" />
        <svg class="absolute inset-0 w-full h-full pointer-events-none" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
          <polygon v-if="state.visible" points="0,-12 -6,7.5 6,7.5" :fill="state.color"
            :transform="`translate(${W / 2 + state.x} ${H / 2 - state.y}) rotate(${state.heading})`" />
        </svg>
      </div>
    </div>

    <!-- Status + buttons -->
    <div class="flex flex-wrap items-center gap-2 text-[10px] tracking-widest">
      <span class="text-ink-muted">X:</span><span class="text-amber">{{ state.x.toFixed(0) }}</span>
      <span class="text-ink-muted">Y:</span><span class="text-amber">{{ state.y.toFixed(0) }}</span>
      <span class="text-ink-muted">{{ locale.isPt ? 'RUMO:' : 'HDG:' }}</span><span class="text-amber">{{ state.heading.toFixed(0) }}°</span>
      <span class="text-ink-muted">{{ locale.isPt ? 'CANETA:' : 'PEN:' }}</span>
      <span :class="state.penDown ? 'text-cyan' : 'text-ink-dim'">{{ state.penDown ? 'DOWN' : 'UP' }}</span>
      <span class="text-ink-muted">VIS:</span>
      <span :class="state.visible ? 'text-cyan' : 'text-ink-dim'">{{ state.visible ? 'SHOW' : 'HIDE' }}</span>
      <span class="text-ink-muted">{{ locale.isPt ? 'COR:' : 'CLR:' }}</span>
      <span :style="{ color: state.color }">●</span>
    </div>

    <!-- Input + buttons -->
    <div class="flex flex-wrap items-stretch gap-1 border border-surface-600 bg-void-deep p-2">
      <span class="phosphor self-center text-amber text-lg pr-1">{{ i18n.prompt }}</span>
      <textarea v-if="edition.remastered" v-model="input" rows="4" spellcheck="false"
        :aria-label="locale.isPt ? 'Programa Logo' : 'Logo program'" class="workshop-code"
        @keydown.ctrl.enter.prevent="submit" @keydown.meta.enter.prevent="submit"></textarea>
      <input v-else
        v-model="input"
        :aria-label="locale.isPt ? 'Comando Logo' : 'Logo command'"
        @keyup.enter="submit"
        @keyup="onKeyUp"
        class="flex-1 bg-transparent text-amber outline-none placeholder-ink-dim text-sm min-w-0"
        :placeholder="i18n.hint[locale.current]"
        autocomplete="off"
        spellcheck="false"
        autofocus
      />
      <button class="arcade-btn arcade-btn-amber text-[10px] px-3" @click="submit" :disabled="!input.trim() || busy">
        ▶ {{ i18n.run[locale.current] }}
      </button>
      <button v-if="edition.remastered" class="arcade-btn arcade-btn-ghost text-[10px] px-3" @click="saveDraft">{{ locale.isPt ? 'Salvar código' : 'Save code' }}</button>
      <button class="arcade-btn arcade-btn-ghost text-[10px] px-3" :disabled="busy" @click="clearAll">
        {{ i18n.reset[locale.current] }}
      </button>
      <button class="arcade-btn arcade-btn-cyan text-[10px] px-3" @click="showProgramList = !showProgramList">
        {{ i18n.examples[locale.current] }}
      </button>
      <button class="arcade-btn arcade-btn-ghost text-[10px] px-3" @click="showHelp = !showHelp">
        {{ i18n.help[locale.current] }}
      </button>
    </div>

    <p v-if="edition.remastered && workshopNotice" role="status" class="text-sm text-cyan">{{ workshopNotice }}</p>
    <!-- Help / Examples panels -->
    <div v-if="showHelp" class="border border-surface-600 bg-surface-800 p-3 text-xs text-ink whitespace-pre-wrap font-mono">{{ i18n.helpText[locale.current] }}</div>
    <div v-if="showProgramList" class="border border-surface-600 bg-surface-800 p-3 text-xs text-ink space-y-2">
      <p class="text-ink-muted">{{ i18n.procList[locale.current] }}:</p>
      <ul class="space-y-1">
        <li v-for="p in programs" :key="p.name" class="flex items-center gap-2">
          <span class="text-cyan font-display text-[10px] tracking-widest">[{{ p.name }}]</span>
          <code class="text-amber flex-1 truncate">{{ p.code }}</code>
          <button class="arcade-btn arcade-btn-amber text-[10px] px-2" @click="loadExample(p)">{{ locale.isPt ? 'carregar' : 'load' }}</button>
        </li>
      </ul>
      <details v-if="procedures.length" class="mt-3">
        <summary class="cursor-pointer text-ink-muted">{{ locale.isPt ? 'Do usuário (' : 'User-defined (' }}{{ procedures.length }})</summary>
        <ul class="mt-1 space-y-1">
          <li v-for="proc in procedures" :key="proc.name" class="text-ink-dim">
            <code class="text-cyan">TO {{ proc.name }} {{ proc.params.map(p => ':' + p).join(' ') }}</code>
            <span class="text-ink-dim"> · {{ proc.body.length }} cmd</span>
          </li>
        </ul>
      </details>
    </div>

    <!-- Output log -->
    <GameLog :entries="log" :first-index="firstLogIndex" class="border border-surface-600 bg-void-deep p-2 h-32 text-[11px] font-mono">
      <p class="text-ink-dim italic">
        {{ locale.current === 'pt-BR' ? 'Turtle pronta. Digite FD 50 para começar.' : 'Turtle ready. Type FD 50 to start.' }}
      </p>
    </GameLog>
  </div>
</template>

<style scoped>
.logo-workshop { padding:1rem; border:1px solid #477b78; border-radius:.8rem; background:#11272d; color:#e7f4e6; }
.logo-workshop h3 { font-size:1.2rem; margin-bottom:.6rem; }
.workshop-tools { display:flex; align-items:flex-end; flex-wrap:wrap; gap:.75rem; margin-bottom:.7rem; }
.workshop-tools label { display:grid; gap:.2rem; }
.workshop-tools select,.logo-workshop button { padding:.45rem .65rem; background:#19323e; border:1px solid #6d9191; border-radius:.3rem; color:#ecf7eb; }
.logo-workshop button { margin:.15rem .5rem .15rem 0; min-height:44px; }
.workshop-code { flex-basis:100%; resize:vertical; min-width:0; padding:.55rem; color:#f4d892; background:#12222b; font-family:ui-monospace,monospace; }
</style>
