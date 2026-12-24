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
      <svg
        viewBox="0 0 44 42"
        width="42"
        height="40"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        aria-hidden="true"
      >
        <path d="M3 33Q1 13 21 2Q41 13 39 33L21 40ZM7 31Q7 16 21 7Q35 16 35 31L21 36Z" />
        <circle cx="21" cy="16.5" r="4.5" fill="#f07350" />
        <path d="M21 21v6m-7-1h14l2 4-9 2-9-2zM2 18l5 3M40 18l-5 3" />
      </svg>
      HDMA <span>BASIC</span>
    </RouterLink>
    <div class="arcade-nav-links">
      <RouterLink
        to="/#classicos"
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
          :aria-label="language === 'en' ? 'EN · English' : 'PT · Português do Brasil'"
          :aria-pressed="locale.current === language"
          @click="locale.set(language)"
        >
          {{ language === 'en' ? 'EN' : 'PT' }}
        </button>
      </div>
    </div>
  </nav>
</template>
