<script setup lang="ts">
defineProps<{ id: string; running: boolean; slowed: boolean }>()
</script>
<template>
  <g
    class="pilot-craft"
    :class="{ cruising: running && !slowed }"
    stroke-linejoin="round"
  >
    <template v-if="id === 'iceberg'">
      <g v-if="running" fill="none" stroke="#9cdacf" opacity=".8">
        <path
          class="propwash"
          d="M-7 8q-1 5-6 9m9-6-3 8m14-11q1 5 6 9m-9-6 3 8"
        />
        <path d="M-6 10q6 5 12 0" />
      </g>
      <path
        d="M0-17Q10-9 9 7l-4 7h-10l-4-7Q-10-8 0-17Z"
        fill="#174f56"
        stroke="#ffe5ba"
        stroke-width="1.2"
      />
      <path d="M0-15Q7-9 7 5l-4 6h-6l-4-6Q-7-8 0-15Z" fill="#bc8053" />
      <path d="M-6 4H6M-6 7h12M0-14v6" stroke="#704e40" />
      <path d="M-5-5 0-8l5 3v7H-5Z" fill="#f6d99a" stroke="#2b4948" /><path
        d="M-4-4h3v3h-3zm5 0h3v3H1Z"
        fill="#23777c"
      />
      <path d="M-2 1h4v6h-4Z" fill="#455650" /><circle
        cy="2"
        r="1.5"
        fill="#f5a26e"
      />
    </template>
    <template v-else>
      <g v-if="running" class="exhaust" :class="{ braking: slowed }">
        <path d="m-8 5 2 12 3-10m6 0 3 10 2-12" fill="#ff9a5e" />
        <path d="M-3 8 0 21 3 8Z" fill="#60e6d3" /><path
          d="m-1.7 9 1.7 7 1.7-7Z"
          fill="#fff1ad"
        />
      </g>
      <template v-if="id === 'star-trek'">
        <path
          d="M-12-14h4l1 15 4 4V-9l3-6 3 6V5l4-4 1-15h4l1 18-8 7h-3l-2 3-2-3h-3l-8-7Z"
          fill="#6faaa6"
          stroke="#ffe5ba"
          stroke-width="1.2"
        />
        <path d="M-11-11h2V1h-2Zm20 0h2V1H9Z" fill="#f39d71" /><ellipse
          cy="-5"
          rx="6.4"
          ry="8.1"
          fill="#becfc1"
          stroke="#23464a"
        /><ellipse cy="-5" rx="3.6" ry="5" fill="#308b8c" /><path
          d="M-2-7q2-2 4 0"
          fill="none"
          stroke="#c4f5d9"
        />
        <path d="M-8 3-3 7m11-4L3 7" stroke="#ecbe77" stroke-width="1.4" />
      </template>
      <template
        v-else-if="id === 'supersonic-bomber' || id === 'pirate-dogfight'"
      >
        <path
          d="M0-17q3 1 3 11l13 6v4L4 2l-1 6 5 4v2l-8-2-8 2v-2l5-4-1-6-12 2V0l13-6q0-10 3-11Z"
          fill="#d5c6a3"
          stroke="#fce9c4"
          stroke-width="1.1"
        />
        <path d="m-14 1 9-5v4l-9 2Zm28 0-9-5v4l9 2Z" fill="#a75944" /><path
          d="M-8-4v8m16-8v8"
          stroke="#27484d"
          stroke-width="2"
        /><path d="M-2-10q2-5 4 0v6h-4Z" fill="#3d8d92" stroke="#294a4a" /><path
          d="M0 0v9m-5 3 3-2m7 2-3-2"
          stroke="#8b6848"
        />
      </template>
      <template v-else>
        <path
          d="M-4-7-10-3l-5 10 3 4 7-4 3 4h4l3-4 7 4 3-4-5-10-6-4-4-11Z"
          fill="#326969"
          stroke="#f0d6ae"
          stroke-width="1.2"
        />
        <path d="m-10-2-4 9 7-3 2-8Zm20 0 4 9-7-3-2-8Z" fill="#b6774d" /><path
          d="m-11 3 3-2m19 2-3-2"
          stroke="#ffe4ab"
        />
        <path
          d="M0-17 4-9 5 3 2 9h-4l-3-6 1-12Z"
          fill="#c6d5bd"
          stroke="#315251"
        />
        <path d="m0-12 2.4 4 .7 5-3.1 2-3.1-2 .7-5Z" fill="#287e87" /><path
          d="M-1.5-7 0-10l1 3"
          fill="none"
          stroke="#bcf1dc"
        />
        <path d="M-2 3h4m-3 2h2" stroke="#826745" /><path
          d="M-12 9h3m18 0h3"
          stroke="#a8ebd3"
          stroke-width="1.6"
        />
      </template>
    </template>
  </g>
</template>
<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .cruising .exhaust {
    transform-origin: 0 8px;
    animation: thrust 0.52s ease-in-out infinite alternate;
  }
  .cruising .propwash {
    animation: wake 1s ease-in-out infinite alternate;
  }
}
.braking {
  transform: scaleY(0.63);
  transform-origin: 0 8px;
}
@keyframes thrust {
  from {
    transform: scale(0.94, 0.73);
  }
  to {
    transform: scale(1.03, 1);
  }
}
@keyframes wake {
  from {
    transform: translateY(-1px);
  }
  to {
    transform: translateY(1.5px);
  }
}
</style>
