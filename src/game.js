import { enemyKindsForLevel } from './enemies.js'
import { ABILITIES, WAVE_ATTACKS, abilityFor, enemySpeedMultiplier } from './enemyAbilities.js'
import { GAME_MODES, MAX_WORD_ERRORS, hasWordPenalty } from './gameModes.js'
import { MANA_MAX, unlockMana, rechargeMana } from './mana.js'
import { FREEZE, canFreeze, SHIELD, canShield, HEAL, canHeal, STORM, canStorm, powerTutorialForLevel } from './powers.js'

export const DAMAGE_FLASH_DURATION = .55
export const LOSS_ANIMATION_DURATION = 1.8
export const WIDTH = 960
export const HEIGHT = 420
export const WORDS_PER_LEVEL = 8
export const LEVELS = [
  [
    'sol', 'pan', 'pez', 'luz', 'sal', 'mar', 'oso', 'flor', 'roca', 'luna',
    'gato', 'casa', 'ala', 'ave', 'cal', 'día', 'eco', 'feo', 'fin', 'gel',
    'gol', 'hilo', 'león', 'miel', 'nido', 'ola', 'oro', 'paz', 'pie', 'polo',
    'red', 'rey', 'río', 'risa', 'sapo', 'seda', 'taza', 'tela', 'toro', 'uva',
    'vaso', 'vía', 'voz', 'bota', 'caja', 'cama', 'capa', 'cola', 'cubo', 'pelo',
  ],
  [
    'nube', 'rana', 'pato', 'mesa', 'faro', 'isla', 'agua', 'hoja', 'lago', 'tren',
    'dado', 'coco', 'niño', 'niña', 'abeja', 'árbol', 'avión', 'balón', 'banco', 'bicho',
    'bolsa', 'botón', 'brazo', 'burro', 'calle', 'carta', 'cerro', 'cinco', 'cisne', 'clase',
    'cofre', 'coral', 'crema', 'dulce', 'erizo', 'fruta', 'globo', 'grupo', 'guante', 'hueso',
    'juego', 'kiwi', 'lápiz', 'leche', 'libro', 'listo', 'llave', 'mango', 'mapa', 'mono',
    'nieve', 'oveja', 'palma', 'piano', 'playa', 'pluma', 'queso', 'ratón', 'reloj', 'rueda',
    'silla', 'sueño', 'tigre', 'verde', 'zorro', 'barco', 'plato', 'noche', 'perro', 'piedra',
  ],
  [
    'bosque', 'conejo', 'bruja', 'magia', 'fuego', 'castillo', 'tesoro', 'estrella', 'gigante', 'puente',
    'alarma', 'amable', 'amigos', 'anillo', 'aroma', 'bailar', 'ballena', 'bandera', 'barrera', 'bastón',
    'bocina', 'botella', 'caballo', 'cadena', 'camino', 'campana', 'canasta', 'canguro', 'caracol', 'carreta',
    'cebolla', 'cerezo', 'ciruela', 'cohete', 'cometa', 'corona', 'cuento', 'delfín', 'dibujo', 'espada',
    'espejo', 'espuma', 'flauta', 'flecha', 'fresa', 'galleta', 'girasol', 'goloso', 'guisante', 'helado',
    'jardín', 'jarabe', 'jinete', 'joyero', 'laguna', 'linterna', 'lluvia', 'maleta', 'manzana', 'medalla',
    'melón', 'moneda', 'muñeca', 'naranja', 'nevado', 'paloma', 'parque', 'patines', 'pelota', 'pepino',
    'pestaña', 'pirata', 'plátano', 'poema', 'pradera', 'príncipe', 'regalo', 'rescate', 'semilla', 'sirena',
    'sonrisa', 'tambor', 'teclado', 'tortuga', 'trébol', 'trompa', 'trueno', 'ventana', 'vestido', 'violeta',
  ],
  [
    'aventura', 'montaña', 'arcoíris', 'dragón', 'hechizo', 'misterio', 'corazón', 'océano', 'guitarra', 'burbuja',
    'pájaro', 'galaxia', 'acuario', 'ajedrez', 'alegría', 'almohada', 'anfitrión', 'antorcha', 'armadura', 'artista',
    'batería', 'bicicleta', 'bombero', 'brillante', 'cabello', 'calabaza', 'calcetín', 'camaleón', 'caminata', 'canción',
    'capitán', 'cascada', 'cereales', 'cocinero', 'colorido', 'columpio', 'comienza', 'concierto', 'corredor', 'criatura',
    'diamante', 'disfraz', 'diversión', 'elefante', 'escalera', 'escenario', 'escuela', 'esqueleto', 'estación', 'fábrica',
    'festival', 'folleto', 'fortaleza', 'frontera', 'guerrero', 'hormiga', 'huracán', 'insecto', 'invierno', 'jirafa',
    'juglar', 'laberinto', 'lámpara', 'langosta', 'leopardo', 'luciérnaga', 'maestro', 'medicina', 'mensaje', 'molino',
    'molinillo', 'murciélago', 'navegante', 'necesario', 'orquesta', 'palacio', 'partido', 'pastelero', 'piedrita', 'planeta',
    'princesa', 'quiosco', 'recuerdo', 'refugio', 'relámpago', 'rinoceronte', 'salvavidas', 'secreto', 'serpiente', 'soldado',
    'sombrero', 'sorpresa', 'terrario', 'tobogán', 'tormenta', 'tranvía', 'travesía', 'tulipán', 'unicornio', 'volcán',
  ],
  [
    'dinosaurio', 'chocolate', 'mariposa', 'biblioteca', 'explorador', 'primavera', 'brújula', 'fantasía', 'universo', 'pelícano',
    'amistad', 'astronauta', 'acantilado', 'adivinanza', 'aeropuerto', 'almanaque', 'alpinista', 'ambulancia', 'aniversario', 'aprendizaje',
    'arqueólogo', 'aventurero', 'bailarina', 'baterista', 'binoculares', 'bromista', 'caballero', 'cachorrito', 'camarógrafo', 'campamento',
    'candelabro', 'carpinchito', 'carpintero', 'celebración', 'centinela', 'científico', 'circuito', 'colibrí', 'compañero', 'computadora',
    'constelación', 'construcción', 'creatividad', 'cuentacuentos', 'descubrimiento', 'despertador', 'dibujante', 'diccionario', 'diferencia', 'ecologista',
    'electricidad', 'enfermería', 'equipamiento', 'escalofrío', 'espectáculo', 'experimento', 'fabricante', 'fotografía', 'frambuesa', 'geografía',
    'girasoles', 'guardabosque', 'guardabrisas', 'herramienta', 'hipopótamo', 'iluminación', 'imaginación', 'instrumento', 'invernadero', 'investigador',
    'jardinero', 'kilómetro', 'laboratorio', 'lavandería', 'librería', 'magdalena', 'malabarista', 'matemáticas', 'mecánica', 'microscopio',
    'motocicleta', 'movimiento', 'multiplicar', 'naturaleza', 'navegación', 'observatorio', 'organización', 'ornitorrinco', 'palomitas', 'paracaídas',
    'patinador', 'pensamiento', 'personaje', 'planificación', 'platillo', 'preparación', 'rompecabezas', 'sacapuntas', 'saltamontes', 'sastrería',
    'submarino', 'superhéroe', 'tecnología', 'telescopio', 'temperatura', 'terminación', 'trampolín', 'transportar', 'trombón', 'viajero',
    'vocabulario', 'voluntario', 'xilófono', 'zanahoria', 'zoológico',
  ],
]

export const BOSS_COMBOS = [
  ['roca', 'muro', 'piedra'],
  ['magia', 'fuego', 'hielo'],
  ['runa', 'cristal', 'escudo'],
  ['fuerza', 'rayo', 'trueno'],
  ['gigante', 'hechizo', 'guardián'],
]

export const BOSSES = {
  3: {
    name: 'Gigante de piedra',
    combos: BOSS_COMBOS,
    wordsPerCombo: 3,
    speed: 9,
    calmSpeed: 5,
    speedIncrease: .35,
    attack: {
      kind: 'rock',
      label: 'roca',
      launchMessage: '¡Roca en vuelo! Escribe su palabra',
      destroyedMessage: '¡Roca destruida! Continúa el hechizo',
      impactMessage: '¡La roca llegó al castillo!',
      offsetX: -70,
      offsetY: -120,
      arc: 92,
      words: ['sol', 'sal', 'luz', 'pez', 'red', 'ola', 'nube', 'rayo', 'lava', 'luna', 'cubo', 'muro', 'pico', 'roca', 'gema', 'agua', 'aire', 'rama', 'hoja', 'paz'],
      firstDelay: 6,
      calmFirstDelay: 9,
      cooldown: 8,
      calmCooldown: 12,
      flightTime: 7,
      calmFlightTime: 11,
    },
    defeatedMessage: '¡Gigante derrotado!',
    hitMessage: '¡Armadura destruida!',
  },
  5: {
    name: 'Dragón de las Runas',
    combos: [
      ['naturaleza', 'biodiversidad', 'precipitación', 'ecosistema'],
      ['ornitorrinco', 'hipopótamo', 'saltamontes', 'murciélago'],
      ['excursionista', 'rompecabezas', 'descubrimiento', 'extraordinario'],
      ['microscopio', 'experimentación', 'electricidad', 'investigación'],
      ['constelación', 'astronauta', 'observatorio', 'interplanetario'],
      ['encantamiento', 'transformación', 'imaginación', 'criaturas'],
      ['concentración', 'maravilloso', 'hechicería', 'perseverancia'],
    ],
    themes: ['Naturaleza', 'Animales', 'Aventuras', 'Ciencia', 'Espacio', 'Fantasía', 'Magia'],
    wordsPerCombo: 4,
    speed: 5,
    calmSpeed: 3,
    speedIncrease: .5,
    breachX: 315,
    attack: {
      kind: 'fireball',
      label: 'bola de fuego',
      launchMessage: '¡Bola de fuego! Escribe su palabra',
      destroyedMessage: '¡Bola de fuego apagada! Continúa el hechizo',
      impactMessage: '¡El fuego llegó al castillo!',
      offsetX: -120,
      offsetY: -132,
      arc: 36,
      words: ['llama', 'brasa', 'ceniza', 'chispa', 'calor', 'ardor', 'fuego', 'volcán', 'cráter', 'rescate', 'escudo', 'antorcha', 'fogata', 'flama', 'candil', 'viento', 'relámpago', 'truenos', 'aurora', 'destello'],
      firstDelay: 6,
      calmFirstDelay: 8,
      cooldown: 8.5,
      calmCooldown: 11,
      flightTime: 7.5,
      calmFlightTime: 11,
    },
    defeatedMessage: '¡Dragón derrotado!',
    hitMessage: '¡Runa destruida!',
  },
}

// Maximum simultaneous enemies, arrival interval and movement speed in adventure mode.
const WAVE_RULES = [
  { max: 2, interval: 4, speed: 32 },
  { max: 2, interval: 3.7, speed: 37 },
  { max: 4, interval: 2.7, speed: 42 },
  { max: 5, interval: 2.25, speed: 47 },
  { max: 5, interval: 2.35, speed: 48 },
]

export function createGame(mode = 'normal', variant = 'classic') {
  return {
    status: 'ready', mode, variant, level: 1, startLevel: 1, completedLevel: 0, score: 0, lives: 3, maxLives: GAME_MODES[variant].maxLives, solved: 0, mana: null, freezeRemaining: 0, shieldActive: false, shieldFlash: 0, shieldCooldownRemaining: 0, healFlash: 0, healCooldownRemaining: 0,
    stormFlash: 0, stormStrikes: [], stormCooldownRemaining: 0, stormSlowRemaining: 0,
    totalSolved: 0, correct: 0, errors: 0, combo: 0, bestCombo: 0, soundEvents: [],
    enemies: [], boss: null, waveProjectile: null, seenWords: new Set(), particles: [], target: null, spawnTimer: 0, nextId: 1,
    flash: 0, damageFlash: 0, damageCount: 0, lastLostHeart: null, lastDamage: 0, lossAnimationRemaining: 0, message: '', messageTimer: 0, elapsed: 0,
  }
}

export function startGame(mode, variant = 'classic', level = 1) {
  const game = createGame(mode, variant)
  game.status = 'playing'
  if (Number.isInteger(level) && level >= 1 && level <= LEVELS.length) {
    game.level = level
    game.startLevel = level
  }
  if (game.level >= FREEZE.unlockLevel && GAME_MODES[variant].usesMana) unlockMana(game)
  if (GAME_MODES[variant].usesMana && powerTutorialForLevel(game.level)) game.status = 'tutorial'
  return game
}

export function finishTutorial(game) {
  if (game.status !== 'tutorial') return false
  game.status = 'playing'
  game.spawnTimer = Math.max(game.spawnTimer, 1.5)
  notify(game, `¡Nivel ${game.level}!`)
  game.soundEvents.push('menu')
  return true
}

function reservedWords(game) {
  return game.enemies.reduce((total, enemy) => total + enemy.remainingWords, 0)
}

function chooseWord(game, short = false) {
  const dictionary = short ? LEVELS[1].filter(word => word.length <= 5) : LEVELS[game.level - 1]
  const occupied = game.enemies.map(enemy => enemy.word)
  if (game.waveProjectile) occupied.push(game.waveProjectile.word)
  const available = dictionary.filter(word => !occupied.includes(word))
  const unused = available.filter(word => !game.seenWords.has(word))
  const pool = unused.length ? unused : available
  const distinct = pool.filter(word => !occupied.some(other => other[0] === word[0]))
  const candidates = distinct.length ? distinct : pool
  return candidates[Math.floor(Math.random() * candidates.length)]
}

function makeEnemy(game, { kind, word, x, lane, ability = null, remainingWords = 1, small = false }) {
  game.seenWords.add(word)
  return {
    id: game.nextId++, word, typed: 0, wordErrors: 0, x, y: 220 + lane * 76,
    lane, kind, phase: Math.random() * Math.PI * 2, ability, remainingWords, small,
    age: 0, abilityUsed: false, warning: false,
  }
}

function spawn(game) {
  const kinds = enemyKindsForLevel(game.level)
  const kind = kinds[Math.floor(Math.random() * kinds.length)]
  const availableWords = WORDS_PER_LEVEL - game.solved - reservedWords(game)
  const ability = abilityFor(kind, game, availableWords)
  const word = chooseWord(game, ability?.shortWords)
  if (!word) return false

  const x = WIDTH - Math.max(85, word.length * 6 + 20)
  const lanes = [0, 1, 2].filter(lane => !game.enemies.some(enemy =>
    enemy.lane === lane && x - enemy.x < (word.length + enemy.word.length) * 6 + 36
  ))
  if (!lanes.length) return false

  const lane = lanes[Math.floor(Math.random() * lanes.length)]
  game.enemies.push(makeEnemy(game, {
    kind, word, x, lane, ability: ability?.kind ?? null, remainingWords: ability?.words ?? 1,
  }))
  return true
}

function replaceEnemyWord(game, enemy) {
  const word = chooseWord(game, enemy.small)
  if (!word) return false
  game.seenWords.add(word)
  enemy.word = word
  enemy.typed = 0
  enemy.wordErrors = 0
  enemy.remainingWords--
  enemy.abilityUsed = true
  const retreat = Math.min(WIDTH - Math.max(85, word.length * 6 + 20), Math.max(390, enemy.x + 65))
  if (!game.enemies.some(other => other !== enemy && other.lane === enemy.lane &&
      Math.abs(other.x - retreat) < (other.word.length + word.length) * 6 + 36)) enemy.x = retreat
  return true
}

function completeEnemyWord(game, enemy) {
  game.solved++
  game.target = null
  burst(game, enemy)
  game.flash = .25
  game.soundEvents.push('word')

  if (enemy.ability === 'mana' && game.mana !== null) {
    game.mana = Math.min(MANA_MAX, game.mana + ABILITIES.fairy.manaBonus)
    notify(game, '¡Hada derrotada! +15 de maná')
  } else if (enemy.ability === 'split' && !enemy.small) {
    game.enemies = game.enemies.filter(item => item !== enemy)
    const x = Math.min(WIDTH - 85, Math.max(400, enemy.x + 120))
    const first = makeEnemy(game, { kind: 'slime', word: chooseWord(game, true), x, lane: enemy.lane, small: true, remainingWords: game.mode === 'calm' ? 2 : 1 })
    game.enemies.push(first)
    if (game.mode !== 'calm') {
      const lane = [0, 1, 2].find(lane => !game.enemies.some(item => item.lane === lane))
      game.enemies.push(makeEnemy(game, { kind: 'slime', word: chooseWord(game, true), x, lane, small: true }))
    }
    notify(game, '¡El slime se ha dividido!')
    return
  } else if (enemy.remainingWords > 1) {
    replaceEnemyWord(game, enemy)
    notify(game, enemy.ability === 'armor' ? '¡Armadura rota! Una palabra más' : enemy.ability === 'rebuild' ? '¡Esqueleto reconstruido!' : '¡Queda un slime pequeño!')
    return
  } else {
    notify(game, game.combo > 1 ? `¡Racha x${game.combo}!` : '¡Buen hechizo!')
  }

  game.enemies = game.enemies.filter(item => item !== enemy)
}

function burst(game, enemy) {
  for (let i = 0; i < 22; i++) {
    const angle = Math.random() * Math.PI * 2
    const speed = 30 + Math.random() * 150
    game.particles.push({
      x: enemy.x, y: enemy.y - 20, vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed, life: .5 + Math.random() * .4,
      color: ['#ffdf89', '#a5f0bb', '#fff5ca', '#b5a0f4'][i % 4],
    })
  }
}

export function notify(game, message) {
  game.message = message
  game.messageTimer = 1.8
}

export function castFreeze(game) {
  if (!canFreeze(game)) return false
  game.mana -= FREEZE.cost
  game.freezeRemaining = FREEZE.duration
  game.soundEvents.push('freeze')
  notify(game, '¡Congelación!')
  return true
}

export function castShield(game) {
  if (!canShield(game)) return false
  game.mana -= SHIELD.cost
  game.shieldActive = true
  game.soundEvents.push('shield')
  notify(game, '¡Escudo mágico activado!')
  return true
}

export function castHeal(game) {
  if (!canHeal(game)) return false
  game.mana -= HEAL.cost
  game.lives = Math.min(game.maxLives, game.lives + 1)
  game.healFlash = .9
  game.healCooldownRemaining = HEAL.cooldown
  game.soundEvents.push('heal')
  notify(game, '¡Has recuperado un corazón!')
  return true
}

export function castStorm(game) {
  if (!canStorm(game)) return false
  game.mana -= STORM.cost
  game.stormCooldownRemaining = STORM.cooldown
  game.stormFlash = STORM.flashDuration
  game.soundEvents.push('storm')
  game.stormStrikes = []

  if (game.boss) {
    const boss = game.boss
    game.stormSlowRemaining = STORM.slowDuration
    game.stormStrikes.push({ x: boss.x, y: boss.y - 95 })

    if (boss.projectile) {
      game.stormStrikes.push({ x: boss.projectile.x, y: boss.projectile.y })
      burst(game, boss.projectile)
      resolveProjectile(game)
      notify(game, '¡Tormenta! Proyectil destruido')
    } else {
      notify(game, '¡Tormenta! Jefe ralentizado')
    }
  } else {
    const targets = game.enemies.slice().sort((a, b) => a.x - b.x).slice(0, STORM.maxTargets)
    for (const enemy of targets) {
      game.stormStrikes.push({ x: enemy.x, y: enemy.y - 12 })
      burst(game, enemy)
      if (game.target === enemy.id) game.target = null
    }
    game.enemies = game.enemies.filter(enemy => !targets.includes(enemy))
    const destroyedProjectile = Boolean(game.waveProjectile)
    if (game.waveProjectile) {
      game.stormStrikes.push({ x: game.waveProjectile.x, y: game.waveProjectile.y })
      burst(game, game.waveProjectile)
      game.waveProjectile = null
    }
    notify(game, destroyedProjectile ? '¡Tormenta! Proyectil destruido' :
      `¡Tormenta! ${targets.length} ${targets.length === 1 ? 'criatura eliminada' : 'criaturas eliminadas'}`)
  }
  return true
}

function loseLife(game, amount = 1) {
  if (game.lives <= 0) return
  const lost = Math.min(game.lives, amount)
  game.lives -= lost
  game.damageFlash = DAMAGE_FLASH_DURATION
  game.damageCount++
  game.lastLostHeart = game.lives
  game.lastDamage = lost
  game.soundEvents.push(game.lives === 0 ? 'defeat' : 'damage')
  if (game.lives === 0) {
    game.status = 'lost'
    game.lossAnimationRemaining = LOSS_ANIMATION_DURATION
    game.freezeRemaining = 0
    game.shieldActive = false
    game.shieldFlash = 0
    game.healFlash = 0
    game.stormFlash = 0
    game.stormStrikes = []
    game.stormSlowRemaining = 0
    game.flash = 0
  }
}

function recordTypo(game, enemy) {
  game.errors++
  game.combo = 0

  if (enemy && hasWordPenalty(game) && enemy.wordErrors < MAX_WORD_ERRORS) {
    enemy.wordErrors++
    if (enemy.wordErrors === MAX_WORD_ERRORS) {
      loseLife(game)
      notify(game, '¡Cinco errores! Perdiste un corazón')
      return
    }
    if (enemy.wordErrors >= MAX_WORD_ERRORS - 2) {
      game.soundEvents.push('wrong')
      notify(game, `¡Cuidado! ${enemy.wordErrors}/${MAX_WORD_ERRORS} errores`)
      return
    }
  }
  game.soundEvents.push('wrong')
  notify(game, '¡Inténtalo otra vez!')
}

function takeImpact(game, message, calmMessage = message, damage = 1) {
  const blocked = game.shieldActive ? 1 : 0
  if (blocked) {
    game.shieldActive = false
    game.shieldFlash = .65
    game.shieldCooldownRemaining = SHIELD.cooldown
    game.soundEvents.push('shieldBlock')
  }

  const remainingDamage = damage - blocked
  if (game.mode === 'calm') {
    if (!blocked) game.soundEvents.push('impact')
    notify(game, blocked ? '¡Escudo absorbió el impacto!' : calmMessage)
    return
  }
  if (remainingDamage === 0) {
    notify(game, '¡Escudo absorbió el impacto!')
    return
  }

  loseLife(game, remainingDamage)
  notify(game, blocked ? '¡Escudo roto! Perdiste un corazón' : message)
}

function nextLevel(game) {
  game.completedLevel = game.level
  game.stormSlowRemaining = 0
  if (game.level === LEVELS.length) {
    game.boss = null
    game.status = 'won'
    game.soundEvents.push('victory')
    return
  }

  game.level++
  game.soundEvents.push('levelUp')
  game.solved = 0
  game.enemies = []
  game.waveProjectile = null
  game.boss = null
  game.target = null
  game.seenWords.clear()
  game.spawnTimer = 2
  if (GAME_MODES[game.variant].usesMana && powerTutorialForLevel(game.level)) {
    if (game.level === FREEZE.unlockLevel) unlockMana(game)
    game.status = 'tutorial'
  } else {
    notify(game, `¡Nivel ${game.level}!`)
  }
}

function startBoss(game) {
  const config = BOSSES[game.level]
  game.boss = {
    level: game.level, x: 770, y: 362, segment: 0, charge: 0, typed: 0, wordErrors: 0,
    word: config.combos[0][0], hitTimer: 0, defeatTimer: 0,
    projectile: null, lastAttackWord: null,
    throwTimer: config.attack ? (game.mode === 'calm' ? config.attack.calmFirstDelay : config.attack.firstDelay) : null,
  }
  game.soundEvents.push('bossArrival')
  notify(game, game.level === 5 ? '¡Cuatro palabras por hechizo!' : '¡Tres palabras por hechizo!')
}

function completeBossWord(game) {
  const boss = game.boss
  const config = BOSSES[boss.level]
  boss.charge++
  boss.typed = 0
  boss.wordErrors = 0
  if (boss.charge === config.combos[boss.segment].length) {
    boss.segment++
    boss.charge = 0
    boss.hitTimer = .65
    game.score += 100
    game.flash = .25
    burst(game, { x: boss.x, y: boss.y - 100 })
    if (boss.segment === config.combos.length) {
      boss.word = ''
      boss.defeatTimer = 1.8
      game.completedLevel = game.level
      game.soundEvents.push('bossDefeated')
      if (boss.projectile) resolveProjectile(game)
      notify(game, config.defeatedMessage)
      return
    }
    game.soundEvents.push('bossHit')
    notify(game, config.hitMessage)
  } else {
    game.soundEvents.push('word')
    notify(game, `¡Carga ${boss.charge}/${config.wordsPerCombo}!`)
  }
  boss.word = config.combos[boss.segment][boss.charge]
  if (boss.projectile?.waiting) {
    boss.projectile.waiting = false
    game.soundEvents.push(boss.projectile.kind === 'fireball' ? 'fireballThrow' : 'rockThrow')
    notify(game, config.attack.launchMessage)
  }
}

function currentTypingTarget(game) {
  const boss = game.boss
  if (boss?.projectile && !boss.projectile.waiting) return boss.projectile
  if (boss?.word) return boss
  if (game.waveProjectile && !game.waveProjectile.waiting) return game.waveProjectile
  return game.enemies.find(enemy => enemy.id === game.target)
}

export function typeLetter(game, letter) {
  if (game.status !== 'playing' || game.boss?.defeatTimer > 0) return false
  letter = letter.toLocaleLowerCase('es').normalize('NFC')
  if (!/^\p{L}$/u.test(letter)) return false
  let enemy = currentTypingTarget(game)
  if (!enemy) {
    enemy = game.enemies.filter(item => item.word[0] === letter).sort((a, b) => a.x - b.x)[0]
    // A wrong first letter selects the nearest creature in advanced adventure,
    // so its mistakes can be counted against a specific word.
    if (!enemy && hasWordPenalty(game)) {
      enemy = game.enemies.slice().sort((a, b) => a.x - b.x)[0]
    }
    if (enemy) game.target = enemy.id
  }
  if (!enemy || enemy.word[enemy.typed] !== letter) {
    recordTypo(game, enemy)
    return true
  }

  enemy.typed++
  game.correct++
  if (enemy.typed === enemy.word.length) {
    game.combo++
    game.bestCombo = Math.max(game.bestCombo, game.combo)
    game.score += enemy.word.length * 10 + Math.max(0, game.combo - 1) * 5
    game.totalSolved++
    const previousMana = game.mana
    rechargeMana(game)
    if (game.boss?.projectile === enemy || game.waveProjectile === enemy) {
      game.soundEvents.push('projectileDestroyed')
      burst(game, enemy)
      game.score += 25
      game.flash = .25
      if (game.boss) {
        resolveProjectile(game)
        notify(game, BOSSES[game.boss.level].attack.destroyedMessage)
      } else {
        game.waveProjectile = null
        notify(game, '¡Proyectil destruido! Continúa el hechizo')
      }
    } else if (game.boss) {
      completeBossWord(game)
    } else {
      completeEnemyWord(game, enemy)
      if (game.solved === WORDS_PER_LEVEL) {
        game.waveProjectile = null
        if (BOSSES[game.level]) startBoss(game)
        else nextLevel(game)
      } else if (game.waveProjectile?.waiting) {
        startWaveProjectile(game)
      }
    }
    if (previousMana !== null && previousMana < MANA_MAX && game.mana === MANA_MAX) game.soundEvents.push('manaFull')
  } else {
    game.soundEvents.push('correct')
  }
  return true
}

export function releaseTarget(game) {
  const enemy = currentTypingTarget(game)
  if (enemy) enemy.typed = 0
  if (!game.waveProjectile?.waiting) game.target = null
}

function prepareProjectile(game) {
  const boss = game.boss
  const config = BOSSES[boss.level].attack
  const available = config.words.filter(word => word !== boss.lastAttackWord && word !== boss.word)
  const word = available[Math.floor(Math.random() * available.length)]
  const duration = game.mode === 'calm' ? config.calmFlightTime : config.flightTime
  const x = boss.x + config.offsetX
  const y = boss.y + config.offsetY
  boss.lastAttackWord = word
  boss.projectile = {
    kind: config.kind, word, typed: 0, wordErrors: 0, duration, remaining: duration,
    waiting: boss.typed > 0,
    startX: x, startY: y, x, y,
  }
  game.soundEvents.push(boss.projectile.waiting ? 'attackReady' : config.kind === 'fireball' ? 'fireballThrow' : 'rockThrow')
  notify(game, boss.projectile.waiting ? '¡Ataque preparado! Termina tu palabra' : config.launchMessage)
}

function resolveProjectile(game) {
  const boss = game.boss
  const config = BOSSES[boss.level].attack
  boss.projectile = null
  boss.throwTimer = game.mode === 'calm' ? config.calmCooldown : config.cooldown
}

function advanceProjectile(game, dt) {
  const boss = game.boss
  const config = BOSSES[boss.level].attack
  if (!boss.projectile) {
    boss.throwTimer -= dt
    if (boss.throwTimer <= 0) {
      prepareProjectile(game)
      return true
    }
    return false
  }

  const projectile = boss.projectile
  if (projectile.waiting) {
    // The boss continues advancing while the player finishes the active word.
    // Keep the projectile at the boss's attack origin until its flight starts.
    projectile.startX = projectile.x = boss.x + config.offsetX
    projectile.startY = projectile.y = boss.y + config.offsetY
    return false
  }
  const changed = advanceFlight(projectile, dt, config.arc)
  if (projectile.remaining > 0) return changed

  burst(game, projectile)
  game.combo = 0
  resolveProjectile(game)
  takeImpact(game, config.impactMessage, '¡Sigue con tu hechizo!')
  return true
}

function advanceFlight(projectile, dt, arc) {
  const previousSecond = Math.ceil(projectile.remaining)
  projectile.remaining = Math.max(0, projectile.remaining - dt)
  const progress = 1 - projectile.remaining / projectile.duration
  projectile.x = projectile.startX + (178 - projectile.startX) * progress
  projectile.y = projectile.startY + (325 - projectile.startY) * progress - Math.sin(progress * Math.PI) * arc
  return previousSecond !== Math.ceil(projectile.remaining)
}

function advanceBoss(game, dt, movementDt) {
  const boss = game.boss
  boss.hitTimer = Math.max(0, boss.hitTimer - dt)
  if (boss.defeatTimer > 0) {
    boss.defeatTimer -= dt
    if (boss.defeatTimer <= 0) {
      nextLevel(game)
      return true
    }
    return false
  }

  // A direct boss collision sends it back and applies the mode's contact damage.
  // The player retains all completed words and armor segments.
  const config = BOSSES[boss.level]
  const calm = game.mode === 'calm'
  const acceleration = (config.speedIncrease || 0) * boss.segment
  const speed = calm ? config.calmSpeed + acceleration / 2 : config.speed + acceleration
  boss.x -= speed * movementDt
  if (boss.x <= (config.breachX || 270)) {
    boss.x = 770
    if (config.attack) resolveProjectile(game)
    takeImpact(game, '¡Golpe directo del jefe!', '¡Sigue cargando tu hechizo!', GAME_MODES[game.variant].bossContactDamage)
    return true
  }
  return config.attack ? advanceProjectile(game, movementDt) : false
}

export function advance(game, dt) {
  if (game.status !== 'playing' && game.status !== 'lost') return false
  const wasDamaged = game.damageFlash > 0
  game.damageFlash = Math.max(0, game.damageFlash - dt)
  let changed = wasDamaged && game.damageFlash === 0
  if (game.status === 'lost') {
    const wasAnimating = game.lossAnimationRemaining > 0
    game.lossAnimationRemaining = Math.max(0, game.lossAnimationRemaining - dt)
    return changed || (wasAnimating && game.lossAnimationRemaining === 0)
  }
  game.elapsed += dt
  game.spawnTimer -= dt
  game.flash = Math.max(0, game.flash - dt)
  game.shieldFlash = Math.max(0, game.shieldFlash - dt)
  game.healFlash = Math.max(0, game.healFlash - dt)
  game.stormFlash = Math.max(0, game.stormFlash - dt)
  if (game.stormFlash === 0 && game.stormStrikes.length) game.stormStrikes = []
  const hadMessage = game.messageTimer > 0
  game.messageTimer = Math.max(0, game.messageTimer - dt)
  if (hadMessage && !game.messageTimer) changed = true

  const previousShieldCooldown = Math.ceil(game.shieldCooldownRemaining)
  game.shieldCooldownRemaining = Math.max(0, game.shieldCooldownRemaining - dt)
  if (previousShieldCooldown !== Math.ceil(game.shieldCooldownRemaining)) changed = true

  const previousHealCooldown = Math.ceil(game.healCooldownRemaining)
  game.healCooldownRemaining = Math.max(0, game.healCooldownRemaining - dt)
  if (previousHealCooldown !== Math.ceil(game.healCooldownRemaining)) changed = true

  const previousStormCooldown = Math.ceil(game.stormCooldownRemaining)
  game.stormCooldownRemaining = Math.max(0, game.stormCooldownRemaining - dt)
  if (previousStormCooldown !== Math.ceil(game.stormCooldownRemaining)) changed = true

  const previousFreeze = Math.ceil(game.freezeRemaining)
  const frozenTime = Math.min(game.freezeRemaining, dt)
  game.freezeRemaining = Math.max(0, game.freezeRemaining - dt)
  const stormSlowTime = Math.min(game.stormSlowRemaining, dt)
  game.stormSlowRemaining = Math.max(0, game.stormSlowRemaining - dt)
  // When both powers overlap, the stronger slowdown applies.
  const movementDt = dt - stormSlowTime * (1 - STORM.speedMultiplier)
    - Math.max(0, frozenTime - stormSlowTime) * (1 - FREEZE.speedMultiplier)
  if (previousFreeze !== Math.ceil(game.freezeRemaining)) changed = true

  if (game.boss) changed = advanceBoss(game, dt, movementDt) || changed
  else changed = advanceEnemies(game, movementDt) || changed

  const cooldownFinished = (previousShieldCooldown > 0 && game.shieldCooldownRemaining === 0) ||
    (previousHealCooldown > 0 && game.healCooldownRemaining === 0) ||
    (previousStormCooldown > 0 && game.stormCooldownRemaining === 0) ||
    (previousFreeze > 0 && game.freezeRemaining === 0)
  if (cooldownFinished && game.status === 'playing') {
    game.soundEvents.push('powerReady')
    changed = true
  }

  for (const p of game.particles) {
    p.x += p.vx * dt
    p.y += p.vy * dt
    p.vy += 85 * dt
    p.life -= dt
  }
  game.particles = game.particles.filter(p => p.life > 0)
  return changed
}

function prepareWaveProjectile(game, enemy) {
  const config = WAVE_ATTACKS[enemy.ability]
  const occupied = game.enemies.map(item => item.word)
  const available = config.words.filter(word => !occupied.includes(word))
  const words = available.length ? available : config.words
  const word = words[Math.floor(Math.random() * words.length)]
  const duration = game.mode === 'calm' ? config.calmDuration : config.duration
  const x = enemy.x - 28
  const y = enemy.y - 20
  game.waveProjectile = {
    kind: enemy.ability, word, typed: 0, wordErrors: 0, duration, remaining: duration,
    sourceId: enemy.id, waiting: Boolean(currentTypingTarget(game)?.typed),
    startX: x, startY: y, x, y,
  }
  enemy.abilityUsed = true
  if (game.waveProjectile.waiting) {
    game.soundEvents.push('attackReady')
    notify(game, '¡Ataque preparado! Termina tu palabra')
  } else {
    startWaveProjectile(game)
  }
}

function startWaveProjectile(game) {
  const projectile = game.waveProjectile
  if (!projectile) return
  // A prepared attack is already committed when the creature's word is solved.
  projectile.waiting = false
  game.soundEvents.push(projectile.kind === 'fireball' ? 'fireballThrow' : 'rockThrow')
  notify(game, WAVE_ATTACKS[projectile.kind].launchMessage)
}

function advanceEnemyAbility(game, enemy) {
  if (enemy.abilityUsed) return false
  if (enemy.ability === 'teleport') {
    const config = ABILITIES.ghost
    const warningAfter = game.mode === 'calm' ? config.calmWarningAfter : config.warningAfter
    if (!enemy.warning && enemy.age >= warningAfter && enemy.x > 360) {
      enemy.warning = true
      game.soundEvents.push('attackReady')
      return true
    }
    if (enemy.warning && enemy.age >= warningAfter + config.warningDuration) {
      const destination = Math.max(320, enemy.x - 80)
      const clear = !game.enemies.some(other => other !== enemy && other.lane === enemy.lane &&
        Math.abs(other.x - destination) < (other.word.length + enemy.word.length) * 6 + 36)
      if (clear) enemy.x = destination
      enemy.warning = false
      enemy.abilityUsed = true
      return true
    }
  }
  const attack = WAVE_ATTACKS[enemy.ability]
  if (attack && !game.waveProjectile &&
      enemy.age >= (game.mode === 'calm' ? attack.calmPrepareAfter : attack.prepareAfter) && enemy.x > 390) {
    prepareWaveProjectile(game, enemy)
    return true
  }
  return false
}

function advanceWaveProjectile(game, dt) {
  const projectile = game.waveProjectile
  if (!projectile) return false
  if (projectile.waiting) {
    const source = game.enemies.find(enemy => enemy.id === projectile.sourceId)
    if (!source) {
      game.waveProjectile = null
      return true
    }
    projectile.startX = projectile.x = source.x - 28
    projectile.startY = projectile.y = source.y - 20
    if (!game.enemies.some(enemy => enemy.id === game.target)) {
      startWaveProjectile(game)
      return true
    }
    return false
  }

  const changed = advanceFlight(projectile, dt, WAVE_ATTACKS[projectile.kind].arc)
  if (projectile.remaining > 0) return changed
  burst(game, projectile)
  game.waveProjectile = null
  game.combo = 0
  takeImpact(game, WAVE_ATTACKS[projectile.kind].impactMessage, '¡Sigue practicando!')
  return true
}

function advanceEnemies(game, dt) {
  let changed = false
  const calm = game.mode === 'calm'
  const wave = WAVE_RULES[game.level - 1]
  const maxEnemies = calm ? 1 : wave.max
  if (game.spawnTimer <= 0 && game.enemies.length < maxEnemies &&
      game.solved + reservedWords(game) < WORDS_PER_LEVEL) {
    if (spawn(game)) {
      game.spawnTimer = calm ? 2 : wave.interval
      changed = true
    }
  }

  for (const enemy of game.enemies) {
    enemy.age += dt
    enemy.x -= (calm ? 22 : wave.speed) * dt * enemySpeedMultiplier(enemy)
    changed = advanceEnemyAbility(game, enemy) || changed
  }
  const escaped = game.enemies.filter(enemy => enemy.x < 160)
  for (const enemy of escaped) {
    game.enemies = game.enemies.filter(item => item !== enemy)
    if (game.target === enemy.id) game.target = null
    game.combo = 0
    takeImpact(game, '¡Cuidado con el castillo!', '¡Puedes seguir practicando!')
    changed = true
    if (game.status === 'lost') break
  }
  if (game.status === 'playing') changed = advanceWaveProjectile(game, dt) || changed
  return changed
}

export function snapshot(game) {
  const target = currentTypingTarget(game)
  return {
    status: game.status, mode: game.mode, variant: game.variant, level: game.level, startLevel: game.startLevel, completedLevel: game.completedLevel, score: game.score, mana: game.mana, freezeRemaining: game.freezeRemaining, shieldActive: game.shieldActive, shieldCooldownRemaining: game.shieldCooldownRemaining,
    lives: game.lives, maxLives: game.maxLives, damageFlash: game.damageFlash, damageCount: game.damageCount, lastLostHeart: game.lastLostHeart, lastDamage: game.lastDamage, lossAnimationRemaining: game.lossAnimationRemaining, healCooldownRemaining: game.healCooldownRemaining, stormCooldownRemaining: game.stormCooldownRemaining, enemyCount: game.enemies.length, solved: game.solved, totalSolved: game.totalSolved,
    combo: game.combo, bestCombo: game.bestCombo, message: game.messageTimer ? game.message : '',
    correct: game.correct, errors: game.errors,
    waveProjectile: game.waveProjectile && { ...game.waveProjectile },
    boss: game.boss && { ...game.boss, projectile: game.boss.projectile && { ...game.boss.projectile } },
    target: target && { ...target },
  }
}
