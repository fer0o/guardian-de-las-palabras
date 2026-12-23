import { rect, polygon, sky, stars, moon, pine, ground, castle, floatingLights } from './shared.js'

export const forest = {
  name: 'Bosque encantado',
  drawBackground(ctx) {
    sky(ctx, '#292c48', '#a08aa2')
    stars(ctx, ['#f5e4bb', '#bdb3c6', '#bdb3c6', '#bdb3c6'])
    moon(ctx, 735, 73, 35, '#f2d9aa', '#ead1aa')
    polygon(ctx, '#666579', [[0, 216], [120, 136], [220, 194], [360, 100], [515, 205], [650, 131], [790, 205], [900, 145], [960, 184], [960, 300], [0, 300]])
    polygon(ctx, '#4c5965', [[0, 220], [135, 174], [240, 222], [380, 155], [490, 225], [640, 178], [780, 214], [900, 170], [960, 217], [960, 300], [0, 300]])
    for (let i = 0; i < 28; i++) pine(ctx, i * 37 + 10, 248 + (i % 3) * 7, 70 + (i * 19) % 53, i % 2 ? '#364f51' : '#415b58')
    ground(ctx, { base: '#536b55', edge: '#77906a', path: '#a28e78', pathEdge: '#8f7c69', foreground: '#3d5849', pathMarks: ['#8e7e70', '#b09a80'] })
    for (let i = 0; i < 35; i++) {
      const x = (i * 79 + 20) % 960
      const y = i % 2 ? 264 + i % 8 : 410
      rect(ctx, '#adc18a', x, y, 3, 5)
      rect(ctx, '#adc18a', x + 3, y + 2, 5, 3)
    }
    castle(ctx, { shadow: '#413b50', wall: '#777184', highlight: '#a39aac', cap: '#b6a6b5', mortar: '#676174', gate: '#4b4354', gateFrame: '#a39aac', window: '#cfb58e', windowDark: '#514756', torch: '#e4af71', flame: '#f9d99c' })
  },
  drawAmbient(ctx, time) {
    floatingLights(ctx, time, ['#f9e3a1'])
  },
}
