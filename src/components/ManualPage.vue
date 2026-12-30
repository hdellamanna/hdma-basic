<script setup lang="ts">
import { computed } from 'vue'
import { originals } from '../data/originals'
import { MANUALS, USBORNE_URL, viewerPage } from '../data/manuals'
import { useLocaleStore } from '../stores/locale'
import type { GameManifest } from '../types'
import ArcadeIcon from './ArcadeIcon.vue'
import BookLink from './BookLink.vue'

const props = defineProps<{ game: GameManifest }>()
const locale = useLocaleStore()
const listing = computed(() => originals[props.game.id])
const manual = computed(() => MANUALS.find((book) => book.id === props.game.manualId))
const page = computed(() => {
  const source = manual.value?.source
  return source && listing.value && (viewerPage(source, listing.value.page) ?? listing.value.page)
})
</script>
<template>
  <aside v-if="manual?.source && listing" class="manual-source">
    <span class="source-leaf" aria-hidden="true"><ArcadeIcon name="book" />{{ page }}</span>
    <div class="source-story">
      <strong :lang="manual.source.kind === 'edition' ? 'en' : 'pt-BR'">
        {{ manual.source.title }}
      </strong>
      <span>{{ locale.isPt ? listing.pt : listing.en }}</span>
      <span class="source-cite">
        {{ manual.authors.join(' · ') }} ·
        <template v-if="manual.source.kind === 'edition'">
          {{ locale.isPt ? 'Página do visualizador' : 'Viewer page' }}
        </template>
        <template v-else>
          {{ locale.isPt ? 'Lutécia · referência BR, p.' : 'Lutécia · Brazilian reference, p.' }}
        </template>
        {{ page }}
      </span>
      <div class="source-links">
        <BookLink :source="manual.source" :page="listing.page" />
        <a v-if="manual.source.kind !== 'catalog'" :href="USBORNE_URL" target="_blank" rel="noopener noreferrer">
          Usborne Publishing <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </aside>
</template>
