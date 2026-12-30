<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useLocaleStore } from '../stores/locale'
import { useAudio } from '../composables/useAudio'
import ArcadeIcon from './ArcadeIcon.vue'
const locale = useLocaleStore()
const route = useRoute()
const { muted, toggleMute } = useAudio()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
</script>
<template>
  <nav
    class="arcade-navigation"
    :aria-label="tr('Navegação principal', 'Main navigation')"
    @keydown.stop
    @keyup.stop
  >
    <RouterLink to="/" class="arcade-wordmark">
      <img src="/nexus.svg" width="44" height="44" alt="" />
      <span class="nexus-name">Nexus · Della Manna <b>:: BASIC</b></span>
    </RouterLink>
    <div class="arcade-nav-links">
      <RouterLink
        :to="{ path: '/', hash: '#classicos', query: route.name === 'floor' ? route.query : {} }"
        :aria-current="route.hash === '#classicos' ? 'location' : undefined"
        :class="{
          active:
            route.hash === '#classicos' || ['play', 'manual'].includes(String(route.name)),
        }"
        >{{ tr('Jogos', 'Games') }}</RouterLink
      >
      <RouterLink
        to="/remasters"
        :class="{
          active: ['edition', 'collection', 'remastered'].includes(String(route.name)),
        }"
        >Remastered</RouterLink
      >
      <RouterLink to="/downloads" :class="{ active: route.name === 'downloads' }">{{
        tr('Manuais', 'Manuals')
      }}</RouterLink>
      <RouterLink to="/about" :class="{ active: route.name === 'about' }">{{
        tr('História', 'History')
      }}</RouterLink>
    </div>
    <div class="arcade-settings">
      <button
        type="button"
        :aria-pressed="!muted"
        :aria-label="tr('Som', 'Sound')"
        :title="muted ? tr('Ligar som', 'Unmute') : tr('Silenciar', 'Mute')"
        @click="toggleMute"
      >
        <ArcadeIcon :name="muted ? 'muted' : 'sound'" />
      </button>
      <div class="arcade-languages" role="group" :aria-label="tr('Idioma', 'Language')">
        <button
          v-for="language in ['pt-BR', 'en'] as const"
          :key="language"
          type="button"
          :lang="language"
          :aria-label="language === 'en' ? 'EN · English' : 'PT-BR · Português do Brasil'"
          :aria-pressed="locale.current === language"
          @click="locale.set(language)"
        >
          {{ language === 'en' ? 'EN' : 'PT-BR' }}
        </button>
      </div>
    </div>
  </nav>
</template>
