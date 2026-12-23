import { WIDTH, HEIGHT } from '../game.js'

export function rect(ctx, color, x, y, w, h) {
  ctx.fillStyle = color
  ctx.fillRect(Math.round(x), Math.round(y), w, h)
}

export function polygon(ctx, color, points) {
  ctx.fillStyle = color
  ctx.beginPath()
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y))
  ctx.closePath()
  ctx.fill()
}

export function sky(ctx, top, bottom) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 250)
  gradient.addColorStop(0, top)
  gradient.addColorStop(1, bottom)
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, WIDTH, HEIGHT)
}

export function stars(ctx, palette, count = 32) {
  for (let i = 0; i < count; i++) {
    const x = (i * 137 + 48) % WIDTH
    const y = (i * 53 + 19) % 160
    rect(ctx, palette[i % palette.length], x, y, i % 4 ? 2 : 3, i % 4 ? 2 : 3)
  }
}

export function moon(ctx, x, y, radius, color, crater) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()
  rect(ctx, crater, x - radius + 12, y - radius + 13, 7, 5)
  rect(ctx, crater, x + 7, y + 5, 9, 6)
}

export function pine(ctx, x, y, s, color, trunk = '#343848', snow = null) {
  rect(ctx, trunk, x - s * .09, y - s * .32, s * .18, s * .37)
  for (let i = 0; i < 3; i++) {
    const h = s * .58
    const base = y - i * s * .24
    const half = s * (.34 - i * .05)
    polygon(ctx, color, [[x, base - h], [x + half, base], [x - half, base]])
    if (snow) {
      polygon(ctx, snow, [[x, base - h], [x + half * .58, base - h * .42], [x, base - h * .54], [x - half * .58, base - h * .42]])
    }
  }
}

export function ground(ctx, palette) {
  rect(ctx, palette.base, 0, 249, WIDTH, 171)
  rect(ctx, palette.edge, 0, 250, WIDTH, 9)
  polygon(ctx, palette.path, [[198, 274], [960, 277], [960, 400], [0, 400], [0, 361], [155, 312]])
  rect(ctx, palette.pathEdge, 0, 397, WIDTH, 8)
  rect(ctx, palette.foreground, 0, 405, WIDTH, 15)
  for (let i = 0; i < 90; i++) {
    const x = (i * 71 + 31) % WIDTH
    const y = 278 + (i * 33) % 119
    rect(ctx, palette.pathMarks[i % palette.pathMarks.length], x, y, 4 + (i % 4) * 3, 2)
  }
}

export function castle(ctx, palette) {
  const { shadow, wall, highlight, cap, mortar, gate, gateFrame, window, windowDark, torch, flame } = palette
  rect(ctx, shadow, 0, 153, 151, 221)
  rect(ctx, wall, 0, 158, 142, 216)
  rect(ctx, highlight, 0, 159, 135, 9)
  for (let i = 0; i < 5; i++) {
    rect(ctx, wall, i * 32, 137, 19, 22)
    rect(ctx, cap, i * 32, 137, 19, 5)
  }
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 5; col++) {
      rect(ctx, mortar, col * 31 - (row % 2) * 15, 173 + row * 22, 25, 2)
    }
  }
  rect(ctx, gate, 43, 244, 66, 130)
  rect(ctx, gate, 51, 229, 50, 24)
  rect(ctx, gateFrame, 37, 244, 6, 130)
  rect(ctx, gateFrame, 109, 244, 6, 130)
  rect(ctx, window, 58, 186, 20, 30)
  rect(ctx, windowDark, 61, 189, 6, 24)
  rect(ctx, windowDark, 70, 189, 5, 24)
  rect(ctx, torch, 119, 228, 8, 21)
  rect(ctx, flame, 117, 224, 12, 9)
}

export function floatingLights(ctx, time, colors, count = 13) {
  ctx.save()
  ctx.globalAlpha = .7
  for (let i = 0; i < count; i++) {
    const x = (i * 91 + 200 + Math.sin(time + i) * 15) % WIDTH
    const y = 175 + (i * 37) % 210 + Math.cos(time * 1.3 + i) * 8
    rect(ctx, colors[i % colors.length], x, y, 3, 3)
  }
  ctx.restore()
}
