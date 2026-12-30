<script setup lang="ts">
import BookLink from '../components/BookLink.vue'
import { MANUALS, USBORNE_URL } from '../data/manuals'
import { GAMES } from '../data/games'
import { useLocaleStore } from '../stores/locale'
import ArcadeIcon from '../components/ArcadeIcon.vue'
const locale = useLocaleStore()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
const shelf = MANUALS.flatMap((m) => m.source ? [{
  id: m.id,
  year: m.year,
  source: m.source,
  count: GAMES.filter((g) => g.manualId === m.id).length,
}] : [])
</script>
<template>
  <div class="reading-room">
    <h1>{{ tr('Manuais originais', 'Original manuals') }}</h1>
    <p class="lead">
      {{
        tr(
          'Escolha um livro para jogar. Sete originais estão disponíveis em inglês. Para MSX, consulte a ficha do museu.',
          'Choose a book to play its games. Read seven originals in English or explore the museum record for MSX.',
        )
      }}
    </p>
    <a class="library-back" :href="USBORNE_URL" rel="noreferrer">
      {{ tr('Livros de programação da Usborne', 'Usborne computer books') }} ↗
    </a>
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
          <h2 :lang="book.source.kind === 'edition' ? 'en' : 'pt-BR'">{{ book.source.title }}</h2>
        </RouterLink>
        <div>
          <RouterLink
            :to="'/manual/' + book.id"
            :aria-label="
              tr('Ver jogos', 'See games') + ' · ' + book.source.title
            "
            >{{ tr('Ver jogos', 'See games') }} <ArcadeIcon name="arrow"
          /></RouterLink>
          <BookLink :source="book.source" />
        </div>
      </article>
    </div>
  </div>
</template>
