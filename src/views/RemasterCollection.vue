<script setup lang="ts">
import { useLocaleStore } from '../stores/locale'
import GameLibrary from '../components/GameLibrary.vue'
import MarqueePosters from '../components/MarqueePosters.vue'
const locale = useLocaleStore()
</script>
<template>
  <div class="reading-room">
    <h1>{{ locale.isPt ? 'Salão Remastered' : 'Remastered Hall' }}</h1>
    <GameLibrary remasters>
      <MarqueePosters />
    </GameLibrary>
  </div>
</template>
