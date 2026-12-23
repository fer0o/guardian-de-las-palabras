import { createMusicPlayer, musicTrackFor } from './music.js'

const SOUND_KEY = 'guardian-de-las-palabras:sound'
const MUSIC_KEY = 'guardian-de-las-palabras:music'
const MASTER_VOLUME = .35

export function loadSoundPreference() {
  try {
    return globalThis.localStorage.getItem(SOUND_KEY) !== 'off'
  } catch {
    return true
  }
}

export function saveSoundPreference(enabled) {
  try {
    globalThis.localStorage.setItem(SOUND_KEY, enabled ? 'on' : 'off')
  } catch {
    // Sound remains configurable for the current session.
  }
}

export function loadMusicPreference() {
  try {
    return globalThis.localStorage.getItem(MUSIC_KEY) !== 'off'
  } catch {
    return true
  }
}

export function saveMusicPreference(enabled) {
  try {
    globalThis.localStorage.setItem(MUSIC_KEY, enabled ? 'on' : 'off')
  } catch {
    // Music remains configurable for the current session.
  }
}

function tone(frequency, endFrequency, delay, duration, volume, waveform = 'triangle') {
  return { frequency, endFrequency, delay, duration, volume, waveform }
}

// Original, short retro sound effects. Low gain and gentle envelopes keep
// repeated typing and combat cues comfortable during a practice session.
const EFFECTS = {
  correct: [tone(660, 620, 0, .06, .10)],
  wrong: [tone(180, 125, 0, .095, .10)],
  word: [
    tone(523.25, 523.25, 0, .12, .11),
    tone(659.25, 659.25, .055, .12, .11),
    tone(783.99, 783.99, .11, .12, .11),
    tone(1046.5, 1046.5, .165, .12, .11, 'sine'),
  ],
  freeze: [
    tone(1046, 750, 0, .20, .09, 'sine'),
    tone(1568, 920, .035, .23, .07),
    tone(659, 440, .12, .23, .08, 'sine'),
  ],
  shield: [
    tone(330, 660, 0, .16, .10),
    tone(660, 880, .08, .20, .09, 'sine'),
  ],
  shieldBlock: [
    tone(940, 540, 0, .09, .09),
    tone(480, 210, .055, .17, .10),
  ],
  heal: [
    tone(392, 392, 0, .15, .09),
    tone(523, 523, .07, .15, .10),
    tone(659, 659, .14, .17, .10),
    tone(784, 784, .21, .22, .09, 'sine'),
  ],
  storm: [
    tone(105, 42, 0, .32, .13),
    tone(1050, 180, .025, .11, .045, 'square'),
    tone(720, 120, .12, .12, .045, 'square'),
    tone(90, 45, .17, .34, .10),
  ],
  bossArrival: [
    tone(196, 196, 0, .24, .10),
    tone(247, 247, .14, .24, .10),
    tone(294, 294, .28, .30, .10),
  ],
  attackReady: [
    tone(440, 440, 0, .09, .08),
    tone(554, 554, .11, .12, .08),
  ],
  rockThrow: [
    tone(235, 110, 0, .21, .10),
    tone(115, 75, .08, .18, .07),
  ],
  fireballThrow: [
    tone(300, 720, 0, .09, .07),
    tone(820, 240, .07, .25, .085),
    tone(430, 180, .09, .19, .04, 'square'),
  ],
  projectileDestroyed: [
    tone(330, 900, 0, .09, .10),
    tone(784, 1046, .07, .16, .10, 'sine'),
  ],
  impact: [
    tone(140, 70, 0, .14, .09),
  ],
  damage: [
    tone(220, 105, 0, .16, .12),
    tone(110, 75, .07, .18, .09),
  ],
  bossHit: [
    tone(175, 90, 0, .13, .10),
    tone(659, 659, .08, .11, .09),
    tone(880, 1046, .16, .19, .11),
  ],
  bossDefeated: [
    tone(392, 392, 0, .16, .10),
    tone(523, 523, .11, .16, .10),
    tone(659, 659, .22, .16, .10),
    tone(784, 784, .33, .31, .11),
  ],
  victory: [
    tone(523.25, 523.25, 0, .20, .10),
    tone(659.25, 659.25, .14, .20, .10),
    tone(783.99, 783.99, .28, .20, .10),
    tone(1046.5, 1046.5, .42, .35, .11),
    tone(659.25, 659.25, .57, .27, .065, 'sine'),
    tone(1046.5, 1046.5, .57, .34, .08, 'sine'),
  ],
  levelUp: [
    tone(392, 392, 0, .13, .09),
    tone(523.25, 523.25, .09, .15, .10),
    tone(659.25, 659.25, .18, .15, .10),
    tone(1046.5, 1046.5, .28, .24, .09, 'sine'),
  ],
  manaFull: [
    tone(784, 784, 0, .09, .075, 'sine'),
    tone(1174.66, 1174.66, .06, .11, .08, 'sine'),
    tone(1568, 1568, .13, .15, .065, 'sine'),
  ],
  powerReady: [
    tone(659.25, 659.25, 0, .075, .075, 'sine'),
    tone(880, 880, .075, .12, .076, 'sine'),
  ],
  menu: [
    tone(470, 540, 0, .055, .075),
  ],
  defeat: [
    tone(196, 130, 0, .17, .10),
    tone(440, 440, .19, .22, .08, 'sine'),
    tone(349, 349, .37, .22, .08, 'sine'),
    tone(293, 261, .55, .38, .07, 'sine'),
  ],
}

export function createGameAudio(initialEnabled = true, initialMusicEnabled = true) {
  let enabled = initialEnabled
  let musicEnabled = initialMusicEnabled
  let music = null
  let context = null
  let master = null
  const lastPlayed = new Map()

  function unlock() {
    if (!enabled) return false
    try {
      if (!context) {
        const AudioContext = globalThis.AudioContext || globalThis.webkitAudioContext
        if (!AudioContext) return false
        context = new AudioContext()
        master = context.createGain()
        master.gain.value = MASTER_VOLUME
        master.connect(context.destination)
      }
      if (context.state === 'suspended') {
        context.resume().catch(() => {})
      }
      // Notes scheduled while suspended start when the gesture resumes audio.
      return context.state === 'running' || context.state === 'suspended'
    } catch {
      return false
    }
  }

  function note(frequency, endFrequency, start, duration, volume, waveform = 'triangle') {
    const oscillator = context.createOscillator()
    const envelope = context.createGain()
    const end = start + duration
    oscillator.type = waveform
    oscillator.frequency.setValueAtTime(frequency, start)
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, end)
    envelope.gain.setValueAtTime(.0001, start)
    envelope.gain.linearRampToValueAtTime(volume, start + .008)
    envelope.gain.exponentialRampToValueAtTime(.0001, end)
    oscillator.connect(envelope)
    envelope.connect(master)
    oscillator.onended = () => {
      oscillator.disconnect()
      envelope.disconnect()
    }
    oscillator.start(start)
    oscillator.stop(end + .01)
  }

  function play(effect, delay = 0) {
    const notes = EFFECTS[effect]
    if (!notes || !unlock()) return 0
    try {
      const now = context.currentTime
      // Repeated keystrokes stay pleasant without piling up many notes.
      if (now - (lastPlayed.get(effect) ?? -Infinity) < .035) return 0
      lastPlayed.set(effect, now)
      let duration = 0
      for (const spec of notes) {
        note(spec.frequency, spec.endFrequency, now + delay + spec.delay, spec.duration, spec.volume, spec.waveform)
        duration = Math.max(duration, spec.delay + spec.duration)
      }
      return duration
    } catch {
      // An unavailable audio output must never interrupt the game.
      return 0
    }
  }

  function playBatch(effects) {
    let delay = 0
    for (const effect of effects) {
      const duration = play(effect, Math.min(delay, .65))
      if (duration) delay += duration + .025
    }
  }

  function setEnabled(value) {
    enabled = value
    if (master && context) {
      master.gain.setValueAtTime(enabled ? MASTER_VOLUME : 0, context.currentTime)
    }
    if (enabled) unlock()
    else music?.stop()
  }

  function setMusicEnabled(value) {
    musicEnabled = value
    if (!musicEnabled) music?.stop()
    else if (enabled) unlock()
  }

  function updateMusic(game) {
    const track = enabled && musicEnabled ? musicTrackFor(game) : null
    if (!track) {
      music?.stop()
      return
    }
    if (!context || context.state !== 'running') return
    try {
      if (!music) music = createMusicPlayer(context, master)
      music.update(track)
    } catch {
      // Music playback must never interrupt the game loop.
    }
  }

  function close() {
    music?.stop()
    music = null
    if (context && context.state !== 'closed') context.close().catch(() => {})
    context = null
    master = null
    lastPlayed.clear()
  }

  return { play, playBatch, unlock, setEnabled, setMusicEnabled, updateMusic, close }
}
