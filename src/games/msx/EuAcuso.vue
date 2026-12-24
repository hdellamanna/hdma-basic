<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useLocaleStore } from '../../stores/locale'
import GameLog from '../../components/GameLog.vue'
import { useAudio } from '../../composables/useAudio'
import CrtFrame from '../../components/CrtFrame.vue'

const router = useRouter()
const locale = useLocaleStore()
const { sfx } = useAudio()

const SUSPECTS = computed(() => {
  const r = locale.current
  return [
    { name: r === 'pt-BR' ? 'Sr. Silva' : 'Mr. Smith', alibi: 'library' },
    { name: r === 'pt-BR' ? 'Sra. Jones' : 'Mrs. Jones', alibi: 'kitchen' },
    { name: r === 'pt-BR' ? 'Dr. Costa' : 'Dr. Brown', alibi: 'study' },
    { name: r === 'pt-BR' ? 'Srta. Lima' : 'Miss Lee', alibi: 'garden' },
  ]
})

const WEAPONS = [
  { name: { 'pt-BR': 'castiçal', en: 'candlestick' }, used: true },
  { name: { 'pt-BR': 'faca', en: 'knife' }, used: false },
  { name: { 'pt-BR': 'corda', en: 'rope' }, used: false },
  { name: { 'pt-BR': 'revolver', en: 'revolver' }, used: false },
]

const PLACES = ['library', 'kitchen', 'study', 'garden', 'ballroom']

const target = ref<{ suspect: typeof SUSPECTS.value[number]; weapon: typeof WEAPONS[number] } | null>(null)
const log = ref<string[]>([])
const status = ref<'intro' | 'playing' | 'won' | 'lost'>('intro')
const input = ref('')
const tries = ref(0)

function start() {
  const sus = SUSPECTS.value[Math.floor(Math.random() * SUSPECTS.value.length)]
  const wep = WEAPONS[Math.floor(Math.random() * WEAPONS.length)]
  target.value = { suspect: sus, weapon: wep }
  log.value = [locale.current === 'pt-BR' ? 'Houve um crime! Encontre o culpado e a arma.' : 'A crime! Find the killer and weapon.']
  status.value = 'playing'
  tries.value = 0
  input.value = ''
}

function interrogate(name: string) {
  if (!target.value || status.value !== 'playing') return
  const sus = SUSPECTS.value.find((s) => s.name.toLowerCase().includes(name.toLowerCase()))
  if (!sus) {
    log.value.push(locale.current === 'pt-BR' ? 'Não há essa pessoa.' : 'No such person.')
    return
  }
  tries.value++
  sfx.type()
  if (sus.alibi === target.value.suspect.alibi) {
    log.value.push(`${sus.name}: "${locale.current === 'pt-BR' ? 'Eu estava...' : 'I was...'}" (hesita)`)
  } else {
    const weapon = target.value.weapon.name[locale.current]
    log.value.push(locale.current === 'pt-BR'
      ? `${sus.name}: "Eu estava em ${sus.alibi}. Vi a arma: ${weapon}."`
      : `${sus.name}: "I was in the ${sus.alibi}. I saw the weapon: ${weapon}."`)
  }
}

function accuse() {
  if (!target.value || status.value !== 'playing') return
  const parts = input.value.toLowerCase().split(/\s+/)
  const susName = parts.slice(1).join(' ')
  const wepName = parts[0]
  const sus = SUSPECTS.value.find((s) => s.name.toLowerCase().includes(susName))
  const wep = WEAPONS.find((w) => w.name[locale.current].toLowerCase().includes(wepName) || wepName.includes(w.name[locale.current].toLowerCase()))
  if (susName && wepName && sus?.alibi === target.value.suspect.alibi && wep?.name.en === target.value.weapon.name.en) {
    status.value = 'won'
    sfx.win()
  } else {
    log.value.push(locale.current === 'pt-BR' ? '✗ Acusação errada' : '✗ Wrong accusation')
    tries.value += 3
    sfx.error()
    if (tries.value > 8) {
      status.value = 'lost'
      sfx.lose()
    }
  }
  input.value = ''
}

function onQuit() { router.push('/') }
</script>

<template>
  <CrtFrame
    :status="status"
    :title="locale.current === 'pt-BR' ? 'EU ACUSO!' : 'I ACCUSE!'"
    @restart="start"
    @quit="onQuit"
  >
    <div v-if="status === 'intro'" class="text-center py-6">
      <p class="text-ink-muted text-sm mb-2">
        {{ locale.current === 'pt-BR' ? 'Interrogue suspeitos (nome). Acuse: "FACA SILVA" = arma suspeito.' : 'Interrogate (name). Accuse: "KNIFE SMITH" = weapon suspect.' }}
      </p>
      <p class="text-cyan text-xs mb-4">{{ locale.isPt ? 'Suspeitos:' : 'Suspects:' }} {{ SUSPECTS.map((s) => s.name).join(', ') }}</p>
      <button class="arcade-btn arcade-btn-amber" @click="start">▶ START</button>
    </div>
    <div v-else class="font-mono space-y-2">
      <p class="text-cyan text-xs">{{ locale.isPt ? 'TENTATIVAS' : 'TRIES' }} <span :class="tries > 6 ? 'danger-phosphor' : 'text-amber'">{{ tries }}</span></p>
      <GameLog :entries="log" class="border border-surface-600 bg-surface-800 p-2 h-32 text-xs space-y-0.5" />
      <div class="grid grid-cols-2 gap-1">
        <button
          v-for="s in SUSPECTS"
          :key="s.name"
          class="arcade-btn-ghost border border-surface-600 text-[10px] py-1"
          @click="interrogate(s.name)"
        >{{ s.name }}</button>
      </div>
      <form v-if="status === 'playing'" class="flex gap-1" @submit.prevent="accuse">
        <input
          v-model="input"
          :aria-label="locale.isPt ? 'Arma e suspeito da acusação' : 'Weapon and suspect to accuse'"
          :placeholder="locale.current === 'pt-BR' ? 'arma suspeito' : 'weapon suspect'"
          class="flex-1 bg-void-deep border border-surface-600 px-2 py-1 text-amber outline-none focus:border-phosphor-green"
        />
        <button class="arcade-btn arcade-btn-magenta">⚖</button>
      </form>
      <p v-else-if="status === 'won'" class="amber-phosphor text-shadow-neon font-display text-center">{{ locale.isPt ? '★ CASO RESOLVIDO ★' : '★ CASE SOLVED ★' }}</p>
      <p v-else class="danger-phosphor text-shadow-neon font-display text-center">{{ locale.isPt ? '✕ FALHOU ✕' : '✕ FAILED ✕' }}</p>
    </div>
  </CrtFrame>
</template>
