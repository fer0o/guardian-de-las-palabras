export const FREEZE = {
  cost: 30,
  duration: 5,
  speedMultiplier: .4,
}

export function canFreeze(game) {
  return game.status === 'playing' &&
    game.mana !== null &&
    game.mana >= FREEZE.cost &&
    game.freezeRemaining === 0 &&
    !(game.boss?.defeatTimer > 0)
}

export const SHIELD = {
  cost: 40,
  cooldown: 15,
}

export function canShield(game) {
  return game.status === 'playing' &&
    game.mana !== null &&
    game.mana >= SHIELD.cost &&
    !game.shieldActive &&
    game.shieldCooldownRemaining === 0 &&
    !(game.boss?.defeatTimer > 0)
}

export const HEAL = {
  cost: 80,
  unlockLevel: 3,
  cooldown: 15,
}

export function canHeal(game) {
  return game.status === 'playing' &&
    game.level >= HEAL.unlockLevel &&
    game.mana !== null &&
    game.mana >= HEAL.cost &&
    game.lives > 0 &&
    game.lives < game.maxLives &&
    game.healCooldownRemaining === 0 &&
    !(game.boss?.defeatTimer > 0)
}

export const STORM = {
  cost: 100,
  unlockLevel: 3,
  cooldown: 25,
  maxTargets: 3,
  slowDuration: 5,
  speedMultiplier: .25,
  flashDuration: .85,
}

export function canStorm(game) {
  const hasTargets = game.boss || game.waveProjectile || (game.enemies?.length ?? game.enemyCount) > 0
  return game.status === 'playing' &&
    game.level >= STORM.unlockLevel &&
    game.mana !== null &&
    game.mana >= STORM.cost &&
    game.stormCooldownRemaining === 0 &&
    Boolean(hasTargets) &&
    !(game.boss?.defeatTimer > 0)
}
