// Original looping chiptune themes. Each line is one bar of eight eighth notes;
// a dash is a rest. The chords provide a quiet bass and arpeggio underneath.
export const MUSIC_TRACKS = {
  forest: {
    bpm: 88,
    melody: [
      'E5 - G5 A5 G5 - E5 D5', 'C5 - E5 G5 E5 - D5 -',
      'A4 - C5 E5 D5 - C5 A4', 'G4 - B4 D5 G5 - E5 -',
      'E5 G5 C6 - B5 A5 G5 -', 'F5 - A5 G5 E5 - F5 -',
      'D5 E5 F5 - A5 G5 E5 D5', 'C5 - G4 B4 C5 - - -',
    ],
    chords: ['C3 E3 G3', 'C3 E3 G3', 'A2 C3 E3', 'G2 B2 D3', 'C3 E3 G3', 'F2 A2 C3', 'D3 F3 A3', 'G2 B2 D3'],
  },
  spirits: {
    bpm: 76,
    melody: [
      'A4 - E5 - G5 E5 C5 -', 'B4 - D5 G5 - E5 D5 -',
      'C5 - E5 A5 G5 - E5 -', 'D5 C5 B4 - A4 - - -',
      'E5 - A5 - C6 B5 G5 -', 'D5 - G5 A5 - G5 D5 -',
      'C5 E5 F5 - E5 C5 A4 -', 'B4 - E5 D5 A4 - - -',
    ],
    chords: ['A2 C3 E3', 'G2 B2 D3', 'F2 A2 C3', 'E2 G2 B2', 'A2 C3 E3', 'G2 B2 D3', 'F2 A2 C3', 'E2 G2 B2'],
  },
  ruins: {
    bpm: 94,
    melody: [
      'D5 - F5 A5 - G5 F5 -', 'E5 F5 E5 D5 - C5 - -',
      'A4 - D5 F5 A5 - G5 -', 'F5 E5 D5 - C5 - A4 -',
      'D5 F5 A5 C6 - A5 G5 -', 'Bb5 - A5 G5 F5 - D5 -',
      'E5 - G5 A5 - G5 E5 -', 'D5 - A4 C5 D5 - - -',
    ],
    chords: ['D3 F3 A3', 'C3 E3 G3', 'D3 F3 A3', 'Bb2 D3 F3', 'D3 F3 A3', 'Bb2 D3 F3', 'C3 E3 G3', 'A2 C3 E3'],
  },
  snow: {
    bpm: 72,
    melody: [
      'G5 - E5 - D5 - B4 -', 'C5 - E5 G5 - E5 D5 -',
      'A4 - C5 E5 - D5 C5 -', 'B4 - D5 G5 - - E5 -',
      'C6 - B5 G5 E5 - G5 -', 'A5 - G5 E5 D5 - C5 -',
      'F5 - E5 D5 A4 - C5 -', 'B4 D5 G5 - E5 - - -',
    ],
    chords: ['G2 B2 D3', 'C3 E3 G3', 'A2 C3 E3', 'G2 B2 D3', 'C3 E3 G3', 'A2 C3 E3', 'D3 F3 A3', 'G2 B2 D3'],
  },
  volcano: {
    bpm: 110,
    melody: [
      'E5 E5 - G5 A5 - G5 E5', 'D5 - F5 G5 F5 - D5 -',
      'E5 G5 B5 - A5 G5 E5 -', 'F5 - E5 D5 C5 - D5 -',
      'E5 G5 B5 C6 - B5 G5 -', 'A5 G5 F5 - D5 - F5 -',
      'G5 - E5 D5 E5 G5 - B5', 'A5 G5 E5 - E5 - - -',
    ],
    chords: ['E2 G2 B2', 'D3 F3 A3', 'E2 G2 B2', 'C3 E3 G3', 'E2 G2 B2', 'F2 A2 C3', 'G2 B2 D3', 'E2 G2 B2'],
  },
  golem: {
    bpm: 112,
    melody: [
      'D5 - D5 F5 A5 - F5 -', 'C5 E5 G5 - F5 E5 C5 -',
      'D5 F5 A5 - A5 G5 F5 -', 'E5 - C5 E5 G5 - A5 -',
      'D5 D5 F5 G5 A5 - C6 -', 'Bb5 - A5 F5 G5 - F5 -',
      'E5 G5 A5 C6 A5 - G5 E5', 'D5 - F5 E5 D5 - - -',
    ],
    chords: ['D3 F3 A3', 'C3 E3 G3', 'D3 F3 A3', 'C3 E3 G3', 'D3 F3 A3', 'Bb2 D3 F3', 'C3 E3 G3', 'A2 C3 E3'],
  },
  dragon: {
    bpm: 124,
    melody: [
      'E5 G5 B5 E6 - D6 B5 G5', 'F5 A5 C6 - A5 G5 F5 -',
      'E5 G5 B5 - A5 B5 D6 B5', 'G5 - F5 E5 D5 - E5 -',
      'E5 E5 G5 B5 D6 E6 B5 -', 'C6 B5 A5 G5 A5 - F5 -',
      'G5 A5 B5 D6 B5 G5 E5 -', 'D5 F5 G5 E5 - E5 - -',
    ],
    chords: ['E2 G2 B2', 'F2 A2 C3', 'E2 G2 B2', 'D3 F3 A3', 'E2 G2 B2', 'F2 A2 C3', 'G2 B2 D3', 'E2 G2 B2'],
  },
}

const LEVEL_MUSIC = ['forest', 'spirits', 'ruins', 'snow', 'volcano']
const NOTE_OFFSETS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }

export function musicTrackFor(game) {
  if (game.status !== 'playing' || game.boss?.defeatTimer > 0) return null
  if (game.boss) return game.boss.level === 5 ? 'dragon' : 'golem'
  return LEVEL_MUSIC[game.level - 1] ?? 'forest'
}

export function noteFrequency(note, octaveOffset = 0) {
  const match = /^([A-G])([#b]?)(\d)$/.exec(note)
  if (!match) return null
  const [, pitch, accidental, octave] = match
  const midi = (Number(octave) + octaveOffset + 1) * 12 + NOTE_OFFSETS[pitch] +
    (accidental === '#' ? 1 : accidental === 'b' ? -1 : 0)
  return 440 * 2 ** ((midi - 69) / 12)
}

export function createMusicPlayer(context, destination) {
  const bus = context.createGain()
  bus.gain.value = .42
  bus.connect(destination)
  const voices = new Set()
  let currentTrack = null
  let step = 0
  let nextTime = 0

  function voice(note, octaveOffset, when, duration, volume, waveform) {
    const frequency = noteFrequency(note, octaveOffset)
    if (!frequency) return
    const oscillator = context.createOscillator()
    const envelope = context.createGain()
    const end = when + duration
    const item = { oscillator, envelope }
    oscillator.type = waveform
    oscillator.frequency.setValueAtTime(frequency, when)
    envelope.gain.setValueAtTime(.0001, when)
    envelope.gain.linearRampToValueAtTime(volume, when + .018)
    envelope.gain.exponentialRampToValueAtTime(.0001, end)
    oscillator.connect(envelope)
    envelope.connect(bus)
    voices.add(item)
    oscillator.onended = () => {
      voices.delete(item)
      oscillator.disconnect()
      envelope.disconnect()
    }
    oscillator.start(when)
    oscillator.stop(end + .015)
  }

  function stop() {
    const now = context.currentTime
    for (const { oscillator, envelope } of voices) {
      try {
        envelope.gain.cancelScheduledValues(now)
        envelope.gain.setTargetAtTime(.0001, now, .008)
        oscillator.stop(now + .025)
      } catch {
        // A voice that already ended has nothing left to stop.
      }
    }
    voices.clear()
    currentTrack = null
  }

  function update(key) {
    if (!key || !MUSIC_TRACKS[key]) {
      if (currentTrack) stop()
      return
    }
    const track = MUSIC_TRACKS[key]
    const now = context.currentTime
    if (currentTrack !== key) {
      stop()
      currentTrack = key
      step = 0
      nextTime = now + .05
    }
    const duration = 60 / track.bpm / 2
    if (nextTime < now - .15) nextTime = now + .025

    while (nextTime < now + .22) {
      const bar = Math.floor(step / 8)
      const position = step % 8
      const melody = track.melody[bar].split(' ')
      const chord = track.chords[bar].split(' ')
      voice(melody[position], 0, nextTime, duration * .86, .075, 'triangle')
      if (position === 0 || position === 4) {
        voice(chord[position === 0 ? 0 : 2], 0, nextTime, duration * 3.5, .045, 'sine')
      }
      if (position % 2 === 0) {
        voice(chord[(position / 2 + 1) % 3], 1, nextTime, duration * .85, .034, 'sine')
      }
      nextTime += duration
      step = (step + 1) % (track.melody.length * 8)
    }
  }

  return { update, stop }
}
