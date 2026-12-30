<script setup lang="ts">
import { computed } from 'vue'
import BookLink from '../components/BookLink.vue'
import { useRoute } from 'vue-router'
import { MANUALS } from '../data/manuals'
import { useLocaleStore } from '../stores/locale'
import ArcadeIcon from '../components/ArcadeIcon.vue'
import GameLibrary from '../components/GameLibrary.vue'
const locale = useLocaleStore()
const route = useRoute()
const manual = computed(() => MANUALS.find((m) => m.id === route.params.id))
</script>
<template>
  <div v-if="manual" class="reading-room">
    <RouterLink class="library-back" to="/downloads"
      ><ArcadeIcon name="back" />{{ locale.isPt ? 'Manuais' : 'Manuals' }}</RouterLink
    >
    <div class="manual-intro">
      <img :src="'/images/salons/' + manual.id + '.webp'" width="300" height="300" alt="" />
      <div>
        <span class="press-date">
          {{ manual.publisher }} ·
          <template v-if="manual.source && manual.source.kind !== 'edition'">
            {{ locale.isPt ? 'Original de' : 'Original work' }}
          </template>
          {{ manual.year }}
        </span>
        <h1 :lang="manual.source && manual.source.kind !== 'edition' ? 'pt-BR' : 'en'">
          {{ manual.source?.title ?? manual.i18n[locale.current].title }}
        </h1>
        <p>{{ manual.i18n[locale.current].blurb }}</p>
        <p class="book-author">{{ manual.authors.join(' · ') }}</p>
        <template v-if="manual.source">
          <p v-if="manual.source.kind !== 'edition'" class="edition-note">
            {{ locale.isPt ? 'Edição brasileira sem link público confirmado.' : 'No verified public link for the Brazilian edition.' }}
            {{ locale.isPt ? 'Original' : 'Original work' }} · <cite lang="en">{{ manual.source.originalTitle }}</cite>
          </p>
          <BookLink :source="manual.source" />
        </template>
      </div>
    </div>
    <GameLibrary :manual="manual.id" />
  </div>
</template>
