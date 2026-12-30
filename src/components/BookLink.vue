<script setup lang="ts">
import { computed } from 'vue'
import type { BookSource } from '../types'
import { bookUrl } from '../data/manuals'
import { useLocaleStore } from '../stores/locale'

const props = defineProps<{ source: BookSource; page?: number }>()
const locale = useLocaleStore()
const label = computed(() => {
  switch (props.source.kind) {
    case 'edition': return locale.isPt ? 'Ler em inglês' : 'Read book'
    case 'original': return locale.isPt ? 'Original em inglês' : 'English original'
    case 'catalog': return locale.isPt ? 'Ficha do livro' : 'Book record'
  }
})
const title = computed(() =>
  props.source.kind === 'edition' ? props.source.title : props.source.originalTitle,
)
</script>
<template>
  <a
    class="book-link"
    :href="bookUrl(source, page)"
    target="_blank"
    rel="noopener noreferrer"
    hreflang="en"
    :aria-label="label + ' · ' + title + (locale.isPt ? ' (nova aba)' : ' (new tab)')"
  >
    {{ label }}<template v-if="page && source.kind !== 'edition'"> · {{ title }}</template>
    <span aria-hidden="true">↗</span>
  </a>
</template>
