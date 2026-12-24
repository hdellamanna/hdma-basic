<script setup lang="ts">
import { useLocaleStore } from '../stores/locale'
import ArcadeIcon from './ArcadeIcon.vue'
const locale = useLocaleStore()
const posters = [
  {
    image: 'lune',
    route: '/remastered',
    pt: 'Correio Lunar',
    en: 'Lunar Courier',
    caption: ['Pilotagem', 'Driving'],
  },
  {
    image: 'vitral',
    route: '/remasters/gustavus',
    pt: 'O Vitral de Gustavus',
    en: 'Gustavus’ Stained Glass',
    caption: ['Estratégia', 'Strategy'],
  },
  {
    image: 'astron',
    route: '/remasters/space-mines',
    pt: 'Bolsa de Astron',
    en: 'Astron Exchange',
    caption: ['Simulação', 'Simulation'],
  },
  {
    image: 'temps',
    route: '/remasters/trip-into-the-future',
    pt: 'Observatório do Tempo',
    en: 'Time Observatory',
    caption: ['Ciência', 'Science'],
  },
]
</script>
<template>
  <ul class="poster-row">
    <li v-for="item in posters" :key="item.image">
      <RouterLink :to="item.route">
        <div class="poster-art">
          <img
            :src="'/images/floor/' + item.image + '.avif'"
            width="576"
            height="382"
            decoding="async"
            alt=""
          />
          <div class="poster-play"><ArcadeIcon name="play" /></div>
        </div>
        <strong>{{ locale.isPt ? item.pt : item.en }}</strong>
        <span>{{ item.caption[locale.isPt ? 0 : 1] }}</span>
      </RouterLink>
    </li>
  </ul>
</template>
