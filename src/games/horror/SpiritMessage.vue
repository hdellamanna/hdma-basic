<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocaleStore } from '../../stores/locale'
const locale = useLocaleStore()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
const emit = defineEmits<{ finish: [result: 'won' | 'lost'] }>()
const words = locale.isPt
  ? [
      'LUA',
      'NORTE',
      'NEVOA',
      'NOITE',
      'VELA',
      'PORTA',
      'ESPELHO',
      'SOMBRA',
      'RETRATO',
      'PEDRA',
      'GATO',
      'VULTO',
    ]
  : [
      'MOON',
      'NORTH',
      'FOG',
      'NIGHT',
      'CANDLE',
      'DOOR',
      'MIRROR',
      'SHADOW',
      'PICTURE',
      'STONE',
      'CAT',
      'GHOST',
    ]
const message = words[Math.floor(Math.random() * words.length)]
const index = ref(0)
const entry = ref('')
const attempts = ref(3)
const end = ref(false)
const repeat = ref(0)
const reading = computed(() => index.value < message.length)
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const letters = Array.from(alphabet, (value, i) => {
  const side = Math.floor(i / 7),
    at = i % 7
  return { value, row: [1, at + 1, 8, 8 - at][side], col: [at + 1, 8, 8 - at, 1][side] }
})
function replay() {
  if (repeat.value || end.value) return
  index.value = 0
  repeat.value++
  entry.value = ''
}
function answer() {
  if (end.value || reading.value || !entry.value.trim()) return
  const guess = entry.value
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
  if (guess === message) {
    end.value = true
    emit('finish', 'won')
  } else if (!--attempts.value) {
    end.value = true
    emit('finish', 'lost')
  }
  entry.value = ''
}
</script>
<template>
  <div class="spirit-message">
    <p>
      {{
        tr(
          'Guarde as letras que a estrela ilumina. No fim, escreva a palavra.',
          'Remember the letters lit by the star. Type the word at the end.',
        )
      }}
    </p>
    <div class="alphabet-board" aria-hidden="true">
      <span
        v-for="cell in letters"
        :key="cell.value"
        :class="{ lit: message[index] === cell.value }"
        :style="{ gridRow: cell.row, gridColumn: cell.col }"
        >{{ cell.value }}</span
      >
      <div class="oracle">
        <span v-if="reading" :key="index">✦ {{ message[index] }}</span>
        <span v-else>{{ end ? message : '?' }}</span>
        <small>{{ Math.min(index + 1, message.length) }} / {{ message.length }}</small>
      </div>
    </div>
    <p class="sr-only" role="status">
      {{
        reading
          ? tr('Letra', 'Letter') + ' ' + (index + 1) + ' · ' + message[index]
          : tr('Fim da sequência', 'End of sequence')
      }}
    </p>
    <button v-if="reading" type="button" class="arcade-btn arcade-btn-amber" @click="index++">
      {{
        index + 1 === message.length
          ? tr('Responder', 'Answer')
          : tr('Próxima letra', 'Next letter')
      }}
    </button>
    <form v-else-if="!end" @submit.prevent="answer">
      <label
        >{{ tr('Mensagem', 'Message')
        }}<input
          v-model="entry"
          required
          autocomplete="off"
          autocapitalize="characters"
          :maxlength="message.length + 2"
      /></label>
      <p role="status">
        {{ attempts < 3 ? tr('Tente outra palavra. ', 'Try another word. ') : ''
        }}{{ tr('Tentativas', 'Attempts') }} · {{ attempts }}
      </p>
      <div class="message-actions">
        <button class="arcade-btn arcade-btn-amber" :disabled="!entry.trim()">
          {{ tr('Confirmar', 'Confirm') }}
        </button>
        <button
          type="button"
          class="arcade-btn"
          :disabled="repeat >= 1"
          @click="replay"
        >
          {{ tr('Rever uma vez', 'Replay once') }}
        </button>
      </div>
    </form>
    <p v-else role="status">
      {{
        attempts
          ? tr('Mensagem decifrada', 'Message decoded')
          : tr('Contato perdido', 'Contact lost')
      }}
      · {{ message }}
    </p>
  </div>
</template>
<style scoped>
.spirit-message {
  display: grid;
  gap: 1rem;
  justify-items: center;
  text-align: center;
}
.alphabet-board {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(8, 1fr);
  place-items: stretch;
  width: min(100%, 21rem);
  aspect-ratio: 1;
  container-type: inline-size;
  color: #b6d5c4;
  line-height: 1;
  font-family: var(--reader-mono);
}
.alphabet-board > span,
.oracle {
  display: grid;
  place-items: center;
}
.alphabet-board .lit {
  border-radius: 50%;
  background: #ffdc85;
  color: #102820;
  font-weight: 700;
}
.oracle {
  grid-area: 2 / 2 / 8 / 8;
  border: 1px solid #567d72;
  border-radius: 50%;
  align-content: center;
  gap: 0.75rem;
  color: #ffe3b2;
  background: #0d201f;
}
.oracle span {
  font-size: min(8cqw, 1.7rem);
}
.oracle small {
  font-size: 1rem;
}
form {
  width: min(100%, 22rem);
  display: grid;
  gap: 0.75rem;
}
input {
  width: 100%;
  margin-top: 0.4rem;
}
.message-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
}
</style>
