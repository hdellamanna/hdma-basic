<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useLocaleStore } from '../../stores/locale'
import GameLog from '../../components/GameLog.vue'
import CrtFrame from '../../components/CrtFrame.vue'
import SpiritMessage from './SpiritMessage.vue'
import { useAudio } from '../../composables/useAudio'

const router = useRouter()
const locale = useLocaleStore()
const { sfx } = useAudio()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
const names = [
  ['Napoleão', 'Napoleon'],
  ['Cleópatra', 'Cleopatra'],
  ['Sua avó', 'Your grandmother'],
  ['Albert Einstein', 'Albert Einstein'],
  ['Seu vizinho', 'Your neighbor'],
  ['Princesa Diana', 'Princess Diana'],
  ['Um astronauta', 'An astronaut'],
  ['Marie Curie', 'Marie Curie'],
]
// A stable index keeps the same identity when the language changes.
// Each person has a unique combination of answers.
const clues = [
  { pt: 'Passado', en: 'Past', words: ['passado', 'past'], yes: [0, 1, 2, 3, 5, 7] },
  { pt: 'Presente', en: 'Present', words: ['presente', 'present'], yes: [4] },
  { pt: 'Futuro', en: 'Future', words: ['futuro', 'future'], yes: [6] },
  {
    pt: 'Mulher',
    en: 'Woman',
    words: ['mulher', 'feminino', 'woman', 'female'],
    yes: [1, 2, 5, 7],
  },
  { pt: 'Homem', en: 'Man', words: ['homem', 'masculino', 'man', 'male'], yes: [0, 3, 4, 6] },
  { pt: 'De casa', en: 'Home', words: ['casa', 'home', 'familia', 'family'], yes: [2, 4] },
  {
    pt: 'Famoso',
    en: 'Famous',
    words: ['famoso', 'famosa', 'celebre', 'famous'],
    yes: [0, 1, 3, 5, 7],
  },
  {
    pt: 'Cientista',
    en: 'Scientist',
    words: ['ciencia', 'cientista', 'science', 'scientist'],
    yes: [3, 7],
  },
  { pt: 'Egito', en: 'Egypt', words: ['egito', 'egypt', 'egipcia', 'egyptian'], yes: [1] },
  {
    pt: 'Viajante',
    en: 'Traveller',
    words: ['viajou', 'viagem', 'viajante', 'traveller', 'traveler', 'travel'],
    yes: [6],
  },
]
const mode = ref<'intro' | 'identity' | 'message'>('intro')
const status = ref<'playing' | 'won' | 'lost'>('playing')
const target = ref(-1),
  tries = ref(7),
  input = ref(''),
  restartKey = ref(0)
const questions = ref<number[]>([])
const notice = ref<'other' | 'wrong' | 'repeated' | 'unknown' | ''>('')
const name = (id: number) => names[id][locale.isPt ? 0 : 1]
const log = computed(() =>
  questions.value.map((i) => {
    const clue = clues[i]
    return (
      tr(clue.pt, clue.en) +
      '? → ' +
      (clue.yes.includes(target.value) ? tr('SIM', 'YES') : tr('NÃO', 'NO'))
    )
  }),
)
function start(next: 'identity' | 'message' = 'identity') {
  mode.value = next
  restartKey.value++
  status.value = 'playing'
  target.value = Math.floor(Math.random() * names.length)
  questions.value = []
  tries.value = 7
  input.value = ''
  notice.value = ''
}
function menu() {
  mode.value = 'intro'
  status.value = 'playing'
}
watch(() => locale.current, () => {
  const selected = identify(input.value)
  if (selected >= 0) input.value = name(selected)
})
function restart() {
  start(mode.value === 'message' ? 'message' : 'identity')
}
function finish(result: 'won' | 'lost') {
  status.value = result
  if (result === 'won') sfx.win()
  else sfx.lose()
}
function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z ]/g, ' ')
    .trim()
    .replace(/^(a |o |um |uma |your |the |sua |seu |an )/, '')
}
function query(index: number) {
  if (status.value !== 'playing' || tries.value <= 1) return
  if (questions.value.includes(index)) {
    notice.value = 'repeated'
    return
  }
  questions.value.push(index)
  tries.value--
  input.value = ''
  notice.value = ''
  sfx.type()
}
function identify(value: string) {
  const guess = normalize(value)
  if (!guess) return -1
  return names.findIndex((pair) => pair.some((n) => normalize(n) === guess))
}
function ask() {
  if (status.value !== 'playing' || !input.value.trim()) return
  if (identify(input.value) >= 0 || tries.value === 1) {
    accuse()
    return
  }
  const terms = normalize(input.value).split(/\s+/)
  const matches = clues
    .map((c, i) => (c.words.some((word) => terms.includes(word)) ? i : -1))
    .filter((i) => i >= 0)
  if (matches.length !== 1) {
    notice.value = 'other'
    return
  }
  query(matches[0])
}
function accuse() {
  if (status.value !== 'playing' || !input.value.trim()) return
  const id = identify(input.value)
  if (id < 0) {
    notice.value = 'unknown'
    return
  }
  if (id === target.value) finish('won')
  else if (!--tries.value) finish('lost')
  else notice.value = 'wrong'
  input.value = ''
}
</script>
<template>
  <CrtFrame
    :status="status"
    :title="tr('SESSÃO ESPÍRITA', 'SÉANCE')"
    @restart="restart"
    @quit="router.push('/')"
  >
    <div v-if="mode === 'intro'" class="modes">
      <p>
        {{
          tr(
            'Uma estrela percorre o alfabeto. Qual mensagem vem do além?',
            'A star moves around the alphabet. What message comes from beyond?',
          )
        }}
      </p>
      <button class="arcade-btn arcade-btn-amber" @click="start('message')">
        {{ tr('Seguir a estrela', 'Follow the star') }}
      </button>
      <button class="arcade-btn" @click="start('identity')">
        {{ tr('Descobrir o espírito', 'Identify a spirit') }}
      </button>
    </div>
    <SpiritMessage v-else-if="mode === 'message'" :key="restartKey" @finish="finish" />
    <div v-else class="questions">
      <p>{{ tr('Tentativas', 'Attempts') }} · {{ tries }} / 7</p>
      <GameLog v-if="log.length" :entries="log" class="max-h-36 font-mono" />
      <template v-if="status === 'playing'">
        <p>
          {{
            tries === 1
              ? tr('Última tentativa. Escolha um nome.', 'Last attempt. Choose a name.')
              : tr(
                  'Pergunte sobre uma pista ou escolha um nome. Cada ação usa uma tentativa.',
                  'Ask about one clue or pick a name. Each action costs one attempt.',
                )
          }}
        </p>
        <div class="choices" v-if="tries > 1">
          <button
            class="arcade-btn"
            v-for="(clue, i) in clues"
            :key="i"
            :disabled="questions.includes(i)"
            @click="query(i)"
          >
            {{ tr(clue.pt, clue.en) }}?
          </button>
        </div>
        <label
          >{{ tr('Quem está aqui?', 'Who is here?') }}
          <select v-model="input">
            <option value="">{{ tr('Escolha um nome', 'Choose a name') }}</option>
            <option v-for="(_, i) in names" :key="i" :value="name(i)">{{ name(i) }}</option>
          </select>
        </label>
        <form @submit.prevent="ask">
          <input
            v-model="input"
            :aria-label="tr('Pergunta ou nome', 'Question or name')"
            :placeholder="tr('Digite uma pista ou nome', 'Type a clue or name')"
            autocomplete="off"
          />
          <button class="arcade-btn arcade-btn-amber" :disabled="!input.trim()">
            {{
              identify(input) >= 0 || tries === 1
                ? tr('Confirmar', 'Confirm')
                : tr('Perguntar', 'Ask')
            }}
          </button>
        </form>
        <p role="status">
          {{
            notice === 'other'
              ? tr(
                  'Use uma das pistas acima por vez.',
                  'Use one of the clues above at a time.',
                )
              : notice === 'repeated'
                ? tr('Pista já consultada.', 'Already answered.')
                : notice === 'unknown'
                  ? tr('Escolha um nome da lista.', 'Pick a name from the list.')
                  : notice === 'wrong'
                    ? tr('Esse não é o espírito.', 'That is not the spirit.')
                    : ''
          }}
        </p>
      </template>
      <p v-else role="status">
        {{
          status === 'won'
            ? tr('Você identificou o espírito', 'You identified the spirit')
            : tr('Contato perdido', 'Contact lost')
        }}
        · {{ name(target) }}
      </p>
    </div>
    <div class="round-actions" v-if="mode !== 'intro'">
      <button
        class="arcade-btn arcade-btn-amber"
        v-if="status !== 'playing'"
        @click="restart"
      >
        {{ tr('Jogar de novo', 'Play again') }}
      </button>
      <button
        class="arcade-btn"
        @click="menu"
      >
        {{ tr('Trocar de jogo', 'Switch game') }}
      </button>
    </div>
  </CrtFrame>
</template>
<style scoped>
.modes,
.questions {
  display: grid;
  gap: 0.85rem;
}
.modes {
  justify-items: center;
  text-align: center;
  padding-block: 1rem;
}
.choices,
.round-actions,
form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}
.round-actions {
  justify-content: center;
  margin-top: 1rem;
}
form input {
  flex: 1 1 12rem;
}
select {
  display: block;
  background: #102520;
  color: #f3e9d2;
  margin-top: 0.3rem;
  padding: 0.45rem;
  min-height: 44px;
  width: 100%;
  border: 1px solid #708471;
  border-radius: 0.3rem;
}
</style>
