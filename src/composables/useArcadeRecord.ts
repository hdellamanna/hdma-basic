import { ref } from 'vue'

// Separate keys keep one game's result from overwriting a different open game.
function createRecord(id: string) {
  const key = 'hdma:results:v1:' + id
  const best = ref(0)
  const plays = ref(0)
  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || 'null')
      if (Number.isSafeInteger(saved?.best)) best.value = Math.max(best.value, saved.best)
      if (Number.isSafeInteger(saved?.plays)) plays.value = Math.max(plays.value, saved.plays)
    } catch {
      /* Private browsing or a corrupt entry. Keep the in-memory score. */
    }
  }
  read()
  function record(score: number) {
    if (!Number.isFinite(score)) return false
    read()
    const previous = best.value
    best.value = Math.max(previous, Math.round(score))
    plays.value++
    try {
      localStorage.setItem(key, JSON.stringify({ best: best.value, plays: plays.value }))
    } catch {
      /* In-memory records are still available until reload. */
    }
    return best.value > previous
  }
  return { best, plays, record }
}

const records = new Map<string, ReturnType<typeof createRecord>>()
export function useArcadeRecord(id: string) {
  if (!records.has(id)) records.set(id, createRecord(id))
  return records.get(id)!
}
