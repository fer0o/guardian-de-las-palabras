export const GAME_MODES = {
  classic: {
    label: 'Clásica',
    description: 'Aventura original',
    usesMana: false,
    maxLives: 3,
    bossContactDamage: 1,
  },
  advanced: {
    label: 'Magia avanzada',
    description: 'Maná desde el nivel 2',
    usesMana: true,
    maxLives: 5,
    bossContactDamage: 2,
  },
}

export const MAX_WORD_ERRORS = 5

export function hasWordPenalty(game) {
  return game.variant === 'advanced' && game.mode === 'normal' && game.level >= 2
}
