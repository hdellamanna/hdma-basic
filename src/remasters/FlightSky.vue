<script setup lang="ts">
const props = defineProps<{ id: string }>()
const sea = props.id === 'iceberg'
const ground = ['supersonic-bomber', 'missile', 'pirate-dogfight'].includes(
  props.id,
)
const gallery: Record<string, [string, string, string]> = {
  'asteroid-belt': ['#102d3b', '#254b52', '#bb8569'],
  'alien-snipers': ['#28213a', '#51414d', '#b67d96'],
  'robot-invaders': ['#142c35', '#344f50', '#bf9969'],
  'star-trek': ['#132c40', '#275462', '#8d9fac'],
  'monsters-of-galacticon': ['#24283b', '#3f5554', '#a99469'],
  'pirate-dogfight': ['#244c57', '#9b8166', '#e8bb88'],
  'supersonic-bomber': ['#263d49', '#977665', '#e4b480'],
  missile: ['#1d3947', '#93665c', '#eac08a'],
  iceberg: ['#2b535e', '#668c8c', '#e6d29c'],
}
const [zenith, horizon, planet] = gallery[props.id]
const stars = Array.from({ length: 78 }, (_, i) => ({
  x: ((i * 149 + i * i * 7 + 13) % 262) + 1,
  y: ((i * 67 + i * i * 3 + 9) % 196) + 1,
  size: [0.65, 0.85, 1.25, 0.78, 0.7][i % 5],
}))
</script>
<template>
  <g aria-hidden="true" class="flight-sky">
    <defs>
      <linearGradient :id="'sky-' + id" x2="0" y2="1">
        <stop :stop-color="zenith" /><stop offset="1" :stop-color="horizon" />
      </linearGradient>
      <radialGradient :id="'planet-' + id" cx=".3" cy=".25" r=".8">
        <stop :stop-color="planet" /><stop offset="1" stop-color="#395354" />
      </radialGradient>
    </defs>
    <rect width="264" height="212" :fill="'url(#sky-' + id + ')'" />
    <template v-if="sea">
      <circle cx="202" cy="30" r="10" fill="#eccd94" />
      <path
        d="m0 54 16-16 10 5 28-26 18 21 24-10 22 12 40-8 28 13 37-26 21 15 20-13v42H0Z"
        fill="#b2c6bc"
      />
      <path
        d="m0 54 27-6 27-31-6 21 8-5 7 10 10-5 23-10-7 14 25 3 44-13-12 15 39-2 38-26-8 18 29-3 20-13v42H0Z"
        fill="#638c8e"
      />
      <path d="M0 50q60-4 130 0t134-1v163H0Z" fill="#22505b" />
      <path
        v-for="i in 21"
        :key="i"
        :d="
          'm' +
          ((i * 83) % 254) +
          ' ' +
          (54 + ((i * 31) % 154)) +
          'q5-2 12 0t14 0'
        "
        stroke="#76a59e"
        opacity=".56"
        fill="none"
        stroke-width=".9"
      />
    </template>
    <template v-else-if="ground">
      <circle cx="198" cy="37" r="15" :fill="planet" />
      <path
        d="M0 72 27 56l28 5 34-28 30 25 17-6 18 8 28-20 26 10 34-16 22 9v54H0Z"
        fill="#58706d"
      />
      <path
        d="m0 86 29-14 28 3 32-15 27 7 31-5 28 8 30-9 28 4 31-9v156H0Z"
        fill="#2d514f"
      />
      <path
        d="M0 148q47-15 79-12t63-25q30-18 81-22l41-8M17 212q23-18 82-35t56-38 62-30l47-11"
        stroke="#72928a"
        opacity=".55"
        fill="none"
        stroke-width="2"
      />
      <path
        v-for="i in 16"
        :key="i"
        :d="
          'm' +
          ((i * 73) % 251) +
          ' ' +
          (93 + ((i * 17) % 109)) +
          ' 4-2 5 2-3 2Z'
        "
        fill="#858d74"
      />
    </template>
    <template v-else>
      <path
        d="M-26 122Q64 28 158 46t129-67"
        fill="none"
        stroke="#89a9a0"
        stroke-width="20"
        opacity=".10"
      />
      <path
        d="M-26 122Q64 28 158 46t129-67"
        fill="none"
        stroke="#b8ada8"
        stroke-width="7"
        opacity=".08"
      />
      <circle
        v-for="(star, i) in stars"
        :key="i"
        :cx="star.x"
        :cy="star.y"
        :r="star.size"
        :fill="i % 3 === 0 ? '#f9d9ad' : '#c5e6dc'"
        :opacity="i % 3 === 0 ? '.85' : '.62'"
      />
      <path
        d="M39 22v7m-3.5-3.5h7m88-14v5m-2.5-2.5h5m89 81v7m-3.5-3.5h7M74 143v5m-2.5-2.5h5"
        stroke="#e2e5ca"
        stroke-width=".8"
      />
      <circle cx="201" cy="37" r="19" :fill="'url(#planet-' + id + ')'" />
      <path
        d="M184 29q13-7 27-5m-28 10q18-5 35-4m-27 21q11-2 19-6"
        fill="none"
        stroke="#b0b195"
        opacity=".62"
      />
      <path
        d="M183 36q-24 19 18 5t27-15"
        fill="none"
        stroke="#e0b88a"
        stroke-width="2"
      />
      <circle cx="227" cy="18" r="2.1" fill="#cfb49a" />
    </template>
    <path d="M7 9v193m250-193v193" stroke="#9bb8a4" opacity=".7" />
    <path
      v-for="i in 12"
      :key="i"
      :d="'M7 ' + i * 15 + 'h4m242 0h4'"
      stroke="#c2cbb1"
    />
  </g>
</template>
