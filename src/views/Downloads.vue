<script setup lang="ts">
import { MANUALS } from '../data/manuals'
import { GAMES } from '../data/games'
import { useLocaleStore } from '../stores/locale'
import ArcadeIcon from '../components/ArcadeIcon.vue'
const locale = useLocaleStore()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
const shelf = MANUALS.filter((m) => m.pdfPath).map((m) => ({
  ...m,
  count: GAMES.filter((g) => g.manualId === m.id).length,
}))
</script>
<template>
  <div class="reading-room">
    <h1>{{ tr('Manuais originais', 'Original manuals') }}</h1>
    <p class="lead">
      {{
        tr(
          'Escolha um volume para jogar ou baixe a digitalização completa em PDF.',
          'Pick a volume to play its games or download the full scan as a PDF.',
        )
      }}
    </p>
    <div class="book-shelf">
      <article v-for="book in shelf" :key="book.id">
        <RouterLink :to="'/manual/' + book.id">
          <img
            :src="'/images/salons/' + book.id + '.webp'"
            width="300"
            height="300"
            loading="lazy"
            alt=""
          />
          <span class="press-date"
            >{{ book.year }} · {{ book.count }}
            {{ book.count === 1 ? tr('jogo', 'game') : tr('jogos', 'games') }}</span
          >
          <h2>{{ book.i18n[locale.current].title }}</h2>
        </RouterLink>
        <div>
          <RouterLink
            :to="'/manual/' + book.id"
            :aria-label="
              tr('Ver jogos', 'See games') + ' · ' + book.i18n[locale.current].title
            "
            >{{ tr('Ver jogos', 'See games') }} <ArcadeIcon name="arrow"
          /></RouterLink>
          <a
            :href="book.pdfPath"
            :aria-label="
              tr('Baixar PDF', 'Download PDF') + ' · ' + book.i18n[locale.current].title
            "
            download
            ><ArcadeIcon name="download" />PDF</a
          >
        </div>
      </article>
    </div>
  </div>
</template>
