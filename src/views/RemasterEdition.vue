<script setup lang="ts">
import '../remasters/cabinet.css'
import { MANUALS } from '../data/manuals'
import ArcadeIcon from '../components/ArcadeIcon.vue'
import ManualPage from '../components/ManualPage.vue'
import { computed, defineAsyncComponent, ref } from 'vue'
import { useRoute } from 'vue-router'
import { GAMES } from '../data/games'
import { missions } from '../remasters/catalog'
import { classicGames } from '../games/loaders'
import { useLocaleStore } from '../stores/locale'
const route = useRoute(),
  locale = useLocaleStore()
const game = GAMES.find((g) => g.id === route.params.id)!
const mission = missions[game.id]
const focusMode = ref(false)
const manual = MANUALS.find((book) => book.id === game.manualId)!
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
const engines = {
  flight: () => import('../remasters/FlightGame.vue'),
  expedition: () => import('../remasters/ExpeditionGame.vue'),
  console: () => import('../remasters/ConsoleGame.vue'),
  table: classicGames[game.id],
}
const specials = {
  gustavus: defineAsyncComponent(() => import('../remasters/GustavusGlass.vue')),
  'space-mines': defineAsyncComponent(() => import('../remasters/AstronExchange.vue')),
  'trip-into-the-future': defineAsyncComponent(
    () => import('../remasters/TimeObservatory.vue'),
  ),
}
const titles: Record<string, [string, string, string, string]> = {
  gustavus: ['O vitral', 'The stained glass', 'Quadrados', 'Dots and boxes'],
  'space-mines': [
    'Bolsa de Astron',
    'Astron Exchange',
    'Desarme orbital',
    'Orbital disposal',
  ],
  'trip-into-the-future': [
    'Observatório do Tempo',
    'Time Observatory',
    'Sequência de portais',
    'Portal sequence',
  ],
}
const special = specials[game.id as keyof typeof specials]
const showSpecial = ref(Boolean(special))
const specialPosters: Record<string, string> = {
  gustavus: 'vitral',
  'space-mines': 'astron',
  'trip-into-the-future': 'temps',
}
const poster = computed(() =>
  showSpecial.value
    ? '/images/floor/' + specialPosters[game.id] + '.avif'
    : '/images/salons/' + game.manualId + '.webp',
)
const Cabinet = defineAsyncComponent(
  game.id === 'intergalactic-games'
    ? () => import('../remasters/OrbitalRelay.vue')
    : engines[mission.kind],
)
const rule = computed(() => mission.rule[locale.isPt ? 0 : 1])
</script>
<template>
  <section
    class="edition remaster-cabinet"
    :class="{ 'in-focus': focusMode }"
    :data-engine="mission.kind"
  >
    <nav
      class="cabinet-path"
      @keydown.stop
      @keyup.stop
      :aria-label="tr('Navegação do jogo', 'Game navigation')"
    >
      <RouterLink to="/remasters" :aria-label="tr('Salão Remastered', 'Remastered Hall')">
        <ArcadeIcon name="back" />
        <span class="long-label">{{ tr('Salão Remastered', 'Remastered Hall') }}</span>
        <span class="short-label">Remastered</span>
      </RouterLink>
      <RouterLink
        :to="{
          name: 'play',
          params: { manualId: game.manualId, gameId: game.id },
        }"
      >
        <span class="long-label">{{ tr('Edição clássica', 'Classic edition') }}</span>
        <span class="short-label">{{ tr('Clássica', 'Classic') }}</span>
        <ArcadeIcon name="arrow" />
      </RouterLink>
      <button
        class="cabinet-focus"
        type="button"
        :aria-pressed="focusMode"
        @click="focusMode = !focusMode"
      >
        <ArcadeIcon :name="focusMode ? 'close' : 'expand'" />
        {{ focusMode ? tr('Sair do foco', 'Exit focus') : tr('Modo foco', 'Focus mode') }}
      </button>
    </nav>
    <div class="cabinet-spread">
      <header class="cabinet-poster">
        <div class="cabinet-engraving" aria-hidden="true">
          <img :src="poster" width="420" height="420" alt="" />
        </div>
        <div class="cabinet-caption">
          <h1>{{ game.i18n[locale.current].title }}</h1>
          <p>{{ manual.year }} · {{ manual.i18n[locale.current].title }}</p>
        </div>
      </header>
      <div class="cabinet-stage">
        <div
          v-if="special"
          class="mission-picker"
          role="group"
          :aria-label="tr('Escolher missão', 'Select mission')"
        >
          <button type="button" :aria-pressed="showSpecial" @click="showSpecial = true">
            {{ titles[game.id][locale.isPt ? 0 : 1] }}
          </button>
          <button type="button" :aria-pressed="!showSpecial" @click="showSpecial = false">
            {{ titles[game.id][locale.isPt ? 2 : 3] }}
          </button>
        </div>
        <p v-if="!showSpecial" class="cabinet-objective">{{ rule }}</p>
        <component v-if="showSpecial" :is="special" />
        <Cabinet v-else :id="game.id" :remastered="true" />
        <RouterLink v-if="game.id === 'moonlander'" class="edition-link" to="/remastered">
          {{ tr('Missão extra · Correio Lunar', 'Bonus mission · Lunar Courier') }}
          ↗
        </RouterLink>
      </div>
    </div>
    <ManualPage :game="game" />
  </section>
</template>

<style scoped>
.cabinet-path a { gap: .35rem; }
.short-label { display: none; }
@media (max-width: 25rem) {
  .cabinet-path .long-label { display: none; }
  .cabinet-path .short-label { display: inline; }
  .cabinet-path a svg { width: 1rem; }
  .remaster-cabinet.edition { padding-top: 0; }
  .cabinet-path { justify-content: space-between; }
}
.cabinet-focus {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  color: var(--brass);
  min-width: 44px;
  min-height: 44px;
}
.cabinet-focus:hover {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
.remaster-cabinet.in-focus
  :is(
    .cabinet-engraving,
    .cabinet-caption p,
    .manual-source,
    .cabinet-path a,
    .edition-link
  ) {
  display: none;
}
.remaster-cabinet.in-focus {
  max-width: 62rem;
}
.in-focus .cabinet-spread {
  display: block;
}
.in-focus .cabinet-poster {
  background: none;
  color: var(--paper);
  border: 0;
  padding: 0;
  display: block;
}
.in-focus .cabinet-caption {
  padding: 0.4rem 0 0.75rem;
}
.in-focus .cabinet-caption h1 {
  color: var(--paper);
  font-size: clamp(1.9rem, 3.4vw, 3.1rem);
}
.in-focus .cabinet-path {
  float: right;
  margin-left: 0.75rem;
}
.in-focus .cabinet-stage {
  clear: both;
}
@media (max-width: 40rem) {
  .remaster-cabinet .cabinet-path {
    gap: 0.2rem;
    font-size: 0.85rem;
  }
  .remaster-cabinet:not(.in-focus) .cabinet-focus {
    font-size: 0;
    gap: 0;
  }
}
</style>
