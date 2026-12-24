import { rect, polygon, sky, stars, moon, pine, ground, castle } from './shared.js'

export const snow = {
  name: 'Montaña helada',
  drawBackground(ctx) {
    sky(ctx, '#22375c', '#8ea8c7')
    stars(ctx, ['#d5e7f8', '#a9c8df'], 36)
    moon(ctx, 767, 64, 31, '#e7edf8', '#ced9e9')
    polygon(ctx, '#5c879a55', [[0, 63], [228, 33], [437, 76], [625, 44], [960, 84], [960, 104], [628, 70], [439, 102], [225, 58], [0, 85]])
    polygon(ctx, '#7dbaa399', [[0, 53], [228, 24], [437, 66], [625, 31], [960, 72], [960, 81], [626, 41], [437, 78], [228, 37], [0, 65]])
    const mountains = [[-40, 235, 145, 59, 315], [225, 245, 380, 83, 570], [490, 240, 670, 44, 830], [755, 243, 897, 100, 1030]]
    for (const [left, base, x, peak, right] of mountains) {
      polygon(ctx, '#607892', [[left, base], [x, peak], [right, base]])
      polygon(ctx, '#edf4f9', [[x, peak], [x + (right - x) * .37, peak + (base - peak) * .42], [x + 22, peak + (base - peak) * .35], [x - 6, peak + (base - peak) * .47], [x - (x - left) * .38, peak + (base - peak) * .48]])
    }
    for (let i = 0; i < 22; i++) pine(ctx, i * 47 + 18, 253, 67 + (i * 23) % 52, i % 2 ? '#3b6677' : '#426f80', '#596e87', '#c5e0ea')
    ground(ctx, { base: '#9db8cf', edge: '#d0e4ee', path: '#a0aec2', pathEdge: '#768da6', foreground: '#60839b', pathMarks: ['#91a3b9', '#c2d1df'] })
    for (let i = 0; i < 24; i++) {
      const x = (i * 83 + 160) % 960
      const y = i % 2 ? 264 : 409
      polygon(ctx, '#e0eef4', [[x - 7, y + 4], [x - 3, y], [x + 3, y - 4], [x + 9, y + 4]])
    }
    castle(ctx, { shadow: '#465870', wall: '#758aa3', highlight: '#c4d5e4', cap: '#e5eff5', mortar: '#637b94', gate: '#465971', gateFrame: '#c2d4e5', window: '#ffe0a4', windowDark: '#62728a', torch: '#d9a67c', flame: '#ffe5b1' })
    rect(ctx, '#e2eef7', 0, 159, 142, 5)
    for (let i = 0; i < 5; i++) rect(ctx, '#e9f4f7', i * 32, 135, 19, 4)
  },
  drawAmbient(ctx, time) {
    ctx.save()
    ctx.globalAlpha = .8
    for (let i = 0; i < 39; i++) {
      const x = (i * 157 + time * (5 + i % 5)) % 960
      const y = (i * 71 + time * (12 + i % 7)) % 420
      rect(ctx, i % 3 ? '#eaf5fa' : '#c8e4f2', x, y, i % 5 === 0 ? 3 : 2, i % 5 === 0 ? 3 : 2)
    }
    ctx.restore()
  },
}
