export const FREEZE = {
  cost: 30,
  unlockLevel: 2,
  duration: 5,
  speedMultiplier: .4,
}

export function canFreeze(game) {
  return game.status === 'playing' &&
    isPowerUnlocked(game, FREEZE) &&
    game.mana >= FREEZE.cost &&
    game.freezeRemaining === 0 &&
    !(game.boss?.defeatTimer > 0)
}

export const SHIELD = {
  cost: 40,
  unlockLevel: 3,
  cooldown: 15,
}

export function canShield(game) {
  return game.status === 'playing' &&
    isPowerUnlocked(game, SHIELD) &&
    game.mana >= SHIELD.cost &&
    !game.shieldActive &&
    game.shieldCooldownRemaining === 0 &&
    !(game.boss?.defeatTimer > 0)
}

export const HEAL = {
  cost: 80,
  unlockLevel: 4,
  cooldown: 15,
}

export function canHeal(game) {
  return game.status === 'playing' &&
    isPowerUnlocked(game, HEAL) &&
    game.mana >= HEAL.cost &&
    game.lives > 0 &&
    game.lives < game.maxLives &&
    game.healCooldownRemaining === 0 &&
    !(game.boss?.defeatTimer > 0)
}

export const STORM = {
  cost: 100,
  unlockLevel: 5,
  cooldown: 25,
  maxTargets: 3,
  slowDuration: 5,
  speedMultiplier: .25,
  flashDuration: .85,
}

export function canStorm(game) {
  const hasTargets = game.boss || game.waveProjectile || (game.enemies?.length ?? game.enemyCount) > 0
  return game.status === 'playing' &&
    isPowerUnlocked(game, STORM) &&
    game.mana >= STORM.cost &&
    game.stormCooldownRemaining === 0 &&
    Boolean(hasTargets) &&
    !(game.boss?.defeatTimer > 0)
}

export function isPowerUnlocked(game, power) {
  return game.variant === 'advanced' && game.mana !== null && game.level >= power.unlockLevel
}

export const POWER_TUTORIALS = [
  {
    power: FREEZE, key: '1', icon: '❄', name: 'Congelación',
    description: 'Ralentiza a las criaturas, los jefes y sus proyectiles un 60 %.',
    timingLabel: 'Duración', timing: `${FREEZE.duration} segundos`,
    hint: 'Puedes volver a usarlo cuando termine el efecto y tengas suficiente maná.',
  },
  {
    power: SHIELD, key: '2', icon: '🛡', name: 'Escudo mágico',
    description: 'Crea una barrera que absorbe un punto de daño. Permanece activa hasta recibir un impacto.',
    timingLabel: 'Recarga', timing: `${SHIELD.cooldown} segundos`,
    hint: 'El tiempo de recarga comienza cuando el escudo se rompe. Un golpe directo de un jefe todavía cuesta un corazón.',
  },
  {
    power: HEAL, key: '3', icon: '♥', name: 'Curación',
    description: 'Recupera un corazón y acumula hasta cinco corazones de vida.',
    timingLabel: 'Recarga', timing: `${HEAL.cooldown} segundos`,
    hint: 'Úsalo cuando necesites más vidas y tengas suficiente maná.',
  },
  {
    power: STORM, key: '4', icon: '⚡', name: 'Tormenta eléctrica',
    description: `Elimina hasta ${STORM.maxTargets} criaturas cercanas y destruye proyectiles. Ralentiza a los jefes un 75 % durante ${STORM.slowDuration} segundos.`,
    timingLabel: 'Recarga', timing: `${STORM.cooldown} segundos`,
    hint: 'Reserva tu maná completo para escapar de una situación difícil.',
  },
]

export function powerTutorialForLevel(level) {
  return POWER_TUTORIALS.find(tutorial => tutorial.power.unlockLevel === level)
}
