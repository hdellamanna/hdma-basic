import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { GAMES } from '../src/data/games.ts'
import { MANUALS, bookUrl, viewerPage, USBORNE_URL } from '../src/data/manuals.ts'
import { originals } from '../src/data/originals.ts'
import { classicGames } from '../src/games/loaders.ts'
import { missions } from '../src/remasters/catalog.ts'
import { useArcadeRecord } from '../src/composables/useArcadeRecord.ts'

test('each title has two playable entries and complete bilingual instructions', () => {
  const ids = GAMES.map((game) => game.id).sort()
  assert.equal(ids.length, 59)
  assert.equal(new Set(ids).size, ids.length)
  assert.deepEqual(Object.keys(missions).sort(), ids)
  assert.deepEqual(Object.keys(classicGames).sort(), ids)
  for (const game of GAMES) {
    const mission = missions[game.id]
    for (const lang of ['pt-BR', 'en']) {
      const copy = game.i18n[lang]
      for (const field of ['title', 'objective', 'instructions', 'shortDesc'])
        assert.ok(copy[field]?.trim(), game.id + ' ' + field + ' ' + lang)
      assert.ok(mission.rule[lang === 'en' ? 1 : 0]?.trim(), game.id + ' ' + lang)
    }
  }
})
test('public assets exclude books and page scans, including renamed PDFs', () => {
  const root = new URL('../public/', import.meta.url)
  for (const file of readdirSync(root, { recursive: true, withFileTypes: true })) {
    assert.doesNotMatch(file.name, /^(pdfs|manual-pages)$|\.pdf$/i)
    if (file.isFile()) {
      const bytes = readFileSync(file.parentPath + '/' + file.name)
      assert.equal(bytes.subarray(0, 1024).includes('%PDF-'), false, file.name)
    }
  }
})

test('58 historical entries cite eight books and only matching editions link to pages', () => {
  const books = MANUALS.filter((m) => m.source)
  assert.equal(books.length, 8)
  assert.equal(new Set(books.map((m) => m.source.url)).size, 8)
  assert.equal(new URL(USBORNE_URL).hostname, 'usborne.com')
  const ids = GAMES.filter((g) => g.manualId !== 'apple-logo').map((g) => g.id)
  assert.equal(ids.length, 58)
  assert.deepEqual(Object.keys(originals).sort(), ids.sort())
  for (const book of books) {
    const { source } = book
    const url = new URL(bookUrl(source))
    assert.equal(url.protocol, 'https:')
    assert.equal(url.hostname, source.kind === 'catalog' ? 'www.computinghistory.org.uk' : 'drive.google.com')
    assert.ok(source.title.trim() && book.authors.length && !url.hash)
    assert.ok(GAMES.some((game) => game.manualId === book.id))
  }
  const pages = {
    'adventure-1983': [34],
    'space-1982': [5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 31],
    'battle-1982': [5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 31],
    'fantasy-1983': [11],
    'weird-1984': [4, 5, 7, 9, 11, 13],
  }
  for (const { id, source } of books) {
    const entries = GAMES.filter((game) => game.manualId === id)
    if (pages[id]) {
      assert.equal(source.kind, 'edition')
      assert.deepEqual(entries.map((game) => viewerPage(source, originals[game.id].page)), pages[id])
    } else {
      assert.equal(source.kind, id === 'msx-pt' ? 'catalog' : 'original')
      assert.ok(source.originalTitle.trim())
    }
    for (const game of entries) {
      const { page, pt, en } = originals[game.id]
      assert.ok(Number.isInteger(page) && page > 0 && pt.trim() && en.trim())
      const hash = new URL(bookUrl(source, page)).hash
      assert.equal(hash, pages[id] ? '#page=' + viewerPage(source, page) : '', game.id)
    }
  }
})
test('a broken or inaccessible store never blocks a rematch', () => {
  const store = new Map()
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  try {
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: {
        getItem: (key) => store.get(key) ?? '{broken',
        setItem: (key, value) => store.set(key, value),
      },
    })
    const one = useArcadeRecord('test-one')
    assert.equal(one.record(250), true)
    assert.equal(one.record(20), false)
    assert.equal(one.record(Number.NaN), false)
    assert.equal(useArcadeRecord('test-one').best.value, 250)
    assert.deepEqual(JSON.parse(store.values().next().value), { best: 250, plays: 2 })
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('disabled')
      },
    })
    const two = useArcadeRecord('test-two')
    assert.equal(two.plays.value, 0)
    assert.equal(two.record(3), true)
    assert.equal(two.best.value, 3)
    assert.equal(one.record(250), false)
    assert.equal(one.plays.value, 3)
  } finally {
    if (previous) Object.defineProperty(globalThis, 'localStorage', previous)
    else delete globalThis.localStorage
  }
})
