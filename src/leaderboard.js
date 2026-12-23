import { LEVELS } from './game.js'
import { GAME_MODES } from './gameModes.js'

export const LEADERBOARD_KEY = 'guardian-de-las-palabras:leaderboard:v1'
export const LEADERBOARD_LIMIT = 10
export const MAX_PLAYER_NAME = 12

export function playerName(value) {
  return typeof value === 'string'
    ? Array.from(value.trim().replace(/\s+/g, ' ')).slice(0, MAX_PLAYER_NAME).join('')
    : ''
}

function category(entry) {
  return `${entry.variant}:${entry.mode}:${entry.startLevel}`
}

function compareEntries(a, b) {
  return b.score - a.score || b.bestCombo - a.bestCombo || a.createdAt - b.createdAt
}

function validEntry(entry) {
  return entry && typeof entry.id === 'string' && playerName(entry.name) &&
    Object.hasOwn(GAME_MODES, entry.variant) && ['normal', 'calm'].includes(entry.mode) &&
    Number.isInteger(entry.startLevel) && entry.startLevel >= 1 && entry.startLevel <= LEVELS.length &&
    Number.isSafeInteger(entry.score) && entry.score >= 0 &&
    Number.isSafeInteger(entry.bestCombo) && entry.bestCombo >= 0 &&
    Number.isFinite(entry.createdAt)
}

function cleanRecords(records) {
  if (!Array.isArray(records)) return []
  const unique = new Map()
  for (const entry of records) {
    if (validEntry(entry)) {
      unique.set(entry.id, {
        id: entry.id, name: playerName(entry.name), score: entry.score,
        bestCombo: entry.bestCombo, variant: entry.variant, mode: entry.mode,
        startLevel: entry.startLevel, createdAt: entry.createdAt,
      })
    }
  }
  const counts = new Map()
  return [...unique.values()].sort(compareEntries).filter(entry => {
    const key = category(entry)
    const count = counts.get(key) ?? 0
    counts.set(key, count + 1)
    return count < LEADERBOARD_LIMIT
  })
}

export function loadLeaderboard(storage) {
  try {
    const source = storage ?? globalThis.localStorage
    return cleanRecords(JSON.parse(source.getItem(LEADERBOARD_KEY)))
  } catch {
    return []
  }
}

export function leaderboardFor(records, game) {
  return records.filter(entry => category(entry) === category(game)).sort(compareEntries).slice(0, LEADERBOARD_LIMIT)
}

export function leaderboardCategories(records) {
  const categories = new Map()
  for (const entry of records.slice().sort((a, b) => b.createdAt - a.createdAt)) {
    const key = category(entry)
    if (!categories.has(key)) {
      categories.set(key, { key, variant: entry.variant, mode: entry.mode, startLevel: entry.startLevel })
    }
  }
  return [...categories.values()]
}

export function saveScore(records, game, name, storage) {
  const cleanName = playerName(name)
  if (!cleanName || !['won', 'lost'].includes(game.status)) return null
  const entry = {
    id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
    name: cleanName,
    score: game.score,
    bestCombo: game.bestCombo,
    variant: game.variant,
    mode: game.mode,
    startLevel: game.startLevel,
    createdAt: Date.now(),
  }
  if (!validEntry(entry)) return null
  const next = cleanRecords([...loadLeaderboard(storage), ...records, entry])
  let persisted = false
  try {
    const source = storage ?? globalThis.localStorage
    source.setItem(LEADERBOARD_KEY, JSON.stringify(next))
    persisted = true
  } catch {
    // A blocked localStorage should still allow a score in the current session.
  }
  return { records: next, entry, persisted }
}
