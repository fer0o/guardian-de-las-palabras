export const ABILITIES = {
  slime: { kind: 'split', words: 3, unlockAfter: 3, label: 'SE DIVIDE' },
  mushroom: { kind: 'slow', speed: .75, label: 'LENTO' },
  bee: { kind: 'fast', speed: 1.3, shortWords: true, label: 'RÁPIDA' },
  ghost: { kind: 'teleport', speed: .9, warningAfter: 1.2, calmWarningAfter: 2.5, warningDuration: 1.1, label: 'FANTASMA' },
  fairy: { kind: 'mana', manaBonus: 15, label: '+15 MANÁ' },
  stoneGuardian: { kind: 'armor', words: 2, speed: .8, label: 'ARMADURA' },
  skeleton: { kind: 'rebuild', words: 2, speed: .85, label: 'SE REARMA' },
  yeti: { kind: 'snowball', speed: .85, label: 'NIEVE' },
  iceBat: { kind: 'bat', shortWords: true, label: 'RÁPIDO' },
  fireElemental: { kind: 'fireball', speed: .9, label: 'FUEGO' },
  babyDragon: { kind: 'dragon', speedInterval: 1.4, label: 'ACELERA' },
}

export const WAVE_ATTACKS = {
  snowball: {
    label: 'bola de nieve', words: ['nieve', 'hielo', 'frío', 'nube', 'escudo', 'copo'],
    prepareAfter: 1.4, calmPrepareAfter: 3, duration: 8, calmDuration: 11, arc: 68,
    launchMessage: '¡Bola de nieve! Escribe su palabra',
    impactMessage: '¡La nieve llegó al castillo!',
  },
  fireball: {
    label: 'bola de fuego', words: ['llama', 'brasa', 'fuego', 'calor', 'chispa', 'ceniza'],
    prepareAfter: 1, calmPrepareAfter: 2.5, duration: 8.5, calmDuration: 11, arc: 36,
    launchMessage: '¡Bola de fuego! Escribe su palabra',
    impactMessage: '¡El fuego llegó al castillo!',
  },
}

export function abilityFor(kind, game, availableWords) {
  if (game.variant !== 'advanced') return null
  const ability = ABILITIES[kind]
  if (!ability || (ability.words ?? 1) > availableWords ||
      game.solved < (ability.unlockAfter ?? 0)) return null
  return ability
}

export function enemySpeedMultiplier(enemy) {
  const ability = ABILITIES[enemy.kind]
  if (!enemy.ability) return 1
  if (enemy.ability === 'bat') return 1.15 + .45 * Math.max(0, Math.sin(enemy.age * 3))
  if (enemy.ability === 'dragon') return Math.floor(enemy.age / ability.speedInterval) % 2 ? .8 : 1.3
  return ability?.speed ?? 1
}
