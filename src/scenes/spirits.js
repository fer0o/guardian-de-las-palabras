import { rect, polygon, sky, stars, moon, ground, castle, floatingLights } from './shared.js'

function spiritTree(ctx, x, y, scale, color, trunk) {
  rect(ctx, trunk, x - 6 * scale, y - 95 * scale, 12 * scale, 95 * scale)
  polygon(ctx, trunk, [[x, y - 47 * scale], [x - 30 * scale, y - 78 * scale], [x - 27 * scale, y - 88 * scale], [x + 5 * scale, y - 60 * scale]])
  rect(ctx, color, x - 36 * scale, y - 122 * scale, 72 * scale, 34 * scale)
  rect(ctx, color, x - 24 * scale, y - 141 * scale, 48 * scale, 22 * scale)
  rect(ctx, color, x - 48 * scale, y - 105 * scale, 96 * scale, 16 * scale)
  rect(ctx, '#a0c5b266', x - 24 * scale, y - 137 * scale, 32 * scale, 3 * scale)
}

function mushroom(ctx, x, y, scale, cap, glow) {
  rect(ctx, '#465767', x - 3 * scale, y - 19 * scale, 8 * scale, 19 * scale)
  rect(ctx, '#b8cbb5', x - 2 * scale, y - 19 * scale, 5 * scale, 15 * scale)
  rect(ctx, cap, x - 12 * scale, y - 26 * scale, 27 * scale, 9 * scale)
  rect(ctx, cap, x - 8 * scale, y - 32 * scale, 19 * scale, 8 * scale)
  rect(ctx, glow, x - 10 * scale, y - 23 * scale, 22 * scale, 3 * scale)
  rect(ctx, glow, x - 4 * scale, y - 29 * scale, 3 * scale, 3 * scale)
  rect(ctx, glow, x + 6 * scale, y - 27 * scale, 4 * scale, 3 * scale)
}

export const spirits = {
  name: 'Bosque de los espíritus',
  drawBackground(ctx) {
    sky(ctx, '#172b45', '#537d84')
    stars(ctx, ['#a4ebd2', '#b3c8dc', '#d6a9e4'], 40)
    moon(ctx, 720, 70, 39, '#bce8cf', '#a4cdbf')
    for (let i = 0; i < 15; i++) spiritTree(ctx, i * 72 + 20, 248, .75 + (i % 3) * .16, '#264852', '#293c4b')
    for (let i = 0; i < 9; i++) spiritTree(ctx, i * 123 + 38, 253, 1 + (i % 3) * .18, i % 2 ? '#315b65' : '#294e5e', '#30434f')
    for (let i = 0; i < 11; i++) mushroom(ctx, 170 + i * 77, 253, 1.15 + (i % 3) * .35, i % 2 ? '#977ba8' : '#549e9c', '#b3e8cc')
    ground(ctx, { base: '#375d5b', edge: '#548d79', path: '#687f81', pathEdge: '#53676b', foreground: '#263f47', pathMarks: ['#5b7276', '#789595'] })
    for (let i = 0; i < 20; i++) {
      const x = (i * 71 + 170) % 960
      const y = i % 2 ? 269 : 410
      mushroom(ctx, x, y, .33 + (i % 3) * .06, '#7b95c2', '#a4e9ce')
    }
    castle(ctx, { shadow: '#263744', wall: '#536c76', highlight: '#8aa0a9', cap: '#a6b9c0', mortar: '#425d68', gate: '#323e52', gateFrame: '#879eab', window: '#9cdbcb', windowDark: '#39515d', torch: '#7bc7bb', flame: '#c5f5d9' })
  },
  drawAmbient(ctx, time) {
    floatingLights(ctx, time, ['#a5f4d5', '#c7bdf8', '#83d4e9'], 25)
  },
}
