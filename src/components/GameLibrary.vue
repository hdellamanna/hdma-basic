<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { GAMES } from '../data/games'
import { MANUALS } from '../data/manuals'
import { useLocaleStore } from '../stores/locale'
import { useArcadeRecord } from '../composables/useArcadeRecord'
import ArcadeIcon from './ArcadeIcon.vue'
const props = defineProps<{ manual?: string; remasters?: boolean }>()
const locale = useLocaleStore()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
const router = useRouter()
const route = useRoute()
const search = ref<HTMLInputElement>()
const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'
const favoriteFilter = ref<HTMLButtonElement>()
const more = ref<HTMLButtonElement>()
function focusSearch(event: KeyboardEvent) {
  if (!search.value || event.defaultPrevented || event.altKey || event.isComposing) return
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    search.value.focus()
    search.value.select()
    search.value.scrollIntoView({ block: 'center' })
  }
}
onMounted(() => window.addEventListener('keydown', focusSearch))
onUnmounted(() => window.removeEventListener('keydown', focusSearch))

const key = 'hdma:favorites:v1'
const favorites = ref(new Set<string>())
try {
  const saved: unknown = JSON.parse(localStorage.getItem(key) || '[]')
  if (Array.isArray(saved))
    favorites.value = new Set(saved.filter((id) => GAMES.some((game) => game.id === id)))
} catch {
  /* Always allow a private, temporary list. */
}
function toggle(id: string) {
  const previousIndex = onlyFavorites.value
    ? matches.value.findIndex(({ game }) => game.id === id) : -1
  if (favorites.value.has(id)) favorites.value.delete(id)
  else favorites.value.add(id)
  if (onlyFavorites.value && !favorites.value.has(id)) {
    nextTick(() => {
      const filter = favoriteFilter.value
      const stars = filter?.closest('.library')?.querySelectorAll<HTMLButtonElement>('.save-game')
      if (stars?.length) stars[Math.min(previousIndex, stars.length - 1)]?.focus()
      else filter?.focus()
    })
  }
  try {
    localStorage.setItem(key, JSON.stringify([...favorites.value]))
  } catch {
    /* Private session. */
  }
}
const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
const aliases: Record<string, string> = {
  'space-mines': 'Bolsa de Astron Astron Exchange',
  gustavus: 'O Vitral de Gustavus Stained Glass',
  'trip-into-the-future': 'Observatório do Tempo Time Observatory',
}
const entries = GAMES.filter((g) => !props.manual || g.manualId === props.manual).map(
  (game) => {
    const book = MANUALS.find((m) => m.id === game.manualId)!
    const terms = normalize(
      [
        game.id,
        game.year,
        game.i18n.en.title,
        game.i18n['pt-BR'].title,
        book.source?.title ?? '',
        book.i18n.en.title,
        book.i18n['pt-BR'].title,
        aliases[game.id],
        book.id,
      ].join(' '),
    )
    return { game, book, terms }
  },
)
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const onlyFavorites = ref(route.query.f === '1')
const selected = ref(MANUALS.find((m) => m.id === route.query.book)?.id || '')
const showAll = ref(route.query.all === '1')
watch(() => route.query, (current) => {
  query.value = typeof current.q === 'string' ? current.q : ''
  onlyFavorites.value = current.f === '1'
  selected.value = MANUALS.find((book) => book.id === current.book)?.id || ''
  showAll.value = current.all === '1'
})
function update() {
  void router.replace({
    path: route.path,
    hash: route.hash,
    query: {
      ...route.query,
      q: query.value || undefined,
      f: onlyFavorites.value ? '1' : undefined,
      book: selected.value || undefined,
      all: showAll.value ? '1' : undefined,
    },
  })
}
function toggleFavorites() {
  onlyFavorites.value = !onlyFavorites.value
  update()
}
function toggleAll() {
  showAll.value = !showAll.value
  update()
  nextTick(() => {
    const list = more.value?.closest('.library')
    if (!list) return
    if (!showAll.value) {
      more.value?.focus()
      more.value?.scrollIntoView({ block: 'nearest' })
      return
    }
    const first = list.querySelectorAll<HTMLButtonElement>('.save-game')[visible.value.length]
    first?.focus({ preventScroll: true })
    first?.closest('li')?.scrollIntoView({ block: 'center' })
  })
}
function clear() {
  query.value = ''
  onlyFavorites.value = false
  selected.value = ''
  update()
  search.value?.focus()
}
function clearText() {
  query.value = ''
  update()
  search.value?.focus()
}
const matches = computed(() => {
  const terms = normalize(query.value).split(' ')
  return entries.filter(
    ({ game, terms: index }) =>
      (!onlyFavorites.value || favorites.value.has(game.id)) &&
      (props.manual || !selected.value || selected.value === game.manualId) &&
      terms.every((term) => index.includes(term)),
  )
})
const filtered = computed(
  () => !!query.value.trim() || onlyFavorites.value || !!selected.value,
)
const visible = computed(() =>
  filtered.value || props.manual || props.remasters
    ? matches.value
    : matches.value.slice(0, 8),
)
const extraKeys: Record<string, string> = {
  'space-mines': 'astron',
  gustavus: 'vitral',
  'trip-into-the-future': 'observatory',
}
const courierMatch = computed(
  () =>
    !props.manual &&
    !!query.value.trim() &&
    !onlyFavorites.value &&
    !selected.value &&
    normalize(query.value)
      .split(' ')
      .every((term) => 'correio lunar lunar courier'.includes(term)),
)
const total = computed(() => matches.value.length + Number(courierMatch.value))

const groups = computed(() =>
  MANUALS.map((book) => ({
    book,
    items: (showAll.value ? matches.value : visible.value).filter((e) => e.book === book),
  })).filter((group) => group.items.length),
)
const level = (n: number) =>
  tr(
    ['Muito fácil', 'Fácil', 'Médio', 'Difícil', 'Muito difícil'][n - 1],
    ['Very easy', 'Easy', 'Medium', 'Hard', 'Very hard'][n - 1],
  )
</script>
<template>
  <section id="classicos" class="library" tabindex="-1" aria-labelledby="library-title">
    <div v-if="entries.length > 1" class="shelf-tools">
      <div class="search-box"
        ><ArcadeIcon name="search" /><input
          ref="search"
          v-model="query"
          type="search"
          :aria-label="tr('Buscar jogo ou manual', 'Search games or manuals')"
          :placeholder="tr('Buscar jogo ou manual', 'Search games or manuals')"
          maxlength="120"
          autocomplete="off"
          enterkeyhint="search"
          aria-keyshortcuts="Control+k Meta+k"
          @keydown.esc.prevent="clearText"
          @input="update"
      />
        <button v-if="query" type="button" class="erase-query" @click="clearText"
          :aria-label="tr('Limpar busca', 'Clear search')"><ArcadeIcon name="close" /></button>
        <kbd v-else aria-hidden="true">{{ shortcut }}</kbd>
      </div>
      <select
        v-if="!manual"
        v-model="selected"
        :aria-label="tr('Filtrar por manual', 'Filter by manual')"
        @change="update"
      >
        <option value="">{{ tr('Todos os manuais', 'All manuals') }}</option>
        <option v-for="book in MANUALS" :key="book.id" :value="book.id">
          {{ book.i18n[locale.current].title }}
        </option>
      </select>
      <button
        ref="favoriteFilter"
        class="fav-filter"
        type="button"
        :aria-pressed="onlyFavorites"
        @click="toggleFavorites"
      >
        <ArcadeIcon name="star" />{{ tr('Favoritos', 'Favorites') }}<span v-if="favorites.size" class="fav-total">{{ favorites.size }}</span>
      </button>
    </div>
    <div class="marquee" v-if="!filtered && $slots.default">
      <slot />
    </div>
    <div class="room-heading">
      <h2 id="library-title">
        {{
          manual ? tr('Neste volume', 'In this volume') : tr('Todos os jogos', 'All games')
        }}
      </h2>
      <RouterLink v-if="!manual" to="/downloads"
        ><ArcadeIcon name="book" />{{ tr('Biblioteca', 'Library') }}</RouterLink
      >
    </div>
    <div v-if="filtered" class="result-status">
      <p role="status">
        {{ total }}
        {{ total === 1 ? tr('resultado', 'result') : tr('resultados', 'results') }}
      </p>
      <button type="button" @click="clear">
        {{ tr('Limpar filtros', 'Clear filters') }}
      </button>
    </div>
    <RouterLink v-if="courierMatch" class="library-back" to="/remastered"
      ><ArcadeIcon name="play" />{{ tr('Correio Lunar', 'Lunar Courier') }}</RouterLink
    >
    <p v-if="!total" class="shelf-empty">
      {{
        onlyFavorites && !favorites.size
          ? tr(
              'Use a estrela ao lado de um título para guardá-lo aqui.',
              'Select the star next to a title to save it here.',
            )
          : tr(
              'Nenhum título encontrado. Tente outro nome ou manual.',
              'No matches. Try another title or book.',
            )
      }}
    </p>
    <section v-for="{ book, items } in groups" :key="book.id" class="game-group">
      <RouterLink v-if="!manual" class="book-label" :to="'/manual/' + book.id">
        <img
          :src="'/images/floor/books/' + book.id + '.webp'"
          v-if="book.source"
          width="60"
          height="60"
          loading="lazy"
          alt=""
        />
        <img
          src="/images/salons/apple-logo.webp"
          v-else
          width="60"
          height="60"
          loading="lazy"
          alt=""
        />
        <span
          >{{ book.i18n[locale.current].title }} <small>{{ book.year }}</small></span
        ><ArcadeIcon name="arrow" />
      </RouterLink>
      <ul>
        <li v-for="{ game } in items" :key="game.id">
          <button
            class="save-game"
            type="button"
            :aria-label="tr('Favorito', 'Favorite') + ' · ' + game.i18n[locale.current].title"
            :aria-pressed="favorites.has(game.id)"
            @click="toggle(game.id)"
          >
            <ArcadeIcon name="star" />
          </button>
          <div class="game-info">
            <strong>{{ game.i18n[locale.current].title }}</strong>
            <p>{{ game.i18n[locale.current].shortDesc }}</p>
            <small v-if="!manual" class="challenge">
              <svg width="48" height="12" viewBox="0 0 48 12" aria-hidden="true">
                <rect v-for="n in 5" :key="n" :x="(n-1)*10" :y="11-n*2" width="7" :height="n*2" rx="1"
                  :fill="n <= game.difficulty ? 'currentColor' : 'none'" stroke="currentColor" />
              </svg>
              {{ level(game.difficulty) }}
            </small>
            <small v-if="manual"
              >{{ level(game.difficulty) }} ·
              {{ game.i18n[locale.current].controlsHint }}</small
            >
            <small v-if="useArcadeRecord(game.id).plays.value" class="best-score"
              ><ArcadeIcon name="trophy" />{{ tr('Recorde', 'Best') }}
              {{ useArcadeRecord(game.id).best.value }}</small
            >
            <small
              v-if="extraKeys[game.id] && useArcadeRecord(extraKeys[game.id]).plays.value"
              class="best-score"
              ><ArcadeIcon name="trophy" />{{ tr('Missão extra', 'Bonus mission') }} ·
              {{ useArcadeRecord(extraKeys[game.id]).best.value }}</small
            >
          </div>
          <div class="play-links">
            <RouterLink
              v-if="!remasters"
              :aria-label="
                tr('Clássico', 'Classic') + ' · ' + game.i18n[locale.current].title
              "
              :to="'/play/' + book.id + '/' + game.id"
              >{{ tr('Clássico', 'Classic') }}</RouterLink
            >
            <RouterLink
              :aria-label="'Remastered · ' + game.i18n[locale.current].title"
              :to="'/remasters/' + game.id"
              ><ArcadeIcon name="play" />Remastered</RouterLink
            >
          </div>
        </li>
      </ul>
    </section>
    <button
      v-if="matches.length > visible.length"
      ref="more"
      class="more-games"
      type="button"
      @click="toggleAll"
    >
      {{
        showAll
          ? tr('Mostrar menos', 'Show fewer')
          : tr('Mostrar todos os títulos', 'Show all titles') + ' (' + matches.length + ')'
      }}
    </button>
    <div class="library-bottom" v-if="!manual">
      <RouterLink to="/play/apple-logo/apple-logo"
        >{{ tr('Oficina de Logo', 'Logo workshop') }} <ArcadeIcon name="arrow"
      /></RouterLink>
      <RouterLink to="/remastered"
        >{{ tr('Correio Lunar e código BASIC', 'Lunar Courier and BASIC source') }}
        <ArcadeIcon name="arrow"
      /></RouterLink>
    </div>
  </section>
</template>
