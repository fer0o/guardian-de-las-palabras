import { rect, polygon, sky, stars, moon, ground, castle, floatingLights } from './shared.js'

function pillar(ctx, x, y, height, colors, broken = false) {
  const [shade, stone, light] = colors
  rect(ctx, shade, x - 7, y - 8, 45, 8)
  rect(ctx, light, x - 3, y - 14, 36, 6)
  rect(ctx, shade, x, y - height, 30, height - 14)
  rect(ctx, stone, x + 4, y - height + 4, 22, height - 18)
  rect(ctx, light, x + 7, y - height + 5, 4, height - 21)
  for (let offset = 22; offset < height - 6; offset += 23) rect(ctx, shade, x + 4, y - offset, 22, 2)
  if (broken) {
    rect(ctx, shade, x + 13, y - height, 17, 8)
    rect(ctx, light, x, y - height, 13, 3)
  } else {
    rect(ctx, shade, x - 5, y - height - 7, 40, 9)
    rect(ctx, light, x - 4, y - height - 7, 38, 3)
  }
}

export const ruins = {
  name: 'Ruinas antiguas',
  drawBackground(ctx) {
    sky(ctx, '#514b66', '#c4ab96')
    stars(ctx, ['#d7c5ab', '#e3ceae'], 16)
    moon(ctx, 737, 79, 43, '#ead1a3', '#dbbf97')
    polygon(ctx, '#8a7e89', [[0, 218], [127, 159], [245, 193], [398, 128], [535, 202], [665, 154], [822, 211], [960, 167], [960, 270], [0, 270]])
    polygon(ctx, '#756771', [[0, 228], [190, 188], [345, 223], [485, 182], [650, 225], [800, 171], [960, 216], [960, 270], [0, 270]])
    const distant = ['#635a68', '#857a83', '#a99ba0']
    for (const [x, height] of [[211, 87], [313, 117], [433, 75], [559, 134], [701, 97], [821, 115], [928, 70]]) {
      pillar(ctx, x, 249, height, distant, x % 2 === 1)
    }
    rect(ctx, '#766a76', 310, 121, 153, 9)
    rect(ctx, '#9a8990', 308, 121, 153, 4)
    const close = ['#615866', '#91848a', '#baaaa5']
    pillar(ctx, 665, 249, 143, close)
    pillar(ctx, 804, 249, 143, close)
    rect(ctx, '#91848a', 664, 104, 32, 14)
    rect(ctx, '#91848a', 803, 104, 32, 14)
    rect(ctx, '#91848a', 689, 93, 17, 14)
    rect(ctx, '#91848a', 792, 93, 17, 14)
    rect(ctx, '#91848a', 702, 83, 94, 14)
    rect(ctx, '#c5b7b0', 702, 83, 94, 4)
    ground(ctx, { base: '#666c63', edge: '#8d9081', path: '#9b938f', pathEdge: '#78747b', foreground: '#4d5254', pathMarks: ['#a9a09c', '#817d81'] })
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 13; col++) {
        const x = 155 + col * 70 - (row % 2) * 20
        const y = 288 + row * 29
        if (x > 180 || row > 1) rect(ctx, '#817b7c', x, y, 62, 2)
      }
    }
    castle(ctx, { shadow: '#524957', wall: '#86787b', highlight: '#b8a7a1', cap: '#c4b3a8', mortar: '#71646e', gate: '#524651', gateFrame: '#b3a09e', window: '#d2b578', windowDark: '#665663', torch: '#e7b776', flame: '#ffdda0' })
    for (let i = 0; i < 12; i++) {
      const x = 6 + Math.sin(i * .8) * 5
      const y = 171 + i * 12
      rect(ctx, '#617e67', x, y, 5, 9)
      rect(ctx, '#91a17a', x + 5, y + 4, 6, 3)
    }
  },
  drawAmbient(ctx, time) {
    floatingLights(ctx, time, ['#e6c8a0', '#e0d3bd'], 12)
  },
}
