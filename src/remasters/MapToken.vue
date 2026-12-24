<script setup lang="ts">
defineProps<{ kind: string }>()
</script>
<template>
  <g
    class="map-token"
    stroke-linejoin="round"
    stroke-linecap="round"
    stroke-width="1"
  >
    <g v-if="kind === 'relic'" stroke="#ffe2a1">
      <path
        d="M-5-8H5L4-3Q9 2 5 5L2 7v2h4v2H-6V9h4V7Q-8 4-4-3Z"
        fill="#b4774a"
      /><path d="M-5-4q-7-3-4 3t5 1m9-4q7-3 4 3t-5 1" fill="none" /><path
        d="M-2-6h4m-4 9 2 1 2-1"
        fill="none"
      />
    </g>
    <g v-else-if="kind === 'canteen'" stroke="#edce91"
      ><path
        d="M-3-10h6v3l3 2 2 4v6l-4 4h-8l-4-4v-6l2-4 3-2Z"
        fill="#bc995f" /><path
        d="M-7 0H7v4H-7Z"
        fill="#618172"
        stroke="none" /><path d="M-3-9h6M-5 6l2 1" fill="none"
    /></g>
    <g v-else-if="kind === 'mine' || kind === 'lantern'" stroke="#f4d498">
      <path
        v-if="kind === 'mine'"
        d="M0-11v4m8-1-3 3m6 5H7M8 8 5 5M0 11V7m-8 1 3-3m-6-5h4m-1-8 3 3"
        stroke-width="1.5"
      />
      <path
        v-else
        d="M-4-6v-2a4 4 0 1 1 8 0v2M-7 9H7m-12-1-2-13H7L5 8Z"
        fill="#71594a"
      />
      <circle :r="kind === 'mine' ? 7 : 4" fill="#ba8657" /><path
        d="M0-4 2 0l-2 4-2-4Z"
        fill="#fff1a3"
        stroke="none"
      />
    </g>
    <g v-else-if="kind === 'crew' || kind === 'survivor'" stroke="#f8d69c">
      <path d="M-7 10v-5l4-3h6l4 3v5Z" fill="#ab805c" /><circle
        cy="-3"
        r="6"
        fill="#e2bf85"
      />
      <path
        v-if="kind === 'crew'"
        d="M-4-5q4-3 8 0v3q-4 2-8 0Z"
        fill="#44787a"
        stroke="#496b59"
      /><path
        v-else
        d="M-5-4v-2q5-5 10 0l-1 1-3-1-4 3Z"
        fill="#624a40"
        stroke="none"
      /><path d="m-4 5 4 3 4-3" fill="none" />
    </g>
    <g
      v-else-if="kind === 'rune' || kind === 'seal' || kind === 'crystal'"
      stroke="#fae2ac"
    >
      <path
        v-if="kind === 'seal'"
        d="m0-10 4 2 4 1 1 4 2 3-3 3-1 4-4 1-3 2-3-2-4-1-1-4-2-3 2-3 1-4 4-1Z"
        fill="#b77665"
      />
      <path
        v-else
        :d="
          kind === 'rune'
            ? 'M-7-8l11-2 4 4-1 14-13 2-2-5Z'
            : 'm0-11 6 5 2 7-8 10-8-10 2-7Z'
        "
        fill="#b48476"
      />
      <path
        :d="
          kind === 'crystal'
            ? 'm0-11-3 11 3 11 3-11Z M-8 1l5-1h6l5 1'
            : 'M-3 5v-10l6 3-5 3 5 3'
        "
        fill="none"
      />
    </g>
    <g v-else-if="kind === 'tower' || kind === 'marker'" stroke="#f4d99f">
      <path
        v-if="kind === 'tower'"
        d="M-8-9h3v3h3v-3h4v3h3v-3h3v7L5 1l2 8H-7l2-8-3-3Z"
        fill="#c18d64"
      /><path v-else d="M-7 7h14v3H-7Zm2-2 3-13 3-2 4 15Z" fill="#b38f70" />
      <path d="M-2 8V4q2-3 4 0v4" fill="#4f5c50" stroke="none" /><path
        d="M-3-1h4"
        fill="none"
      />
    </g>
    <g v-else-if="kind === 'key'" stroke="#ffdb8c"
      ><path
        d="M-2-1a4.7 4.7 0 1 1 2-3l9 8-2 2-2-1-1 2-2-1-1 1Z"
        fill="#bf954d" /><circle
        cx="-5.5"
        cy="-5"
        r="1.5"
        fill="#334d44"
        stroke="none"
    /></g>
    <g v-else-if="kind === 'fish'" stroke="#ffd895"
      ><path d="m-10-6 5 3q5-7 15 3Q3 8-5 3l-5 3Z" fill="#db9869" /><path
        d="M4-4q-2 4 0 8m-9-7 2 3-2 3"
        fill="none" /><circle cx="6" cy="-1" r="1" fill="#394d47" stroke="none"
    /></g>
    <g v-else-if="kind === 'herb'" stroke="#f4dc97"
      ><path
        d="M-6 9Q2 2 7-9m-6 8Q-3-9-8-8q-1 8 9 8Zm2-3q6-5 8-3 0 5-8 5"
        fill="#9fa963" /><circle cx="-4" cy="5" r="2.6" fill="#dc9c74"
    /></g>
    <g v-else-if="kind === 'letter' || kind === 'scroll'" stroke="#f4daa0">
      <path v-if="kind === 'letter'" d="M-10-6H10V7H-10Z" fill="#d3a773" /><path
        v-else
        d="M-8-9H7l-1 3v12l2 3H-6l-1-3V-6Z"
        fill="#d5b27c"
      />
      <path
        :d="
          kind === 'letter'
            ? 'm-9-5 9 7 9-7m-18 11 6-5m12 5-6-5'
            : 'M-4-4H3m-7 4h7m-7 4h5'
        "
        fill="none"
        stroke="#87604a"
      />
    </g>
    <g v-else-if="kind === 'bonus'" stroke="#ffe3a1"
      ><path
        d="M0-12 3-5l8 2-6 5 .5 9L0 7l-6 4 1-9-6-5 8-2Z"
        fill="#e49f59" /><path
        d="M0-9v10l8-4M0 1l-5 7"
        stroke="#fff1ab"
        fill="none"
    /></g>
    <g v-else-if="kind === 'exit'" stroke="#f4ce88"
      ><path
        d="M-10 11V-1q0-11 10-11T10-1v12H7V-1Q7-9 0-9t-7 8v12Z"
        fill="#9b805c" /><path
        d="M-12 10h6m12 0h6M-8-4l2 1m4-7v2m8 0-1 2m3 12h3"
        fill="none"
    /></g>
    <g v-else-if="kind === 'danger'" stroke="#ffc2a7"
      ><path d="M0-12 11 8 8 11H-8l-3-3Z" fill="#8e413a" /><path
        d="M0-5v7m0 3v1"
        stroke="#ffe0b5"
        stroke-width="2.2"
    /></g>
    <g v-else stroke="#d4f1d5">
      <ellipse cy="9" rx="9" ry="2.3" fill="#132d2a" stroke="none" />
      <template v-if="kind === 'boat'"
        ><path d="M-11 1H11l-4 7-8 2-7-4Z" fill="#81b29a" /><path
          d="M-1 1v-12l8 10Z"
          fill="#c9dec1" /><path d="M-3-8-9-1h6Z" fill="#91bfad" /><path
          d="M-7 4h12"
          fill="none"
          stroke="#316461"
      /></template>
      <template v-else-if="kind === 'shark'"
        ><path
          d="M-11 0l5-4 3 2 5-1-2-6 6 6q4 0 7 4l-4 3-8 1-6-3-6 3Z"
          fill="#7eb8b4" /><circle cx="8" r="1.1" fill="#224842" stroke="none"
      /></template>
      <template v-else-if="kind === 'rover'"
        ><path d="M-9 3h18v4H-9Z" fill="#699e96" /><path
          d="M-7 2l3-8h7l4 8Z"
          fill="#bdd6b7" /><path d="M-3-5H2l2 5h-8Z" fill="#3a777a" /><path
          d="M-6-3v-6l2-2"
          fill="none" /><circle
          v-for="x in [-7, 0, 7]"
          :key="x"
          :cx="x"
          cy="7"
          r="2.5"
          fill="#3b6963"
      /></template>
      <template v-else-if="kind === 'witch'"
        ><path d="m-9-1 6-3 3-8 3 8 6 3Z" fill="#86b8a7" /><path
          d="M-4 1h8L1 5l4 2-5 2-5-3Z"
          fill="#94c2ab" /><path
          d="m-10 8 17-6 4 .5-2 3-3-1"
          fill="none"
          stroke="#e2cb8e"
      /></template>
      <template v-else
        ><path d="m-7 8 2-7h10l2 7-4 2-3-2-3 2Z" fill="#82bda6" /><path
          d="M-6-2q0-6 6-6t6 6L3 2h-6Z"
          fill="#d5dbab"
          stroke="#5c8f7a" />
        <path
          v-if="kind === 'explorer'"
          d="M-10-3q3-1 4-3l2-4 7 1 3 5 4 1v1h-20Z"
          fill="#99b898" /><path
          v-else-if="kind === 'scout'"
          d="M-7-3q0-9 7-9l4 3 2 6Z"
          fill="#8ebcb0" /><path
          v-else
          d="M-6-3q0-7 6-8 5 0 6 7l-4-2-4 2Z"
          fill="#80b8a4" />
        <path d="m-3 3 5 4" fill="none" stroke="#436d61" /><path
          d="M3-2h1"
          stroke="#385950"
      /></template>
    </g>
  </g>
</template>
