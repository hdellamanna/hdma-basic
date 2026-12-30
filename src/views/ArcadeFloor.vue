<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { GAMES } from '../data/games'
import { useLocaleStore } from '../stores/locale'
import ArcadeIcon from '../components/ArcadeIcon.vue'
import GameLibrary from '../components/GameLibrary.vue'
import MarqueePosters from '../components/MarqueePosters.vue'
import { pavilionSizes, pavilionSrcset, mobileMedia, mobileImage } from '../data/pavilion'
const locale = useLocaleStore()
const router = useRouter()
const route = useRoute()
const tr = (pt: string, en: string) => (locale.isPt ? pt : en)
const games = GAMES.filter((game) => game.manualId !== 'apple-logo')
function shuffle() {
  const game = games[Math.floor(Math.random() * games.length)]
  void router.push({ name: 'edition', params: { id: game.id } })
}
</script>
<template>
  <div class="floor">
    <section class="exposition" aria-labelledby="floor-title">
      <div class="exposition-inner">
        <div class="exposition-print">
          <picture>
            <source :media="mobileMedia" :srcset="mobileImage" />
            <img
              src="/images/floor/exposition-1440.avif"
              :srcset="pavilionSrcset"
              :sizes="pavilionSizes"
              width="1440"
              height="600"
              fetchpriority="high"
              alt=""
            />
          </picture>
          <RouterLink
            class="rocket"
            to="/remasters/moonlander"
            :aria-label="tr('Jogar Moonlander', 'Play Moonlander')"
            ><span>Moonlander <ArcadeIcon name="play" /></span
          ></RouterLink>
        </div>
        <div class="exposition-type">
          <h1 id="floor-title">
            {{ tr('Fliperama', 'Arcade') }}
            <span>
              <svg
                v-for="i in 2"
                :key="i"
                viewBox="0 0 130 64"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M4 33C24 20 29 46 66 35S107 8 123 13C137 18 113 35 111 21M34 39C60 55 88 35 103 24M53 28Q82 24 93 9M86 45Q97 32 113 32"
                />
                <path
                  fill="currentColor"
                  stroke="none"
                  d="M0 33Q12 31 14 22Q15 31 27 33Q15 35 14 44Q12 35 0 33ZM36 31C59 11 69 22 81 10C66 29 53 20 36 31M65 48Q89 47 106 35Q88 52 65 48Z"
                />
              </svg>
              <b>2000</b>
            </span>
          </h1>
          <p>
            {{
              tr(
                `${games.length} jogos dos manuais de BASIC dos anos 80. Jogue os clássicos ou descubra os remasters.`,
                `${games.length} games from the BASIC books of the ’80s. Play the classics or try the remasters.`,
              )
            }}
          </p>
          <div class="floor-actions">
            <RouterLink :to="{ path: '/', hash: '#classicos', query: route.name === 'floor' ? route.query : {} }" class="start-key"
              ><ArcadeIcon name="play" />{{
                tr('Escolher jogo', 'Choose a game')
              }}</RouterLink
            >
            <button type="button" @click="shuffle">
              <ArcadeIcon name="dice" />{{ tr('Surpreenda-me', 'Surprise me') }}
            </button>
          </div>
        </div>
      </div>
    </section>
    <div class="reading-room">
      <GameLibrary>
        <section class="featured" aria-labelledby="featured-games">
          <div class="room-heading">
            <h2 id="featured-games">{{ tr('Em destaque', 'Featured games') }}</h2>
            <RouterLink to="/remasters"
              >{{ tr('Ver remasters', 'All remasters') }} <ArcadeIcon name="arrow"
            /></RouterLink>
          </div>
          <MarqueePosters />
        </section>
      </GameLibrary>
    </div>
  </div>
</template>
<style scoped src="./arcade-floor.css"></style>
