<script setup lang="ts">
defineProps<{ kind: string; serial: number }>()
</script>
<template>
  <g
    class="flight-target"
    stroke-linejoin="round"
    stroke="#ffe0a5"
    stroke-width="1"
  >
    <g
      v-if="kind === 'asteroid-belt'"
      :transform="'rotate(' + (serial % 4) * 67 + ')'"
    >
      <path d="m-12-2 4-8 8-3 8 4 4 7-3 8-8 5-10-4Z" fill="#98654f" />
      <path d="m-12-2 4-8 8-3 5 3-8 1-5 4-2 5Z" fill="#d6a276" stroke="none" />
      <path
        d="m-9 7 5 1 3-3 4 1 3-4 4-1-2 6-8 5Z"
        fill="#674c42"
        stroke="none"
      />
      <path
        d="m-6-4 3-2 3 2-1 3h-3Z M3 0 5-2l3 2-1 2H4Z"
        fill="#614c41"
        stroke="#c6916d"
        stroke-width=".7"
      />
      <path
        d="m-6 4 3 1 2-1m3-12 3 1"
        fill="none"
        stroke="#e4bd8c"
        stroke-width=".8"
      />
    </g>
    <g v-else-if="kind === 'iceberg'">
      <path
        d="m-14 7 5-10 3 1 4-8 3 3 4-7 9 21-7 5H-6Z"
        fill="#a8dfe0"
        stroke="#e1f7e2"
      />
      <path
        d="m-9-3 3 1-3 8-5 1Zm10-4 4-7 1 13 8 8-11-2Z"
        fill="#589cae"
        stroke="none"
      />
      <path d="M-13 8q12 4 25 0l-6 4H-5Z" fill="#4a8696" stroke="none" /><path
        d="m-5 4 3-11 4 9"
        fill="none"
      />
    </g>
    <g v-else-if="kind === 'monsters-of-galacticon'">
      <path
        d="m-2-6-8-5 1 6-5-2 3 11 5-3 2 6 4-3 4 3 2-6 5 3 3-11-5 2 1-6-8 5Z"
        fill="#a16570"
      />
      <path d="m-12-4 5 4-3 1m22-5-5 4 3 1" fill="none" stroke="#f0b99d" /><path
        d="m-5-2 4 2-1 2-3-1zm10 0L1 0l1 2 3-1Z"
        fill="#fff0ad"
        stroke="none"
      />
      <path d="m-2 4 2 1 2-1" fill="none" stroke="#381f35" />
    </g>
    <g v-else-if="kind === 'robot-invaders'">
      <path d="M-7-8h14l3 4v10l-4 4-3-3h-6l-3 3-4-4V-4Z" fill="#c68064" /><path
        d="M-7-9v-3m14 3v-3m-17 9h-3v6h3m20-6h3v6h-3"
        fill="none"
        stroke-width="2"
      />
      <path d="M-7-4H7v5H-7Z" fill="#254b4e" /><path
        d="M-5-2h3m4 0h3"
        stroke="#ffe7ac"
        stroke-width="1.7"
      /><path d="M-4 4h8" stroke="#684536" />
    </g>
    <g v-else-if="kind === 'alien-snipers'">
      <path d="M-11-8q11-7 22 0L9 2 3 9l-3 2-3-2-6-7Z" fill="#d49a78" />
      <path
        d="M-9-5q4-1 8 5l-1 3q-7 0-7-8Zm18 0Q5-6 1 0l1 3q7 0 7-8Z"
        fill="#315956"
        stroke="none"
      /><path d="m-5-3 2 2m8-2-2 2M-2 6h4" stroke="#ebddb9" />
    </g>
    <g v-else-if="kind === 'missile'">
      <path d="M0 12q-5-4-5-13l2-7h6l2 7q0 9-5 13Z" fill="#debe93" /><path
        d="m-4-6-5-4v8l5 3m8-7 5-4v8L4 1"
        fill="#b6664d"
      /><path d="m-3 7 3 5 3-5Z" fill="#c46e56" /><path
        d="M-2-9 0-13l2 4Z"
        fill="#fbb976"
      />
    </g>
    <g v-else-if="kind === 'supersonic-bomber'">
      <path d="M-12 8v-9l6-2v-5h8v4l8 3v9Z" fill="#96724e" /><path
        d="M-11 2h22M-6-3h9"
        fill="none"
        stroke="#ffe0a5"
      /><path
        d="M-8 4h3v3h-3Zm6 0h3v3h-3Zm6 0h3v3H4Z"
        fill="#304847"
        stroke="none"
      /><path d="M-2-7v-5m0 2 4-1" fill="none" />
    </g>
    <g v-else>
      <path
        d="M0 13-4 6l-9-1 1-6 7-2-1-6 4-2 2 3 2-3 4 2-1 6 7 2 1 6-9 1Z"
        :fill="kind === 'pirate-dogfight' ? '#bd7359' : '#a97683'"
      />
      <path
        d="M-10 1-4-1l1 4-7 1Zm20 0L4-1 3 3l7 1Z"
        fill="#593e4a"
        stroke="#e9b485"
        stroke-width=".7"
      />
      <path d="m0 8-2-5 1-5h2l1 5Z" fill="#ffcf83" /><path
        d="M-3-6h1m4 0h1"
        stroke="#aee7d3"
      />
    </g>
  </g>
</template>
