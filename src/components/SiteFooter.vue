<script setup lang="ts">
import { useLocaleStore } from '../stores/locale'
import { t } from '../i18n/strings'
import ArcadeIcon from './ArcadeIcon.vue'
const locale = useLocaleStore()
</script>
<template>
  <footer class="arcade-footer" @keydown.stop @keyup.stop>
    <div>
      <a href="https://dellamanna.org/">Nexus · Della Manna <ArcadeIcon name="arrow" /></a>
      <p>{{ t('copyright', locale.current) }}</p>
      <RouterLink to="/about">{{ locale.isPt ? 'Créditos' : 'Credits' }}</RouterLink>
    </div>
  </footer>
</template>
