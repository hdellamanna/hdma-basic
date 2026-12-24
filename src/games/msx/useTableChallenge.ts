import { ref } from 'vue'
import { useArcadeRecord } from '../../composables/useArcadeRecord'

export function useTableChallenge(id: string, count: number) {
  const { best, record } = useArcadeRecord(id)
  const index = ref(-1)
  const moves = ref(0)
  const result = ref<number | null>(null)

  function begin() {
    index.value = index.value < 0 ? Math.floor(Math.random() * count) : (index.value + 1) % count
    moves.value = 0
    result.value = null
  }

  function finish(points: number) {
    if (result.value !== null) return
    result.value = points
    record(points)
  }

  return { best, index, moves, result, begin, finish }
}
