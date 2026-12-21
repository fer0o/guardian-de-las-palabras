import { WIDTH, HEIGHT, BOSSES } from './game.js'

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

function drawGolem(ctx, boss, time) {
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
  const body = ['#777c87', '#a4a9b0', '#595e6b']
  const throwing = boss.projectile && boss.projectile.duration - boss.projectile.remaining < .5
  const armLift = throwing ? 12 : 0
  const armor = boss.hitTimer > .35 ? ['#e4cf9b', '#fff1bd', '#ad8e73'] : ['#96999f', '#c5c7c6', '#717581']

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
  drawBossWord(ctx, boss, x, y - 223, !boss.projectile)
}

function drawRock(ctx, rock, time) {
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
  polygon(ctx, '#8b9299', [[-16, -10], [-8, -17], [9, -17], [17, -8], [17, 9], [7, 17], [-10, 17], [-17, 6]])
  rect(ctx, '#c2c5c9', -10, -15, 15, 5)
  rect(ctx, '#737985', 3, 2, 14, 5)
  rect(ctx, '#666b76', -5, 7, 12, 7)
  rect(ctx, '#b3b8bd', -14, -6, 5, 8)
  ctx.restore()

  drawProjectileWord(ctx, rock, x, y)
}

function drawFireball(ctx, projectile, time) {
  const x = Math.round(projectile.x)
  const y = Math.round(projectile.y)
  const flicker = Math.round(Math.sin(time * 18) * 6)
  ctx.save()
  ctx.translate(x, y)
  ctx.globalAlpha = .23
  ctx.fillStyle = '#fe7952'
  ctx.beginPath()
  ctx.arc(0, 0, 35 + Math.abs(flicker), 0, Math.PI * 2)
  ctx.fill()
  ctx.globalAlpha = 1
  // Stepped flame shapes and a pale core, with the tail flickering as it flies.
  polygon(ctx, '#b95143', [[-27, -10], [-18, -21], [4, -25], [20, -15], [42, -18 + flicker], [30, -5], [58, 0], [35, 8], [46, 18 - flicker], [19, 15], [6, 25], [-19, 20], [-27, 10]])
  polygon(ctx, '#ef7b4b', [[-22, -9], [-13, -17], [3, -20], [17, -10], [34, -12 + flicker], [24, 0], [42, 4], [20, 12], [6, 19], [-16, 15], [-22, 6]])
  polygon(ctx, '#ffbc62', [[-17, -7], [-10, -13], [5, -14], [14, -5], [28, 1], [13, 9], [4, 14], [-12, 10], [-17, 4]])
  rect(ctx, '#fff2b6', -12, -7, 17, 14)
  rect(ctx, '#fff9df', -10, -4, 10, 7)
  for (let i = 0; i < 4; i++) {
    const spark = (time * 25 + i * 11) % 45
    ctx.globalAlpha = 1 - spark / 45
    rect(ctx, i % 2 ? '#ffbc62' : '#f38250', 25 + spark, -12 + i * 8 + flicker, 4, 4)
  }
  ctx.restore()
  drawProjectileWord(ctx, projectile, x, y)
}

function drawProjectileWord(ctx, projectile, x, y) {
  ctx.font = 'bold 25px monospace'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  const width = ctx.measureText(projectile.word).width
  const boxWidth = Math.max(90, width + 24)
  const left = x - width / 2
  const labelY = y + 32
  const urgent = projectile.remaining <= 3
  const accent = urgent ? '#f19184' : projectile.kind === 'fireball' ? '#ffad76' : '#f7d297'
  rect(ctx, accent, x - boxWidth / 2, labelY, boxWidth, 40)
  rect(ctx, '#252c3f', x - boxWidth / 2 + 2, labelY + 2, boxWidth - 4, 36)
  const typed = projectile.word.slice(0, projectile.typed)
  ctx.fillStyle = '#a4e5ab'
  ctx.fillText(typed, left, labelY + 17)
  ctx.fillStyle = '#fff7dd'
  ctx.fillText(projectile.word.slice(projectile.typed), left + ctx.measureText(typed).width, labelY + 17)
  rect(ctx, '#515365', x - boxWidth / 2 + 5, labelY + 32, boxWidth - 10, 4)
  rect(ctx, accent, x - boxWidth / 2 + 5, labelY + 32, (boxWidth - 10) * projectile.remaining / projectile.duration, 4)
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

function drawDragon(ctx, boss, time) {
  if (!dragonCanvas) {
    dragonCanvas = document.createElement('canvas')
    dragonCanvas.width = 56
    dragonCanvas.height = 42
  }
  const pixel = dragonCanvas.getContext('2d')
  pixel.clearRect(0, 0, 56, 42)
  const [skin, light, shadow, membrane] = dragonPalettes[boss.segment]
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
  drawBossWord(ctx, boss, x, y - 215, !boss.projectile)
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
  rect(ctx, active ? '#f3cb87' : '#8e8d9a', left - 17, labelY, width + 34, 40)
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
  sprite(ctx, wizardPixels, wizardColors, 122, 296 + bob, 4)
  if (game.flash > 0) {
    ctx.strokeStyle = '#fff3b3'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(176, 330, 12 + (0.25 - game.flash) * 100, 0, Math.PI * 2)
    ctx.stroke()
  }

  if (game.boss) {
    if (game.boss.level === 5) drawDragon(ctx, game.boss, time)
    else drawGolem(ctx, game.boss, time)
    const projectile = game.boss.projectile
    if (projectile?.kind === 'fireball') drawFireball(ctx, projectile, time)
    else if (projectile) drawRock(ctx, projectile, time)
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
    sprite(ctx, monster.pixels, monster.colors, x - 24, y - 29, 4)

    ctx.font = 'bold 20px monospace'
    const textWidth = ctx.measureText(enemy.word).width
    const width = Math.max(52, textWidth + 20)
    rect(ctx, active ? '#f4ce83' : '#262d3e', x - width / 2, y - 67, width, 30)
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
}
