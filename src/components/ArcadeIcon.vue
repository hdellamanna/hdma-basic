<script setup lang="ts">
const paths = {
  play: 'M6 4.8Q6 3 7.6 4L20 11Q21.6 12 20 13L7.6 20Q6 21 6 19.2Z',
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  back: 'M21 12H4m7 7-7-7 7-7',
  dice: 'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM7 7h.1M17 17h.1M12 12h.1M17 7h.1M7 17h.1',
  sound: 'M4 9h3l5-5v16l-5-5H4zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
  muted: 'M4 9h3l5-5v16l-5-5H4zM16 9l6 6m0-6-6 6',
  search: 'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 6 5 5',
  close: 'M6 6l12 12M6 18 18 6',
  star: 'm12 3 2.75 5.8 6.35.85-4.65 4.55 1.12 6.5L12 17.6l-5.57 3.1 1.12-6.5L2.9 9.65l6.35-.85Z',
  book: 'M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14',
  trophy: 'M6 3h12v5a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 2v6m-4 1h8',
  download: 'M12 3v12M7 10l5 5 5-5M4 16v5h16v-5',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
}
defineProps<{ name: keyof typeof paths }>()
</script>
<template>
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    aria-hidden="true"
    :fill="name === 'play' ? 'currentColor' : 'none'"
    stroke="currentColor"
    :stroke-width="name === 'dice' ? 2.2 : 1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path :d="paths[name]" />
  </svg>
</template>
