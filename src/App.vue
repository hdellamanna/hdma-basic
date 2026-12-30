<script setup lang="ts">
import { onMounted, onUnmounted, watchEffect } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { useAudio } from './composables/useAudio'
import { GAMES } from './data/games'
import { MANUALS } from './data/manuals'
import TopBar from './components/TopBar.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useLocaleStore } from './stores/locale'
import './arcade.css'
import './library.css'

const { unlock } = useAudio()
const locale = useLocaleStore()

function removeUnlockListeners() {
  window.removeEventListener('pointerdown', unlockOnce)
  window.removeEventListener('keydown', unlockOnce)
}

function unlockOnce() {
  unlock()
  removeUnlockListeners()
}

const route = useRoute()
watchEffect(() => {
  const lang = locale.current
  const pt = locale.isPt
  const game = GAMES.find((g) => g.id === (route.params.gameId || route.params.id))
  const titles: Record<string, string> = {
    floor: pt ? 'Fliperama 2000' : 'Arcade 2000',
    about: pt ? 'História' : 'History',
    downloads: pt ? 'Manuais' : 'Manuals',
    manual: MANUALS.find((m) => m.id === route.params.id)?.i18n[lang].title || '',
    collection: pt ? 'Salão Remastered' : 'Remastered Hall',
    remastered: pt ? 'Correio Lunar' : 'Lunar Courier',
    edition: (game?.i18n[lang].title || '') + ' · Remastered',
    play: (game?.i18n[lang].title || '') + (pt ? ' · Clássico' : ' · Classic'),
  }
  document.title = (titles[String(route.name)] || 'Fliperama 2000') + ' — Nexus · Della Manna :: BASIC'
  document
    .querySelector('link[rel=canonical]')
    ?.setAttribute('href', 'https://basic.dellamanna.org' + route.path)
})

onMounted(() => {
  window.addEventListener('pointerdown', unlockOnce)
  window.addEventListener('keydown', unlockOnce)
})
onUnmounted(removeUnlockListeners)
</script>

<template>
  <div class="arcade-app">
    <a href="#conteudo" class="skip-link">{{
      locale.isPt ? 'Pular para o conteúdo' : 'Skip to content'
    }}</a>
    <header><TopBar /></header>
    <main id="conteudo" tabindex="-1">
      <RouterView v-slot="{ Component, route }">
        <div :class="route.name === 'floor' ? 'floor-page' : 'arcade-page'">
          <component :is="Component" :key="route.path" />
        </div>
      </RouterView>
    </main>
    <SiteFooter />
  </div>
</template>
