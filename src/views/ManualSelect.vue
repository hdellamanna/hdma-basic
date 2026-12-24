<script setup lang="ts">
import { useRoute } from 'vue-router'
import { MANUALS } from '../data/manuals'
import { useLocaleStore } from '../stores/locale'
import ArcadeIcon from '../components/ArcadeIcon.vue'
import GameLibrary from '../components/GameLibrary.vue'
const locale = useLocaleStore()
const route = useRoute()
const manual = MANUALS.find((m) => m.id === route.params.id)!
</script>
<template>
  <div v-if="manual" class="reading-room">
    <RouterLink class="library-back" to="/downloads"
      ><ArcadeIcon name="back" />{{ locale.isPt ? 'Manuais' : 'Manuals' }}</RouterLink
    >
    <div class="manual-intro">
      <img :src="'/images/salons/' + manual.id + '.webp'" width="300" height="300" alt="" />
      <div>
        <span class="press-date">{{ manual.year }} · {{ manual.publisher }}</span>
        <h1>{{ manual.i18n[locale.current].title }}</h1>
        <p>{{ manual.i18n[locale.current].blurb }}</p>
        <p class="book-author">{{ manual.authors.join(' · ') }}</p>
        <a
          v-if="manual.pdfPath"
          class="library-back"
          :href="manual.pdfPath"
          target="_blank"
          rel="noopener"
          ><ArcadeIcon name="book" />{{
            locale.isPt ? 'Ler manual original' : 'Read original manual'
          }}
          (PDF)</a
        >
      </div>
    </div>
    <GameLibrary :manual="manual.id" />
  </div>
</template>
