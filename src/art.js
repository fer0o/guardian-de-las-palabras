import { WIDTH, HEIGHT, BOSSES, DAMAGE_FLASH_DURATION, LOSS_ANIMATION_DURATION } from './game.js'
import { MANA_MAX } from './mana.js'
import { FREEZE, canFreeze, SHIELD, canShield, HEAL, canHeal, STORM, canStorm } from './powers.js'

export const FREEZE_SLOT = { x: 250, y: 377, width: 150, height: 38 }
export const SHIELD_SLOT = { x: 408, y: 377, width: 150, height: 38 }
export const HEAL_SLOT = { x: 566, y: 377, width: 150, height: 38 }
export const STORM_SLOT = { x: 724, y: 377, width: 150, height: 38 }

const wizardPixels = [
  '.......a........',
  '......aaa.......',
  '.....aaaaa......',
  '....aabaaba.....',
  '...aaaaabaaa....',
  '..aaaaaaaaaaa...',
  '.....cccc.......',
  '....cddcdce.....',
  '....cddcdce.....',
  '.....cccee......',
  '....aaeeaa......',
  '...aabbbbaa..f..',
  '...aabbbbaa..g..',
  '..aaaabbbaaa.g..',
  '..aaaaaaaaaa.g..',
  '...aa....aa..g..',
  '..hhh....hhh....',
]
const wizardColors = { a: '#74575f', b: '#b487b7', c: '#f9caa0', d: '#332b3c', e: '#f4e4cd', f: '#f7d783', g: '#987345', h: '#332b3c' }

const restingWizardPixels = [
  '.....aa.........',
  '....aaaa........',
  '...aaaaaa.......',
  '..aaaaabaaaa....',
  '.aaaaaaaaaaaa...',
  '....cccc........',
  '...cddcdc.......',
  '....ccee........',
  '...aabeea.......',
  '..aabbbbaa......',
  '..aaaaaaaahhh...',
  '.hhh...hhh.gggff',
]

const monsters = [
  {
    pixels: ['....aaaa....','..aaaaaaaa..','.aaaaaaaaaa.','.aabaaaaba..','aaacaaaacaaa','aaaaaaaaaaaa','aaddaaaaddaa','.aaaaaaaaaa.','..aa....aa..'],
    colors: { a: '#84bb85', b: '#eff6d5', c: '#293e36', d: '#598c66' },
  },
  {
    pixels: ['...a....a...', '..aaa..aaa..', '.aaaaaaaaaa.', 'aaaaaaaaaaaa', 'aabbaaabbaa.', 'aabcaaabca..', '.aaaaaaaaaa.', '..addddddaa.', '...aa..aa...'],
    colors: { a: '#c5a1db', b: '#fff0d4', c: '#443452', d: '#9a75b7' },
  },
  {
    pixels: ['.....aa.....', '....abaa....', '...aaaaaa...', '..aaaaaaaa..', '.aacaacaaaa.', 'aaadaadaaaaa','aaaaaaaaaaaa','.aaabbbbaaa.','...aa..aa...'],
    colors: { a: '#e7b36f', b: '#f8d9a4', c: '#fcf3dc', d: '#5d3c38' },
  },
]

function sprite(ctx, pixels, colors, x, y, scale) {
  pixels.forEach((row, j) => {
    Array.from(row).forEach((pixel, i) => {
      if (!colors[pixel]) return
      ctx.fillStyle = colors[pixel]
      ctx.fillRect(Math.round(x + i * scale), Math.round(y + j * scale), scale, scale)
    })
  })
}

function rect(ctx, color, x, y, w, h) {
  ctx.fillStyle = color
  ctx.fillRect(Math.round(x), Math.round(y), w, h)
}

function polygon(ctx, color, points) {
  ctx.fillStyle = color
  ctx.beginPath()
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y))
  ctx.closePath()
  ctx.fill()
}

function pine(ctx, x, y, s, color) {
  rect(ctx, '#343848', x - s * .09, y - s * .32, s * .18, s * .37)
  for (let i = 0; i < 3; i++) {
    const h = s * .58
    const base = y - i * s * .24
    polygon(ctx, color, [[x, base - h], [x + s * (.34 - i * .05), base], [x - s * (.34 - i * .05), base]])
  }
}

function backdrop(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 250)
  sky.addColorStop(0, '#292c48')
  sky.addColorStop(1, '#a08aa2')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, WIDTH, HEIGHT)
  for (let i = 0; i < 32; i++) {
    const x = (i * 137 + 48) % WIDTH
    const y = (i * 53 + 19) % 160
    rect(ctx, i % 4 ? '#bdb3c6' : '#f5e4bb', x, y, i % 4 ? 2 : 3, i % 4 ? 2 : 3)
  }
  ctx.fillStyle = '#f2d9aa'
  ctx.beginPath()
  ctx.arc(735, 73, 35, 0, Math.PI * 2)
  ctx.fill()
  rect(ctx, '#ead1aa', 712, 51, 7, 5)
  rect(ctx, '#ead1aa', 742, 78, 9, 6)
  polygon(ctx, '#666579', [[0, 216], [120, 136], [220, 194], [360, 100], [515, 205], [650, 131], [790, 205], [900, 145], [960, 184], [960, 300], [0, 300]])
  polygon(ctx, '#4c5965', [[0,220],[135,174],[240,222],[380,155],[490,225],[640,178],[780,214],[900,170],[960,217],[960,300],[0,300]])
  for (let i = 0; i < 28; i++) pine(ctx, i * 37 + 10, 248 + (i % 3) * 7, 70 + (i * 19) % 53, i % 2 ? '#364f51' : '#415b58')
  rect(ctx, '#536b55', 0, 249, WIDTH, 171)
  rect(ctx, '#77906a', 0, 250, WIDTH, 9)
  polygon(ctx, '#a28e78', [[198, 274], [960, 277], [960, 400], [0, 400], [0, 361], [155, 312]])
  rect(ctx, '#8f7c69', 0, 397, WIDTH, 8)
  rect(ctx, '#3d5849', 0, 405, WIDTH, 15)
  for (let i = 0; i < 90; i++) {
    const x = (i * 71 + 31) % WIDTH
    const y = 278 + (i * 33) % 119
    rect(ctx, i % 2 ? '#b09a80' : '#8e7e70', x, y, 4 + (i % 4) * 3, 2)
  }
  for (let i = 0; i < 35; i++) {
    const x = (i * 79 + 20) % WIDTH
    const y = i % 2 ? 264 + i % 8 : 410
    rect(ctx, '#adc18a', x, y, 3, 5)
    rect(ctx, '#adc18a', x + 3, y + 2, 5, 3)
  }

  // The castle gate is the point the guardian protects.
  rect(ctx, '#413b50', 0, 153, 151, 221)
  rect(ctx, '#777184', 0, 158, 142, 216)
  rect(ctx, '#a39aac', 0, 159, 135, 9)
  for (let i = 0; i < 5; i++) {
    rect(ctx, '#777184', i * 32, 137, 19, 22)
    rect(ctx, '#b6a6b5', i * 32, 137, 19, 5)
  }
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 5; col++) {
      const x = col * 31 - (row % 2) * 15
      const y = 173 + row * 22
      rect(ctx, '#676174', x, y, 25, 2)
    }
  }
  rect(ctx, '#4b4354', 43, 244, 66, 130)
  rect(ctx, '#4b4354', 51, 229, 50, 24)
  rect(ctx, '#a39aac', 37, 244, 6, 130)
  rect(ctx, '#a39aac', 109, 244, 6, 130)
  rect(ctx, '#cfb58e', 58, 186, 20, 30)
  rect(ctx, '#514756', 61, 189, 6, 24)
  rect(ctx, '#514756', 70, 189, 5, 24)
  rect(ctx, '#e4af71', 119, 228, 8, 21)
  rect(ctx, '#f9d99c', 117, 224, 12, 9)
}

// Pixel-sized stone slabs share a dark outline and a lighter upper edge.
function stone(ctx, x, y, w, h, shade, light, dark) {
  rect(ctx, '#363641', x, y + 5, w, h - 5)
  rect(ctx, '#363641', x + 5, y, w - 10, h)
  rect(ctx, shade, x + 5, y + 5, w - 10, h - 10)
  rect(ctx, light, x + 10, y + 5, w - 20, 5)
  rect(ctx, dark, x + 5, y + h - 10, w - 10, 5)
  rect(ctx, dark, x + w - 15, y + 15, 5, 10)
  rect(ctx, dark, x + w - 20, y + 25, 10, 5)
}

function drawGolem(ctx, boss, time, frozen) {
  const defeated = boss.segment === BOSSES[boss.level].combos.length
  const fall = defeated ? 1 - Math.max(0, boss.defeatTimer) / 1.8 : 0
  const impact = boss.hitTimer > 0 ? Math.round(Math.sin(boss.hitTimer * 48) * 4) : 0
  const x = Math.round(boss.x) + impact
  const y = boss.y + (defeated ? Math.round(fall * 36) : Math.round(Math.sin(time * 3) * 3))

  ctx.save()
  ctx.globalAlpha = 1 - fall * .75
  ctx.fillStyle = '#514d4e'
  ctx.beginPath()
  ctx.ellipse(x, boss.y + 5, 88, 12, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.translate(x, y)
  const body = frozen ? ['#688fb5', '#b0d9f4', '#445f8b'] : ['#777c87', '#a4a9b0', '#595e6b']
  const throwing = boss.projectile && boss.projectile.duration - boss.projectile.remaining < .5
  const armLift = throwing ? 12 : 0
  const armor = boss.hitTimer > .35 ? ['#e4cf9b', '#fff1bd', '#ad8e73'] : frozen ? ['#8bc2e7', '#d4f2ff', '#557ba6'] : ['#96999f', '#c5c7c6', '#717581']

  // A broad, friendly golem with a mossy crown and five removable armor slabs.
  stone(ctx, -55 - fall * 25, -45, 45, 45, ...body)
  stone(ctx, 10 + fall * 25, -45, 45, 45, ...body)
  stone(ctx, -45, -120, 90, 85, ...body)
  stone(ctx, -75 - fall * 45, -100 - armLift, 40, 70, ...body)
  stone(ctx, 35 + fall * 45, -100, 40, 70, ...body)
  stone(ctx, -40, -177, 80, 65, ...body)

  if (boss.segment < 1) stone(ctx, -98, -132 - armLift, 55, 45, ...armor)
  if (boss.segment < 2) stone(ctx, 43, -132, 55, 45, ...armor)
  if (boss.segment < 3) stone(ctx, -95, -70 - armLift, 50, 45, ...armor)
  if (boss.segment < 4) stone(ctx, 45, -70, 50, 45, ...armor)
  if (boss.segment < 5) {
    stone(ctx, -40, -113, 80, 65, ...armor)
    rect(ctx, '#4d5665', -15, -97, 30, 30)
    rect(ctx, '#6bb9ae', -10, -92, 20, 20)
    rect(ctx, '#b6f1c9', -5, -87, 10, 10)
  }

  rect(ctx, '#658f70', -30, -177, 40, 5)
  rect(ctx, '#658f70', 15, -172, 15, 10)
  rect(ctx, '#86af7e', -25, -182, 20, 5)
  rect(ctx, '#86af7e', 15, -177, 10, 5)
  // The giant's eyes soften when the final armor falls.
  rect(ctx, '#454653', -25, -153, 20, 15)
  rect(ctx, '#454653', 5, -153, 20, 15)
  if (!defeated) {
    const eye = boss.segment < 3 ? '#f6d48d' : '#b3e9be'
    rect(ctx, eye, -20, -148, 10, 5)
    rect(ctx, eye, 10, -148, 10, 5)
    rect(ctx, '#535563', -10, -130, 20, 5)
  } else {
    rect(ctx, '#b3e9be', -20, -148, 10, 3)
    rect(ctx, '#b3e9be', 10, -148, 10, 3)
    rect(ctx, '#535563', -10, -129, 20, 5)
  }
  ctx.restore()

  drawBossSpell(ctx, boss, x, y - 92)
  drawBossWord(ctx, boss, x, y - 223, (!boss.projectile || boss.projectile.waiting))
}

function drawRock(ctx, rock, time, frozen) {
  const x = Math.round(rock.x)
  const y = Math.round(rock.y)
  // A flying, tumbling stone with a visible countdown under its word.
  ctx.save()
  for (let i = 1; i <= 3; i++) {
    ctx.globalAlpha = .42 - i * .09
    rect(ctx, '#e5c6a1', x + 18 + i * 11, y + i * 3, 12, 4)
  }
  ctx.globalAlpha = 1
  ctx.translate(x, y)
  ctx.rotate(time * 3)
  polygon(ctx, '#393943', [[-21, -12], [-10, -22], [11, -22], [22, -10], [22, 12], [9, 22], [-12, 22], [-22, 8]])
  polygon(ctx, frozen ? '#8ebee3' : '#8b9299', [[-16, -10], [-8, -17], [9, -17], [17, -8], [17, 9], [7, 17], [-10, 17], [-17, 6]])
  rect(ctx, frozen ? '#ddf3ff' : '#c2c5c9', -10, -15, 15, 5)
  rect(ctx, '#737985', 3, 2, 14, 5)
  rect(ctx, '#666b76', -5, 7, 12, 7)
  rect(ctx, '#b3b8bd', -14, -6, 5, 8)
  ctx.restore()

  drawProjectileWord(ctx, rock, x, y)
}

function drawFireball(ctx, projectile, time, frozen) {
  const x = Math.round(projectile.x)
  const y = Math.round(projectile.y)
  const flicker = Math.round(Math.sin(time * 18) * 6)
  ctx.save()
  ctx.translate(x, y)
  ctx.globalAlpha = .23
  ctx.fillStyle = frozen ? '#80caff' : '#fe7952'
  ctx.beginPath()
  ctx.arc(0, 0, 35 + Math.abs(flicker), 0, Math.PI * 2)
  ctx.fill()
  ctx.globalAlpha = 1
  // Stepped flame shapes and a pale core, with the tail flickering as it flies.
  polygon(ctx, frozen ? '#477ab1' : '#b95143', [[-27, -10], [-18, -21], [4, -25], [20, -15], [42, -18 + flicker], [30, -5], [58, 0], [35, 8], [46, 18 - flicker], [19, 15], [6, 25], [-19, 20], [-27, 10]])
  polygon(ctx, frozen ? '#6baee4' : '#ef7b4b', [[-22, -9], [-13, -17], [3, -20], [17, -10], [34, -12 + flicker], [24, 0], [42, 4], [20, 12], [6, 19], [-16, 15], [-22, 6]])
  polygon(ctx, frozen ? '#b4e2ff' : '#ffbc62', [[-17, -7], [-10, -13], [5, -14], [14, -5], [28, 1], [13, 9], [4, 14], [-12, 10], [-17, 4]])
  rect(ctx, frozen ? '#e3f7ff' : '#fff2b6', -12, -7, 17, 14)
  rect(ctx, '#fff9df', -10, -4, 10, 7)
  for (let i = 0; i < 4; i++) {
    const spark = (time * 25 + i * 11) % 45
    ctx.globalAlpha = 1 - spark / 45
    rect(ctx, frozen ? '#b4e2ff' : i % 2 ? '#ffbc62' : '#f38250', 25 + spark, -12 + i * 8 + flicker, 4, 4)
  }
  ctx.restore()
  drawProjectileWord(ctx, projectile, x, y)
}

function drawProjectileWord(ctx, projectile, x, y) {
  ctx.save()
  ctx.font = 'bold 25px monospace'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  const width = ctx.measureText(projectile.word).width
  const boxWidth = Math.max(90, width + 24)
  const left = x - width / 2
  const labelY = y + 32
  const urgent = projectile.remaining <= 3 || projectile.wordErrors >= 3
  const accent = projectile.waiting ? '#818aa9' : urgent ? '#f19184' : projectile.kind === 'fireball' ? '#ffad76' : '#f7d297'
  rect(ctx, accent, x - boxWidth / 2, labelY, boxWidth, 40)
  rect(ctx, '#252c3f', x - boxWidth / 2 + 2, labelY + 2, boxWidth - 4, 36)
  const typed = projectile.word.slice(0, projectile.typed)
  ctx.fillStyle = '#a4e5ab'
  ctx.fillText(typed, left, labelY + 17)
  ctx.fillStyle = '#fff7dd'
  ctx.fillText(projectile.word.slice(projectile.typed), left + ctx.measureText(typed).width, labelY + 17)
  if (projectile.waiting) {
    ctx.font = 'bold 10px monospace'
    ctx.textAlign = 'center'
    ctx.fillStyle = '#b3bad2'
    ctx.fillText('SIGUIENTE', x, labelY + 31)
  } else {
    rect(ctx, '#515365', x - boxWidth / 2 + 5, labelY + 32, boxWidth - 10, 4)
    rect(ctx, accent, x - boxWidth / 2 + 5, labelY + 32, (boxWidth - 10) * projectile.remaining / projectile.duration, 4)
  }
  ctx.restore()
}

const dragonPalettes = [
  ['#7e78c5', '#a5a0e4', '#514b89', '#c1a5df'],
  ['#8d70bd', '#b79add', '#5e4886', '#cc9bd3'],
  ['#a069b7', '#c795d1', '#70417c', '#d5a1c7'],
  ['#b45e9b', '#d88db3', '#783b6c', '#e3a1b3'],
  ['#c35f82', '#e993a5', '#893e62', '#eda99d'],
  ['#d57176', '#f0a08c', '#9b454e', '#f2bc95'],
  ['#e18c66', '#f5bb85', '#a05b4d', '#f6d59d'],
  ['#e6b478', '#f9d9a1', '#a57658', '#fae1b1'],
]

let dragonCanvas

function drawDragon(ctx, boss, time, frozen) {
  if (!dragonCanvas) {
    dragonCanvas = document.createElement('canvas')
    dragonCanvas.width = 56
    dragonCanvas.height = 42
  }
  const pixel = dragonCanvas.getContext('2d')
  pixel.clearRect(0, 0, 56, 42)
  const [skin, light, shadow, membrane] = frozen ? ['#76a9d8', '#c4e8ff', '#426590', '#a0caec'] : dragonPalettes[boss.segment]
  const outline = '#383247'
  const defeated = boss.segment === BOSSES[boss.level].combos.length
  const fall = defeated ? 1 - Math.max(0, boss.defeatTimer) / 1.8 : 0
  const flap = defeated ? Math.round(fall * 7) : Math.round(Math.sin(time * (4 + boss.segment * .28)) * 5)

  // Far wing and tail, drawn at a low resolution for crisp pixel edges.
  polygon(pixel, outline, [[22, 24], [22, 13], [28, 3 + flap], [40, 1 + flap], [37, 9 + flap], [44, 12 + flap], [39, 22], [32, 25]])
  polygon(pixel, shadow, [[24, 22], [24, 14], [29, 5 + flap], [37, 3 + flap], [34, 10 + flap], [41, 13 + flap], [37, 20], [30, 23]])
  polygon(pixel, outline, [[30, 26], [39, 24], [45, 21], [48, 16], [52, 17], [54, 23], [51, 29], [44, 33], [34, 35]])
  polygon(pixel, skin, [[32, 27], [40, 26], [47, 22], [49, 19], [51, 19], [52, 23], [49, 28], [43, 31], [34, 33]])
  polygon(pixel, light, [[49, 19], [50, 13], [55, 18], [52, 23]])
  rect(pixel, shadow, 39, 29, 6, 2)

  // Torso, neck and haunches.
  polygon(pixel, outline, [[14, 14], [23, 15], [28, 20], [36, 23], [40, 29], [37, 36], [29, 38], [16, 38], [10, 34], [9, 26], [12, 21]])
  polygon(pixel, skin, [[15, 16], [22, 17], [27, 22], [35, 24], [38, 29], [35, 34], [28, 36], [17, 36], [12, 33], [11, 27], [14, 22]])
  polygon(pixel, light, [[14, 22], [19, 23], [22, 28], [24, 34], [19, 36], [15, 34], [12, 31], [12, 27]])
  rect(pixel, '#ebc993', 14, 27, 6, 2)
  rect(pixel, '#ebc993', 15, 31, 8, 2)
  rect(pixel, shadow, 26, 32, 9, 2)

  // Nearby wing flexes independently around the shoulder.
  polygon(pixel, outline, [[23, 25], [23, 14], [29, 4 + flap], [36, 0 + flap], [47, 4 + flap], [42, 10 + flap], [52, 15 + flap], [43, 18 + flap], [40, 25], [30, 22]])
  polygon(pixel, membrane, [[25, 22], [25, 14], [30, 6 + flap], [36, 2 + flap], [44, 5 + flap], [39, 11 + flap], [49, 15 + flap], [41, 16 + flap], [38, 22], [30, 20]])
  polygon(pixel, shadow, [[25, 23], [28, 16], [36, 2 + flap], [33, 15], [41, 11 + flap], [36, 17], [41, 16 + flap], [38, 22], [30, 20]])
  rect(pixel, light, 24, 21, 5, 4)

  // Four feet and the dragon's long muzzle, eyes, horns, and scales.
  rect(pixel, outline, 13, 35, 9, 6)
  rect(pixel, skin, 14, 35, 7, 4)
  rect(pixel, light, 13, 39, 2, 2)
  rect(pixel, light, 16, 39, 2, 2)
  rect(pixel, outline, 29, 35, 10, 6)
  rect(pixel, skin, 30, 35, 8, 4)
  rect(pixel, light, 29, 39, 2, 2)
  rect(pixel, light, 32, 39, 2, 2)
  polygon(pixel, outline, [[4, 14], [7, 9], [15, 7], [22, 10], [24, 17], [21, 24], [12, 25], [4, 23], [1, 19], [1, 16]])
  polygon(pixel, skin, [[5, 15], [8, 11], [15, 9], [20, 12], [22, 17], [19, 22], [12, 23], [5, 21], [3, 19], [3, 17]])
  rect(pixel, light, 5, 16, 10, 4)
  rect(pixel, light, 8, 11, 8, 2)
  polygon(pixel, '#ebd3a4', [[12, 10], [11, 3], [15, 4], [17, 9]])
  polygon(pixel, '#ebd3a4', [[19, 12], [21, 5], [24, 7], [22, 13]])
  rect(pixel, outline, 13, 14, 6, 5)
  rect(pixel, defeated ? '#c1e6b7' : '#ffe6a1', 14, 15, 4, 3)
  rect(pixel, outline, 15, 15, defeated ? 3 : 1, 3)
  rect(pixel, shadow, 4, 17, 2, 2)
  rect(pixel, outline, 5, 21, 7, 1)
  rect(pixel, '#fff0cd', 11, 21, 2, 2)
  if (boss.projectile && boss.projectile.duration - boss.projectile.remaining < .4) {
    rect(pixel, '#f47e4b', 1, 19, 6, 4)
    rect(pixel, '#ffdc88', 1, 20, 4, 2)
  }

  // Seven glowing runes fade individually as the player completes the combos.
  for (let i = 0; i < 7; i++) {
    const col = 23 + i * 2
    const row = 26 + (i % 2) * 3
    rect(pixel, i < boss.segment ? shadow : '#ffe7a7', col, row, 2, 2)
    if (i >= boss.segment) rect(pixel, '#fff5d5', col, row, 1, 1)
  }

  const x = Math.round(boss.x) + (boss.hitTimer > 0 ? Math.round(Math.sin(boss.hitTimer * 45) * 4) : 0)
  const y = boss.y + (defeated ? Math.round(fall * 25) : Math.round(Math.sin(time * 3) * 4))
  ctx.save()
  ctx.globalAlpha = 1 - fall * .85
  ctx.fillStyle = '#514d4e'
  ctx.beginPath()
  ctx.ellipse(x, boss.y + 5, 105, 12, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(dragonCanvas, x - 140, y - 210, 280, 210)
  ctx.restore()

  drawBossSpell(ctx, boss, x, y - 75)
  drawBossWord(ctx, boss, x, y - 215, (!boss.projectile || boss.projectile.waiting))
}

function drawBossSpell(ctx, boss, x, y) {
  if (boss.hitTimer > 0) {
    const progress = 1 - boss.hitTimer / .65
    const beamX = 182 + (x - 182) * Math.min(1, progress * 4)
    ctx.save()
    ctx.globalAlpha = boss.hitTimer / .65
    ctx.strokeStyle = '#fff0b7'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(182, 330)
    ctx.lineTo(beamX, y)
    ctx.stroke()
    ctx.strokeStyle = '#f1c676'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(x, y, 16 + progress * 85, 0, Math.PI * 2)
    ctx.stroke()
    ctx.restore()
  }
}

function drawBossWord(ctx, boss, x, labelY, active = true) {
  if (!boss.word) return
  ctx.font = 'bold 27px monospace'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  const width = ctx.measureText(boss.word).width
  const left = x - width / 2
  ctx.save()
  if (!active) ctx.globalAlpha = .65
  rect(ctx, active ? boss.wordErrors >= 3 ? '#f19184' : '#f3cb87' : '#8e8d9a', left - 17, labelY, width + 34, 40)
  rect(ctx, '#252c3f', left - 14, labelY + 3, width + 28, 34)
  const typed = boss.word.slice(0, boss.typed)
  ctx.fillStyle = '#a4e5ab'
  ctx.fillText(typed, left, labelY + 20)
  ctx.fillStyle = '#fff7dd'
  const typedWidth = ctx.measureText(typed).width
  ctx.fillText(boss.word.slice(boss.typed), left + typedWidth, labelY + 20)
  if (active) rect(ctx, '#f4ce83', left + typedWidth, labelY + 32, 16, 2)
  ctx.restore()
}

// Keep the animated fill local to the renderer, while the game tracks real mana.
let manaAnimation = { game: null, value: 0, time: 0 }

function drawMana(ctx, game, time) {
  if (manaAnimation.game !== game) {
    manaAnimation = { game, value: 0, time }
  }
  const dt = Math.max(0, time - manaAnimation.time)
  manaAnimation.time = time
  if (game.mana === null) return

  const difference = game.mana - manaAnimation.value
  manaAnimation.value += Math.sign(difference) * Math.min(Math.abs(difference), dt * 65)

  // The reserve sits directly beneath the guardian in the foreground.
  const x = 12
  const y = 377
  const width = 230
  const trackWidth = width - 12
  const fillWidth = Math.round(trackWidth * manaAnimation.value / MANA_MAX)

  ctx.save()
  rect(ctx, '#202437', x, y, width, 38)
  rect(ctx, '#667fbc', x + 3, y + 3, width - 6, 32)
  rect(ctx, '#292d46', x + 5, y + 5, width - 10, 28)
  rect(ctx, '#91bdf0', x + 10, y + 8, 4, 4)
  rect(ctx, '#91bdf0', x + 8, y + 10, 8, 4)
  rect(ctx, '#91bdf0', x + 10, y + 14, 4, 3)

  ctx.textBaseline = 'top'
  ctx.font = 'bold 15px monospace'
  ctx.textAlign = 'left'
  ctx.fillStyle = '#d3e5ff'
  ctx.fillText('MANÁ', x + 21, y + 6)
  ctx.textAlign = 'right'
  ctx.fillStyle = '#b6d7ff'
  ctx.fillText(`${game.mana}/${MANA_MAX}`, x + width - 9, y + 6)

  rect(ctx, '#141e36', x + 6, y + 22, trackWidth, 10)
  if (fillWidth > 0) {
    rect(ctx, '#378ce5', x + 6, y + 22, fillWidth, 10)
    rect(ctx, '#9ad8ff', x + 6, y + 22, fillWidth, 3)
    rect(ctx, '#2459b0', x + 6, y + 30, fillWidth, 2)
    rect(ctx, '#c7ecff', x + 6 + Math.max(0, fillWidth - 3), y + 23, Math.min(3, fillWidth), 6)
  }
  ctx.restore()
}

function snowflake(ctx, x, y, color, size = 2) {
  rect(ctx, color, x - size, y - size * 3, size * 2, size * 6)
  rect(ctx, color, x - size * 3, y - size, size * 6, size * 2)
  for (const dx of [-1, 1]) {
    for (const dy of [-1, 1]) {
      rect(ctx, color, x + dx * size * 2 - size / 2, y + dy * size * 2 - size / 2, size, size)
    }
  }
}

function drawFrost(ctx, game, time) {
  if (game.freezeRemaining <= 0) return
  ctx.save()
  ctx.globalAlpha = .14
  rect(ctx, '#9bcfff', 0, 0, WIDTH, HEIGHT)
  ctx.globalAlpha = .75
  for (let i = 0; i < 20; i++) {
    const x = (i * 97 + Math.sin(time + i) * 20 + WIDTH) % WIDTH
    const y = (i * 47 + time * 17) % HEIGHT
    snowflake(ctx, x, y, '#d8f2ff', i % 3 === 0 ? 2 : 1)
  }
  ctx.restore()
}

function shieldIcon(ctx, x, y, color, size) {
  polygon(ctx, color, [[x - size * 3, y - size * 3], [x + size * 3, y - size * 3], [x + size * 3, y + size], [x, y + size * 4], [x - size * 3, y + size]])
  polygon(ctx, '#305d80', [[x - size * 2, y - size * 2], [x + size * 2, y - size * 2], [x + size * 2, y + size], [x, y + size * 3], [x - size * 2, y + size]])
  rect(ctx, color, x - size, y - size, size * 2, size * 3)
}

function heartIcon(ctx, x, y, color, size) {
  const pixels = ['.aa.aa.', 'aaaaaaa', 'aaaaaaa', '.aaaaa.', '..aaa..', '...a...']
  sprite(ctx, pixels, { a: color }, x - size * 3.5, y - size * 2.5, size)
}

function drawHealing(ctx, game) {
  if (game.healFlash <= 0) return
  const progress = 1 - game.healFlash / .9
  ctx.save()
  ctx.globalAlpha = 1 - progress
  ctx.strokeStyle = '#a7e9b1'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.arc(154, 329, 22 + progress * 52, 0, Math.PI * 2)
  ctx.stroke()
  heartIcon(ctx, 154, 278 - progress * 42, '#baf4c0', 4)
  for (let i = 0; i < 6; i++) {
    const angle = i * Math.PI / 3
    const distance = 20 + progress * 45
    rect(ctx, '#baf4c0', 154 + Math.cos(angle) * distance, 329 + Math.sin(angle) * distance, 5, 5)
  }
  ctx.restore()
}

function drawShield(ctx, game, time) {
  if (!game.shieldActive && game.shieldFlash <= 0) return
  const impact = game.shieldActive ? 0 : 1 - game.shieldFlash / .65
  const scale = 1 + impact * .35
  const x = 154
  const y = 330
  const outline = [
    [-34, -41], [0, -54], [34, -41], [46, -14], [46, 13],
    [30, 34], [0, 48], [-30, 34], [-46, 13], [-46, -14],
  ]
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  ctx.globalAlpha = game.shieldActive ? .22 : .35 * (1 - impact)
  polygon(ctx, '#80caff', outline)
  ctx.globalAlpha = game.shieldActive ? .85 : 1 - impact
  ctx.strokeStyle = '#a9e3ff'
  ctx.lineWidth = game.shieldActive ? 3 : 5
  ctx.beginPath()
  outline.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))
  ctx.closePath()
  ctx.stroke()
  rect(ctx, '#e0f7ff', -32, -42, 14, 3)
  rect(ctx, '#e0f7ff', 41, -10, 3, 16)
  for (let i = 0; i < 4; i++) {
    const angle = time * 1.4 + i * Math.PI / 2
    const sparkleX = Math.cos(angle) * 44
    const sparkleY = Math.sin(angle) * 48
    rect(ctx, '#d1f3ff', sparkleX, sparkleY, 4, 4)
  }
  ctx.restore()
}

function lightningIcon(ctx, x, y, color, size) {
  polygon(ctx, color, [
    [x + size, y - size * 4], [x - size * 3, y + size],
    [x - size, y + size], [x - size, y + size * 4],
    [x + size * 4, y - size], [x + size, y - size],
  ])
}

function drawLightning(ctx, x, y, index, intensity) {
  const points = [[x - 30 + index * 12, 0], [x + 13, y * .23], [x - 19, y * .41], [x + 21, y * .62], [x - 12, y * .79], [x, y]]
  ctx.beginPath()
  points.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))
  ctx.strokeStyle = '#a78bfa'
  ctx.lineWidth = 12
  ctx.globalAlpha = intensity * .38
  ctx.stroke()
  ctx.strokeStyle = '#e7c0ff'
  ctx.lineWidth = 6
  ctx.globalAlpha = intensity * .9
  ctx.stroke()
  ctx.strokeStyle = '#fff3a5'
  ctx.lineWidth = 2
  ctx.stroke()

  ctx.beginPath()
  ctx.moveTo(x - 19, y * .41)
  ctx.lineTo(x - 48, y * .55)
  ctx.lineTo(x - 34, y * .68)
  ctx.strokeStyle = '#cfb5ff'
  ctx.lineWidth = 3
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(x, y, 10 + (1 - intensity) * 37, 0, Math.PI * 2)
  ctx.strokeStyle = '#ffe3a3'
  ctx.lineWidth = 3
  ctx.stroke()

  for (let i = 0; i < 7; i++) {
    const angle = i * Math.PI * 2 / 7
    const distance = 12 + (1 - intensity) * 42
    rect(ctx, i % 2 ? '#d5b4ff' : '#fff0b1', x + Math.cos(angle) * distance, y + Math.sin(angle) * distance, 5, 5)
  }
}

function drawStorm(ctx, game, time) {
  if (game.stormFlash > 0) {
    const intensity = game.stormFlash / STORM.flashDuration
    ctx.save()
    ctx.globalAlpha = intensity * .13
    rect(ctx, '#a78bfa', 0, 0, WIDTH, HEIGHT)
    game.stormStrikes.forEach((strike, i) => drawLightning(ctx, strike.x, strike.y, i, intensity))
    ctx.restore()
  }

  if (game.boss && game.stormSlowRemaining > 0) {
    ctx.save()
    ctx.globalAlpha = .8
    for (let i = 0; i < 6; i++) {
      const angle = time * 2 + i * Math.PI / 3
      const x = game.boss.x + Math.cos(angle) * 85
      const y = game.boss.y - 90 + Math.sin(angle) * 65
      lightningIcon(ctx, x, y, i % 2 ? '#e6b9ff' : '#ffe8a8', 2)
    }
    ctx.restore()
  }
}

function drawPowerSlot(ctx, slot, { active, available, icon, label, detail, key, progress, readyColor = '#a9e3ff' }) {
  const { x, y, width, height } = slot
  const accent = active || available ? readyColor : '#818aa9'

  ctx.save()
  rect(ctx, '#202437', x, y, width, height)
  rect(ctx, accent, x + 3, y + 3, width - 6, height - 6)
  rect(ctx, active ? '#305d80' : available ? '#2d4b70' : '#292d46', x + 5, y + 5, width - 10, height - 10)
  icon(ctx, x + 20, y + 17, accent, 3)
  ctx.font = 'bold 13px monospace'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.fillStyle = accent
  ctx.fillText(label, x + 39, y + 6)
  ctx.font = 'bold 12px monospace'
  ctx.fillText(detail, x + 39, y + 21)
  rect(ctx, available || active ? '#c0eaff' : '#4e5672', x + width - 24, y + 9, 16, 17)
  ctx.fillStyle = available || active ? '#253b5a' : '#bdc3d6'
  ctx.textAlign = 'center'
  ctx.fillText(key, x + width - 16, y + 11)
  if (progress > 0) {
    rect(ctx, active ? '#bce9ff' : '#818aa9', x + 5, y + height - 5, Math.round((width - 10) * progress), 3)
  }
  ctx.restore()
}

function drawPowers(ctx, game) {
  if (game.mana === null) return
  const freezing = game.freezeRemaining > 0
  drawPowerSlot(ctx, FREEZE_SLOT, {
    active: freezing,
    available: canFreeze(game),
    icon: snowflake,
    label: 'CONGELAR',
    detail: freezing ? `${Math.ceil(game.freezeRemaining)}s` : `${FREEZE.cost} MANÁ`,
    key: '1',
    progress: game.freezeRemaining / FREEZE.duration,
  })
  drawPowerSlot(ctx, SHIELD_SLOT, {
    active: game.shieldActive,
    available: canShield(game),
    icon: shieldIcon,
    label: 'ESCUDO',
    detail: game.shieldActive ? 'ACTIVO' : game.shieldCooldownRemaining > 0 ? `ESPERA ${Math.ceil(game.shieldCooldownRemaining)}s` : `${SHIELD.cost} MANÁ`,
    key: '2',
    progress: game.shieldActive ? 1 : game.shieldCooldownRemaining > 0 ? 1 - game.shieldCooldownRemaining / SHIELD.cooldown : 0,
  })
  if (game.level >= HEAL.unlockLevel) {
    drawPowerSlot(ctx, HEAL_SLOT, {
      active: game.healFlash > 0,
      available: canHeal(game),
      icon: heartIcon,
      label: 'CURACIÓN',
      detail: game.healCooldownRemaining > 0 ? `ESPERA ${Math.ceil(game.healCooldownRemaining)}s` : `${HEAL.cost} MANÁ`,
      key: '3',
      progress: game.healCooldownRemaining > 0 ? 1 - game.healCooldownRemaining / HEAL.cooldown : 0,
    })
  }
  if (game.level >= STORM.unlockLevel) {
    drawPowerSlot(ctx, STORM_SLOT, {
      active: game.stormFlash > 0,
      available: canStorm(game),
      icon: lightningIcon,
      label: 'TORMENTA',
      detail: game.stormCooldownRemaining > 0 ? `ESPERA ${Math.ceil(game.stormCooldownRemaining)}s` : `${STORM.cost} MANÁ`,
      key: '4',
      progress: game.stormCooldownRemaining > 0 ? 1 - game.stormCooldownRemaining / STORM.cooldown : 0,
      readyColor: '#ffe6a1',
    })
  }
}

function drawDamage(ctx, game) {
  if (game.damageFlash <= 0) return
  const intensity = game.damageFlash / DAMAGE_FLASH_DURATION
  const progress = 1 - intensity
  ctx.save()
  // A brief, fading tint and red edges keep the words readable.
  ctx.globalAlpha = intensity * .17
  rect(ctx, '#cd4b53', 0, 0, WIDTH, HEIGHT)
  ctx.globalAlpha = intensity * .65
  rect(ctx, '#e66e72', 0, 0, WIDTH, 6)
  rect(ctx, '#e66e72', 0, HEIGHT - 6, WIDTH, 6)
  rect(ctx, '#e66e72', 0, 0, 6, HEIGHT)
  rect(ctx, '#e66e72', WIDTH - 6, 0, 6, HEIGHT)

  ctx.globalAlpha = intensity
  heartIcon(ctx, 153, 278 - progress * 32, '#ffb1a7', 3)
  ctx.font = 'bold 18px monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#fff0dc'
  ctx.fillText(`-${game.lastDamage}`, 176, 278 - progress * 32)
  ctx.restore()
}

function drawLossScene(ctx, game) {
  if (game.status !== 'lost') return
  const progress = 1 - game.lossAnimationRemaining / LOSS_ANIMATION_DURATION
  ctx.save()

  // A soft fade follows the guardian sitting down to rest.
  const dim = Math.max(0, (progress - .18) / .82)
  ctx.globalAlpha = dim * .44
  rect(ctx, '#121828', 0, 0, WIDTH, HEIGHT)

  // The remaining magic drifts upward and fades away.
  if (progress < 1) {
    for (let i = 0; i < 8; i++) {
      const angle = i * Math.PI / 4
      const distance = 12 + progress * 60
      const x = 162 + Math.cos(angle) * distance
      const y = 315 + Math.sin(angle) * distance * .6 - progress * 54
      ctx.globalAlpha = (1 - progress) * .8
      rect(ctx, i % 2 ? '#c4d8ef' : '#ffe1a0', x, y, i % 2 ? 3 : 4, i % 2 ? 3 : 4)
    }
  }
  ctx.restore()
}

let landscape
export function draw(ctx, game, time) {
  if (!landscape) {
    landscape = document.createElement('canvas')
    landscape.width = WIDTH
    landscape.height = HEIGHT
    backdrop(landscape.getContext('2d'))
  }
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(landscape, 0, 0)
  const frozen = game.freezeRemaining > 0
  drawFrost(ctx, game, time)
  ctx.globalAlpha = .7
  for (let i = 0; i < 13; i++) {
    const x = (i * 91 + 200 + Math.sin(time + i) * 15) % WIDTH
    const y = 175 + (i * 37) % 210 + Math.cos(time * 1.3 + i) * 8
    rect(ctx, '#f9e3a1', x, y, 3, 3)
  }
  ctx.globalAlpha = 1
  const bob = Math.round(Math.sin(time * 3) * 1.5)
  ctx.fillStyle = '#615d58'
  ctx.beginPath()
  ctx.ellipse(155, 366, 29, 6, 0, 0, Math.PI * 2)
  ctx.fill()
  drawShield(ctx, game, time)
  drawHealing(ctx, game)
  const damageOffset = game.damageFlash > 0 ? Math.round(Math.sin(game.damageFlash * 45) * 5 * game.damageFlash / DAMAGE_FLASH_DURATION) : 0
  const lossProgress = game.status === 'lost' ? 1 - game.lossAnimationRemaining / LOSS_ANIMATION_DURATION : 0
  if (game.status === 'lost' && lossProgress >= .24) {
    sprite(ctx, restingWizardPixels, wizardColors, 122, 318, 4)
  } else {
    const crouch = game.status === 'lost' ? Math.round(lossProgress * 45) : 0
    sprite(ctx, wizardPixels, wizardColors, 122 + damageOffset, 296 + bob + crouch, 4)
  }
  if (game.flash > 0) {
    ctx.strokeStyle = '#fff3b3'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(176, 330, 12 + (0.25 - game.flash) * 100, 0, Math.PI * 2)
    ctx.stroke()
  }

  drawMana(ctx, game, time)
  drawPowers(ctx, game)

  if (game.boss) {
    if (game.boss.level === 5) drawDragon(ctx, game.boss, time, frozen)
    else drawGolem(ctx, game.boss, time, frozen)
    const projectile = game.boss.projectile
    if (projectile?.kind === 'fireball') drawFireball(ctx, projectile, time, frozen)
    else if (projectile) drawRock(ctx, projectile, time, frozen)
  }

  for (const enemy of game.enemies.slice().sort((a, b) => a.y - b.y)) {
    const x = Math.round(enemy.x)
    const y = enemy.y + Math.round(Math.sin(time * 7 + enemy.phase) * 3)
    const monster = monsters[enemy.kind]
    const active = game.target === enemy.id
    ctx.fillStyle = '#6d6157'
    ctx.beginPath()
    ctx.ellipse(x, enemy.y + 14, 25, 5, 0, 0, Math.PI * 2)
    ctx.fill()
    sprite(ctx, monster.pixels, frozen ? { a: '#85bde7', b: '#e2f4ff', c: '#3d628b', d: '#508fbc' } : monster.colors, x - 24, y - 29, 4)

    ctx.font = 'bold 20px monospace'
    const textWidth = ctx.measureText(enemy.word).width
    const width = Math.max(52, textWidth + 20)
    rect(ctx, active ? enemy.wordErrors >= 3 ? '#f19184' : '#f4ce83' : '#262d3e', x - width / 2, y - 67, width, 30)
    if (active) rect(ctx, '#253347', x - width / 2 + 2, y - 65, width - 4, 26)
    ctx.textBaseline = 'middle'
    ctx.textAlign = 'left'
    ctx.fillStyle = '#a4e5ab'
    ctx.fillText(enemy.word.slice(0, enemy.typed), x - textWidth / 2, y - 51)
    ctx.fillStyle = '#fff7dd'
    ctx.fillText(enemy.word.slice(enemy.typed), x - textWidth / 2 + ctx.measureText(enemy.word.slice(0, enemy.typed)).width, y - 51)
    if (active) {
      const cursor = x - textWidth / 2 + ctx.measureText(enemy.word.slice(0, enemy.typed)).width
      rect(ctx, '#f4ce83', cursor, y - 40, 12, 2)
    }
  }
  for (const p of game.particles) {
    ctx.globalAlpha = Math.min(1, p.life * 2)
    rect(ctx, p.color, p.x, p.y, 5, 5)
  }
  ctx.globalAlpha = 1
  drawStorm(ctx, game, time)
  drawDamage(ctx, game)
  drawLossScene(ctx, game)
}
