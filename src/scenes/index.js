import { forest } from './forest.js'
import { spirits } from './spirits.js'
import { ruins } from './ruins.js'
import { snow } from './snow.js'
import { volcano } from './volcano.js'

export const SCENES = [forest, spirits, ruins, snow, volcano]

export function getScene(level) {
  return SCENES[level - 1] || SCENES[0]
}
