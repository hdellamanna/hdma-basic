import { MANUALS } from '../data/manuals'
import { GAMES } from '../data/games'
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'floor',
    component: () => import('../views/ArcadeFloor.vue'),
  },
  {
    path: '/manual/:id',
    name: 'manual',
    component: () => import('../views/ManualSelect.vue'),
  },
  {
    path: '/play/:manualId/:gameId',
    name: 'play',
    component: () => import('../views/GameRunner.vue'),
  },
  {
    path: '/remastered',
    name: 'remastered',
    component: () => import('../views/LunarCourier.vue'),
  },
  {
    path: '/remasters',
    name: 'collection',
    component: () => import('../views/RemasterCollection.vue'),
  },
  {
    path: '/remasters/:id',
    name: 'edition',
    component: () => import('../views/RemasterEdition.vue'),
  },
  {
    path: '/downloads',
    name: 'downloads',
    component: () => import('../views/Downloads.vue'),
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/About.vue'),
  },
  {
    path: '/:catchAll(.*)',
    redirect: '/',
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  async scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.path === from.path && to.hash === from.hash && to.fullPath !== from.fullPath)
      return false
    if (to.hash) {
      // The initial navigation finishes just before the Vue root is mounted.
      if (!from.matched.length) await new Promise((resolve) => requestAnimationFrame(resolve))
      const el = document.getElementById(to.hash.slice(1))
      if (el) {
        el.focus({ preventScroll: true })
        return { el, top: 20 }
      }
    }
    return { top: 0 }
  },
})

router.beforeEach(async (to) => {
  if (to.name === 'manual' && !MANUALS.some((m) => m.id === to.params.id))
    return { name: 'downloads' }
  if (
    to.name === 'play' &&
    !GAMES.some((g) => g.id === to.params.gameId && g.manualId === to.params.manualId)
  ) {
    const game = GAMES.find((g) => g.id === to.params.gameId)
    return game
      ? { name: 'play', params: { manualId: game.manualId, gameId: game.id } }
      : { name: 'floor', hash: '#classicos' }
  }
  if (to.name !== 'edition') return
  const { missions } = await import('../remasters/catalog')
  if (!Object.prototype.hasOwnProperty.call(missions, String(to.params.id))) {
    return { name: 'collection' }
  }
})
