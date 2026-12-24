<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useArcadeRecord } from '../../composables/useArcadeRecord'
import { useGameLoop } from '../../composables/useGameLoop'
import { useLocaleStore } from '../../stores/locale'

const locale = useLocaleStore()
const tr = (pt: string, en: string) => locale.isPt ? pt : en
const { best, record } = useArcadeRecord('super-breakout')
const patterns = [
  { title: ['Prisma', 'Prism'], rows: ['...##...', '..####..', '.######.', '########', '...##...'] },
  { title: ['Marés', 'Tides'], rows: ['##...###', '.##.##..', '..###...', '##...###', '.##.##..'] },
  { title: ['Lanternas', 'Lanterns'], rows: ['.#....#.', '###..###', '.#....#.', '...##...', '..####..'] },
  { title: ['Órbita', 'Orbit'], rows: ['..####..', '.##..##.', '##....##', '.##..##.', '..####..'] },
]
const colors = ['#f2af63', '#f3d58b', '#64c8bc', '#8099e6', '#c38bbb']
type Power = 'wide' | 'shield'
type Brick = { x: number; y: number; row: number; alive: boolean; power?: Power }
const bricks = ref<Brick[]>([])
const drops = ref<{ x: number; y: number; power: Power }[]>([])
const paddle = ref(160)
const ball = ref({ x: 160, y: 291, vx: 95, vy: -160 })
const stage = ref(0), offset = ref(-1), lives = ref(3), score = ref(0), combo = ref(0)
const shield = ref(false), wide = ref(0)
const phase = ref<'intro' | 'serve' | 'playing' | 'won' | 'lost'>('intro')
const pattern = computed(() => patterns[(Math.max(0,offset.value) + stage.value) % patterns.length])
const paddleWidth = computed(() => wide.value > 0 ? 94 : 62)
const remaining = computed(() => bricks.value.filter(b => b.alive).length)
const scene = ref<SVGSVGElement>()
const loop = useGameLoop(tick)

function build() {
  bricks.value = []
  for (const [r, row] of pattern.value.rows.entries()) {
    for (const [c, tile] of Array.from(row).entries()) {
      if (tile === '#') bricks.value.push({ x: 20 + c * 40, y: 41 + r * 19, row: r, alive: true })
    }
  }
  bricks.value[Math.floor(bricks.value.length / 3)].power = 'shield'
  bricks.value[Math.floor(bricks.value.length * 2 / 3)].power = 'wide'
}
function serve() {
  loop.stop()
  drops.value = []
  combo.value = 0
  ball.value = { x: paddle.value, y: 290, vx: (stage.value % 2 ? -1 : 1) * 95, vy: -170 - stage.value * 16 }
  phase.value = 'serve'
}
function start() {
  offset.value = offset.value < 0 ? Math.floor(Math.random() * patterns.length) : (offset.value + 1) % patterns.length
  stage.value = 0
  lives.value = 3
  score.value = 0
  wide.value = 0
  shield.value = false
  paddle.value = 160
  build()
  serve()
}
function launch() {
  if (phase.value !== 'serve') return
  phase.value = 'playing'
  loop.start()
}
function end(won: boolean) {
  if (phase.value !== 'playing') return
  loop.stop()
  phase.value = won ? 'won' : 'lost'
  record(score.value)
}
function position(x: number) {
  if (phase.value !== 'playing' && phase.value !== 'serve') return
  paddle.value = Math.max(paddleWidth.value/2, Math.min(320-paddleWidth.value/2, x))
  if (phase.value === 'serve') ball.value.x = paddle.value
}
function point(e: PointerEvent) {
  const svg = scene.value
  if (!svg || (e.pointerType === 'touch' && !e.buttons)) return
  const box = svg.getBoundingClientRect()
  position((e.clientX - box.left) * 320 / box.width)
}
function tick(ms: number) {
  const seconds = ms / 1000
  if (phase.value !== 'playing' || seconds <= 0) return
  wide.value = Math.max(0, wide.value - seconds)
  for (const item of drops.value) {
    item.y += seconds * 120
    if (item.y >= 294 && item.y <= 313 && Math.abs(item.x-paddle.value) <= paddleWidth.value/2+5) {
      if (item.power === 'wide') { wide.value = 10; position(paddle.value) }
      else shield.value = true
      item.y = 350
    }
  }
  drops.value = drops.value.filter(d => d.y <= 320)
  // Short physics steps keep fast balls from skipping a thin pane or the paddle.
  const steps = Math.ceil(ms/8)
  for (let i=0; i<steps && phase.value === 'playing'; i++) step(seconds/steps)
}
function step(dt: number) {
  const b = ball.value, previousY = b.y
  b.x += b.vx*dt
  b.y += b.vy*dt
  if (b.x <= 4) { b.x = 4; b.vx = Math.abs(b.vx) }
  if (b.x >= 316) { b.x = 316; b.vx = -Math.abs(b.vx) }
  if (b.y <= 4) { b.y = 4; b.vy = Math.abs(b.vy) }
  if (b.vy > 0 && previousY <= 296 && b.y >= 296 && Math.abs(b.x-paddle.value) <= paddleWidth.value/2+3) {
    const angle = Math.max(-1, Math.min(1, (b.x-paddle.value)/(paddleWidth.value/2))) * 1.05
    const speed = 195 + stage.value*22
    b.y = 295
    b.vx = speed*Math.sin(angle)
    b.vy = -speed*Math.cos(angle)
    combo.value = 0
  }
  if (b.y > 317) {
    if (shield.value) { shield.value = false; b.y = 315; b.vy = -Math.abs(b.vy); return }
    if (--lives.value === 0) end(false)
    else serve()
    return
  }
  const brick = bricks.value.find(k => k.alive && Math.abs(k.x-b.x) < 19 && Math.abs(k.y-b.y) < 10)
  if (!brick) return
  brick.alive = false
  if (Math.abs(previousY-brick.y) >= 9) b.vy *= -1
  else b.vx *= -1
  combo.value++
  score.value += 10*Math.min(combo.value, 5)
  if (brick.power) drops.value.push({ x:brick.x, y:brick.y, power:brick.power })
  if (remaining.value > 0) return
  if (stage.value === patterns.length-1) { end(true); return }
  stage.value++
  build()
  serve()
}
function key(e: KeyboardEvent) {
  if (!['playing','serve'].includes(phase.value) || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault()
    position(paddle.value + (e.key === 'ArrowLeft' ? -20 : 20))
  }
  if (e.key === ' ' && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); launch() }
}
onMounted(()=>window.addEventListener('keydown',key))
onUnmounted(()=>window.removeEventListener('keydown',key))
</script>

<template>
  <section class="glass-breakout">
    <header><b>{{ tr('Galeria de prismas', 'Prism gallery') }}</b><span>{{ tr('Recorde', 'Best') }} {{ best }}</span></header>
    <div v-if="phase === 'intro'" class="glass-intro">
      <p>{{ tr('Atravesse quatro vitrais. Acerte vários painéis antes de voltar à raquete para multiplicar os pontos. Apanhe ◇ para ganhar um escudo ou + para alargar a raquete.', 'Clear four stained-glass windows. Hit several panes before returning to the paddle to multiply points. Catch ◇ for a shield or + for a wider paddle.') }}</p>
      <button type="button" @click="start">{{ tr('Começar', 'Start') }}</button>
    </div>
    <template v-else>
      <div class="glass-status"><b>{{ stage+1 }}/4 · {{ pattern.title[locale.isPt ? 0 : 1] }}</b><span>{{ tr('Pontos','Score') }} {{ score }}</span><span>{{ tr('Vidas','Lives') }} {{ lives }}</span><span>×{{ Math.max(1,Math.min(combo,5)) }}</span></div>
      <svg ref="scene" viewBox="0 0 320 320" role="img" :aria-label="tr('Vitral, bola e raquete', 'Window, ball and paddle')" @pointerdown="point" @pointermove="point">
        <path d="M0 172 Q82 120 160 172 T320 172 M0 222 Q82 170 160 222 T320 222" fill="none" stroke="#24344c"/>
        <g v-for="(brick,i) in bricks" :key="i">
          <template v-if="brick.alive"><rect :x="brick.x-17" :y="brick.y-7" width="34" height="14" rx="3" :fill="colors[brick.row]" />
            <path :d="`M${brick.x-14} ${brick.y+4}l9 -8h15`" fill="none" stroke="#fff" opacity=".5"/>
            <text v-if="brick.power" :x="brick.x" :y="brick.y+4" text-anchor="middle" fill="#182139">{{ brick.power === 'wide' ? '+' : '◇' }}</text>
          </template>
        </g>
        <g v-for="(d,i) in drops" :key="i"><circle :cx="d.x" :cy="d.y" r="8" fill="#ffe49a"/><text :x="d.x" :y="d.y+4" text-anchor="middle" fill="#182139">{{ d.power === 'wide' ? '+' : '◇' }}</text></g>
        <rect v-if="shield" x="2" y="315" width="316" height="3" fill="#8de5d4"/>
        <rect :x="paddle-paddleWidth/2" y="300" :width="paddleWidth" height="6" rx="3" :fill="wide ? '#ffd780' : '#80e5d5'"/>
        <circle :cx="ball.x" :cy="ball.y" r="4" fill="#fff5dd"/>
      </svg>
      <div v-if="phase==='playing' || phase==='serve'" class="glass-controls">
        <button type="button" :aria-label="tr('Esquerda','Left')" @click="position(paddle-20)">◀</button>
        <button v-if="phase==='serve'" type="button" @click="launch">{{ tr('Lançar', 'Launch') }}</button>
        <span v-else>{{ shield ? '◇' : '' }} {{ wide ? '+' + Math.ceil(wide) + 's' : '' }}</span>
        <button type="button" :aria-label="tr('Direita','Right')" @click="position(paddle+20)">▶</button>
      </div>
      <p v-else role="status">{{ phase==='won' ? tr('Galeria completa!', 'Gallery complete!') : tr('Fim da partida', 'Game over') }} · {{ score }}</p>
      <button type="button" @click="start">{{ tr('Nova partida', 'New game') }}</button>
    </template>
  </section>
</template>
<style scoped>
.glass-breakout { width:min(100%,29rem); margin:auto; padding:clamp(.7rem,2vw,1.25rem); background:#131c2e; color:#fff1d6; border:1px solid #726446; border-radius:1rem; }
.glass-breakout header,.glass-status,.glass-controls { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:.65rem; }
.glass-breakout header { padding-bottom:.65rem; border-bottom:1px solid #475167; }
.glass-status,.glass-intro,.glass-controls { padding-block:.65rem; }
.glass-breakout svg { display:block; width:100%; background:linear-gradient(#18243c,#10192b); border-radius:.5rem; touch-action:none; }
.glass-breakout button { min-height:44px; padding:.4rem .9rem; border:1px solid #829a9f; border-radius:.4rem; color:#f5f4dd; background:#223345; }
.glass-breakout button:focus-visible { outline:3px solid #ffcf76; }
</style>
