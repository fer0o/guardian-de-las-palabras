import { LEVELS } from './game.js'
import { GAME_MODES } from './gameModes.js'

export const PROGRESS_KEY = 'guardian-de-las-palabras:progress:v1'
const DIFFICULTIES = ['normal', 'calm']

function progressKey(variant, mode) {
  return `${variant}:${mode}`
}

function validProgress(value) {
  const progress = {}
  for (const variant of Object.keys(GAME_MODES)) {
    for (const mode of DIFFICULTIES) {
      const key = progressKey(variant, mode)
      const completed = value?.[key]
      if (Number.isInteger(completed) && completed >= 1 && completed <= LEVELS.length) {
        progress[key] = completed
      }
    }
  }
  return progress
}

export function loadProgress(storage) {
  try {
    const source = storage ?? globalThis.localStorage
    return validProgress(JSON.parse(source.getItem(PROGRESS_KEY)))
  } catch {
    return {}
  }
}

export function completedLevel(progress, variant, mode) {
  return progress[progressKey(variant, mode)] ?? 0
}

export function unlockedLevel(progress, variant, mode) {
  return Math.min(LEVELS.length, completedLevel(progress, variant, mode) + 1)
}

export function saveCompletion(progress, variant, mode, level, storage) {
  const next = loadProgress(storage)
  // Merge the latest saved progress so another tab cannot lower an unlock.
  for (const [key, value] of Object.entries(validProgress(progress))) {
    next[key] = Math.max(next[key] ?? 0, value)
  }
  if (Object.hasOwn(GAME_MODES, variant) && DIFFICULTIES.includes(mode) &&
      Number.isInteger(level) && level >= 1 && level <= LEVELS.length) {
    const key = progressKey(variant, mode)
    next[key] = Math.max(next[key] ?? 0, level)
  }
  try {
    const source = storage ?? globalThis.localStorage
    source.setItem(PROGRESS_KEY, JSON.stringify(next))
  } catch {
    // Keep the session's progress available even if browser storage is blocked.
  }
  return next
}
