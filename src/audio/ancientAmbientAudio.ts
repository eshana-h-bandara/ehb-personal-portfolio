/**
 * Original, royalty-free Web Audio API ancient atmospheric soundscape.
 * Uses continuous oscillators + gentle filtered wind noise with LFO modulation
 * so it loops seamlessly with zero clicks, gaps, or audible start/end.
 */
class AncientAmbientEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private nodes: AudioNode[] = []
  private melodyTimer: number | null = null
  private isPlaying = false

  start(): boolean {
    if (this.isPlaying) return true
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return false

    if (!this.ctx) {
      this.ctx = new AudioCtx()
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }

    const ctx = this.ctx
    const now = ctx.currentTime

    const master = ctx.createGain()
    master.gain.setValueAtTime(0.0001, now)
    master.gain.exponentialRampToValueAtTime(0.14, now + 2.0)
    master.connect(ctx.destination)
    this.masterGain = master

    // Soft continuous desert/ancient wind noise using a seamless 4-second noise buffer
    const bufferSize = ctx.sampleRate * 4
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    let lastOut = 0
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1
      data[i] = (lastOut + 0.02 * white) / 1.02
      lastOut = data[i]
      data[i] *= 1.8
    }
    // Cross-fade buffer edges so the noise loop is 100% seamless
    const fadeSamples = Math.floor(ctx.sampleRate * 0.25)
    for (let i = 0; i < fadeSamples; i++) {
      const t = i / fadeSamples
      data[i] = data[i] * t + data[bufferSize - fadeSamples + i] * (1 - t)
    }

    const noise = ctx.createBufferSource()
    noise.buffer = noiseBuffer
    noise.loop = true

    const windFilter = ctx.createBiquadFilter()
    windFilter.type = 'lowpass'
    windFilter.frequency.setValueAtTime(280, now)
    windFilter.Q.setValueAtTime(0.5, now)

    const windLfo = ctx.createOscillator()
    windLfo.type = 'sine'
    windLfo.frequency.setValueAtTime(0.03, now)
    const windLfoGain = ctx.createGain()
    windLfoGain.gain.setValueAtTime(90, now)
    windLfo.connect(windLfoGain)
    windLfoGain.connect(windFilter.frequency)

    const windGain = ctx.createGain()
    windGain.gain.setValueAtTime(0.16, now)

    // Slow swell LFO so wind rises and fades into calm instead of blowing constantly
    const windSwellLfo = ctx.createOscillator()
    windSwellLfo.type = 'sine'
    windSwellLfo.frequency.setValueAtTime(0.035, now)
    const windSwellGain = ctx.createGain()
    windSwellGain.gain.setValueAtTime(0.15, now)
    windSwellLfo.connect(windSwellGain)
    windSwellGain.connect(windGain.gain)

    noise.connect(windFilter)
    windFilter.connect(windGain)
    windGain.connect(master)

    // Second gentle airy wind layer with smooth lowpass sweep
    const highWind = ctx.createBufferSource()
    highWind.buffer = noiseBuffer
    highWind.loop = true

    const highWindFilter = ctx.createBiquadFilter()
    highWindFilter.type = 'lowpass'
    highWindFilter.frequency.setValueAtTime(460, now)
    highWindFilter.Q.setValueAtTime(0.35, now)

    const highWindLfo = ctx.createOscillator()
    highWindLfo.type = 'sine'
    highWindLfo.frequency.setValueAtTime(0.025, now)
    const highWindLfoGain = ctx.createGain()
    highWindLfoGain.gain.setValueAtTime(140, now)
    highWindLfo.connect(highWindLfoGain)
    highWindLfoGain.connect(highWindFilter.frequency)

    const highWindGain = ctx.createGain()
    highWindGain.gain.setValueAtTime(0.07, now)

    const highWindSwellLfo = ctx.createOscillator()
    highWindSwellLfo.type = 'sine'
    highWindSwellLfo.frequency.setValueAtTime(0.028, now)
    const highWindSwellGain = ctx.createGain()
    highWindSwellGain.gain.setValueAtTime(0.07, now)
    highWindSwellLfo.connect(highWindSwellGain)
    highWindSwellGain.connect(highWindGain.gain)

    highWind.connect(highWindFilter)
    highWindFilter.connect(highWindGain)
    highWindGain.connect(master)

    noise.start(now)
    windLfo.start(now)
    windSwellLfo.start(now)
    highWind.start(now)
    highWindLfo.start(now)
    highWindSwellLfo.start(now)

    // Gentle ancient modal melody (D Dorian: D4, F4, E4, A3, C4, D4, G4, E4)
    const melodyNotes = [293.66, 349.23, 329.63, 220.0, 261.63, 293.66, 392.0, 329.63]
    let step = 0
    const playNote = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return
      const t = this.ctx.currentTime
      const freq = melodyNotes[step % melodyNotes.length]
      step += 1

      const osc = this.ctx.createOscillator()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, t)

      const noteFilter = this.ctx.createBiquadFilter()
      noteFilter.type = 'lowpass'
      noteFilter.frequency.setValueAtTime(1100, t)

      const noteGain = this.ctx.createGain()
      noteGain.gain.setValueAtTime(0.0001, t)
      noteGain.gain.exponentialRampToValueAtTime(0.11, t + 0.35)
      noteGain.gain.exponentialRampToValueAtTime(0.0001, t + 3.2)

      osc.connect(noteFilter)
      noteFilter.connect(noteGain)
      noteGain.connect(this.masterGain)

      osc.start(t)
      osc.stop(t + 3.3)
    }

    playNote()
    this.melodyTimer = window.setInterval(playNote, 3600)

    this.nodes.push(
      noise,
      windFilter,
      windLfo,
      windLfoGain,
      windSwellLfo,
      windSwellGain,
      windGain,
      highWind,
      highWindFilter,
      highWindLfo,
      highWindLfoGain,
      highWindSwellLfo,
      highWindSwellGain,
      highWindGain,
    )
    this.isPlaying = true
    window.dispatchEvent(new Event('ehb-music-state'))
    return true
  }

  stop(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return
    if (this.melodyTimer !== null) {
      window.clearInterval(this.melodyTimer)
      this.melodyTimer = null
    }
    const ctx = this.ctx
    const now = ctx.currentTime
    const master = this.masterGain
    const nodesToStop = [...this.nodes]

    master.gain.cancelScheduledValues(now)
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now)
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.6)

    this.nodes = []
    this.masterGain = null
    this.isPlaying = false
    window.dispatchEvent(new Event('ehb-music-state'))

    window.setTimeout(() => {
      nodesToStop.forEach((node) => {
        if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
          try {
            ;(node as AudioScheduledSourceNode).stop()
          } catch {
            // Already stopped
          }
        }
        try {
          node.disconnect()
        } catch {
          // Ignore
        }
      })
      try {
        master.disconnect()
      } catch {
        // Ignore
      }
    }, 650)
  }

  getPlaying(): boolean {
    return this.isPlaying
  }

  playSwitchSound(): void {
    if (!this.isPlaying) return
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return

    if (!this.ctx) {
      this.ctx = new AudioCtx()
    }
    if (this.ctx.state === 'suspended') {
      return
    }

    const ctx = this.ctx
    const now = ctx.currentTime

    // 1. Subtle ancient stone/brass latch click
    const clickOsc = ctx.createOscillator()
    clickOsc.type = 'triangle'
    clickOsc.frequency.setValueAtTime(190, now)
    clickOsc.frequency.exponentialRampToValueAtTime(85, now + 0.06)

    const clickGain = ctx.createGain()
    clickGain.gain.setValueAtTime(0.0001, now)
    clickGain.gain.exponentialRampToValueAtTime(0.07, now + 0.008)
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075)

    clickOsc.connect(clickGain)
    clickGain.connect(ctx.destination)
    clickOsc.start(now)
    clickOsc.stop(now + 0.08)

    // 2. Soft parchment / air slide whoosh
    const bufferSize = Math.floor(ctx.sampleRate * 0.22)
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1
    }

    const noise = ctx.createBufferSource()
    noise.buffer = noiseBuffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(420, now)
    filter.frequency.exponentialRampToValueAtTime(980, now + 0.16)
    filter.Q.setValueAtTime(1.2, now)

    const whooshGain = ctx.createGain()
    whooshGain.gain.setValueAtTime(0.0001, now)
    whooshGain.gain.exponentialRampToValueAtTime(0.04, now + 0.04)
    whooshGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.21)

    noise.connect(filter)
    filter.connect(whooshGain)
    whooshGain.connect(ctx.destination)

    noise.start(now)
    noise.stop(now + 0.22)
  }

  playMapSelectSound(): void {
    if (!this.isPlaying) return
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return

    if (!this.ctx) {
      this.ctx = new AudioCtx()
    }
    if (this.ctx.state === 'suspended') {
      return
    }

    const ctx = this.ctx
    const now = ctx.currentTime

    // Crisp pointing / pin-drop tick
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(1250, now)
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.045)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.065, now + 0.005)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + 0.065)
  }
}

export const ancientAmbientAudio = new AncientAmbientEngine()

export const MUSIC_STORAGE_KEY = 'ehb-music-enabled'

export function readMusicPreference(): boolean {
  try {
    return localStorage.getItem(MUSIC_STORAGE_KEY) !== 'false'
  } catch {
    return true
  }
}

/**
 * Plays a subtle, crisp ancient bronze/stone mechanical wheel selection click + harmonic chime.
 * Triggered only on direct user click in the Ancient Skill Wheels.
 */
export function playWheelSelectSound(variant: 'primary' | 'secondary' = 'primary'): void {
  if (!readMusicPreference()) return
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioCtx) return

  try {
    const ctx = new AudioCtx()
    const now = ctx.currentTime

    // Subtle stone/metal mechanical latch click
    const clickOsc = ctx.createOscillator()
    const clickGain = ctx.createGain()
    clickOsc.type = 'triangle'
    clickOsc.frequency.setValueAtTime(variant === 'primary' ? 220 : 293.66, now)
    clickOsc.frequency.exponentialRampToValueAtTime(90, now + 0.055)
    clickGain.gain.setValueAtTime(0.11, now)
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065)
    clickOsc.connect(clickGain)
    clickGain.connect(ctx.destination)
    clickOsc.start(now)
    clickOsc.stop(now + 0.07)

    // Warm antique bronze harmonic chime (D4 / A4)
    const chimeOsc = ctx.createOscillator()
    const chimeGain = ctx.createGain()
    chimeOsc.type = 'sine'
    chimeOsc.frequency.setValueAtTime(variant === 'primary' ? 440 : 587.33, now + 0.01)
    chimeGain.gain.setValueAtTime(0.055, now + 0.01)
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28)
    chimeOsc.connect(chimeGain)
    chimeGain.connect(ctx.destination)
    chimeOsc.start(now + 0.01)
    chimeOsc.stop(now + 0.3)

    window.setTimeout(() => {
      void ctx.close()
    }, 350)
  } catch {
    // Ignore audio errors if blocked
  }
}
