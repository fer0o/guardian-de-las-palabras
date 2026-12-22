export const MANA_MAX = 100
export const MANA_INITIAL = 20
export const MANA_PER_WORD = 10
export const MANA_STREAK_BONUS = 5
export const MANA_STREAK_THRESHOLD = 3

export function unlockMana(game) {
  game.mana = MANA_INITIAL
}

export function rechargeMana(game) {
  if (game.mana === null) return
  const bonus = game.combo >= MANA_STREAK_THRESHOLD ? MANA_STREAK_BONUS : 0
  game.mana = Math.min(MANA_MAX, game.mana + MANA_PER_WORD + bonus)
}
