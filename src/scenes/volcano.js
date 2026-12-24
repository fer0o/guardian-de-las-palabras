import { rect, polygon, sky, stars, ground, castle } from './shared.js'

export const volcano = {
  name: 'Reino volcánico',
  drawBackground(ctx) {
    sky(ctx, '#402b3e', '#dd9278')
    stars(ctx, ['#e5b18b', '#f4cb91', '#b897a2'], 18)
    polygon(ctx, '#6f5362', [[0, 226], [125, 145], [261, 207], [388, 142], [520, 221], [695, 158], [831, 218], [960, 173], [960, 270], [0, 270]])
    polygon(ctx, '#494351', [[330, 249], [473, 186], [574, 115], [633, 87], [681, 88], [727, 121], [850, 212], [960, 249]])
    polygon(ctx, '#65505a', [[473, 186], [574, 115], [633, 87], [643, 91], [609, 150], [555, 189], [595, 249], [330, 249]])
    polygon(ctx, '#b65f56', [[635, 87], [683, 88], [658, 107], [647, 107]])
    polygon(ctx, '#f09a69', [[651, 97], [666, 97], [653, 120], [672, 141], [660, 163], [686, 187], [680, 222], [700, 250], [682, 250], [663, 222], [670, 191], [641, 167], [651, 143], [638, 122]])
    polygon(ctx, '#ffd18b', [[655, 100], [661, 101], [648, 123], [664, 143], [653, 164], [678, 189], [672, 220], [692, 250], [688, 250], [668, 222], [674, 190], [648, 165], [658, 143], [644, 123]])
    ctx.save()
    ctx.globalAlpha = .35
    for (let i = 0; i < 5; i++) rect(ctx, '#8c6874', 627 - i * 16, 48 - i * 17, 55 + i * 13, 22)
    ctx.restore()
    for (let i = 0; i < 22; i++) {
      const x = i * 47 + 12
      const h = 24 + i * 13 % 38
      polygon(ctx, i % 2 ? '#4e4653' : '#5e4c57', [[x - 8, 252], [x, 252 - h], [x + 12, 252 - h - 5], [x + 23, 252]])
    }
    rect(ctx, '#a65a50', 0, 241, 960, 12)
    rect(ctx, '#f4a16c', 0, 244, 960, 3)
    ground(ctx, { base: '#684b4c', edge: '#945e55', path: '#716170', pathEdge: '#574a5b', foreground: '#423640', pathMarks: ['#84707b', '#5e525f'] })
    for (let i = 0; i < 14; i++) {
      const x = (i * 97 + 220) % 960
      const y = i % 2 ? 262 : 409
      rect(ctx, '#d97858', x, y, 13, 2)
      rect(ctx, '#f4ac76', x + 3, y + 2, 7, 2)
    }
    castle(ctx, { shadow: '#342f3f', wall: '#625465', highlight: '#8d7180', cap: '#b18a91', mortar: '#514551', gate: '#3b3040', gateFrame: '#947782', window: '#f3b070', windowDark: '#554253', torch: '#e1885c', flame: '#ffe0a3' })
  },
  drawAmbient(ctx, time) {
    ctx.save()
    ctx.globalAlpha = .75
    for (let i = 0; i < 24; i++) {
      const x = (i * 83 + time * (6 + i % 4)) % 960
      const y = 420 - (i * 47 + time * (11 + i % 8)) % 420
      rect(ctx, i % 3 ? '#eda26a' : '#ffe0a2', x, y, 2 + i % 2, 2 + i % 2)
    }
    ctx.restore()
  },
}
