/**
 * Original, royalty-free Web Audio API ancient atmospheric soundscape.
 * Uses continuous oscillators + gentle filtered wind noise with LFO modulation
 * so it loops seamlessly with zero clicks, gaps, or audible start/end.
 */
class AncientAmbientEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private nodes: AudioNode[] = []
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

    // Warm low-pass filter so the drone feels distant and cinematic
    const droneFilter = ctx.createBiquadFilter()
    droneFilter.type = 'lowpass'
    droneFilter.frequency.setValueAtTime(420, now)
    droneFilter.Q.setValueAtTime(0.7, now)
    droneFilter.connect(master)

    // Ancient modal fifths (D2, A2, F3) with subtle detune for organic warmth
    const freqs = [73.42, 110.0, 146.83, 174.61]
    const gains = [0.35, 0.25, 0.16, 0.08]

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      osc.type = idx === 0 ? 'triangle' : 'sine'
      osc.frequency.setValueAtTime(freq, now)
      osc.detune.setValueAtTime((idx - 1.5) * 4, now)

      const g = ctx.createGain()
      g.gain.setValueAtTime(gains[idx], now)

      // Slow breathing LFO per voice
      const lfo = ctx.createOscillator()
      lfo.type = 'sine'
      lfo.frequency.setValueAtTime(0.07 + idx * 0.023, now)
      const lfoGain = ctx.createGain()
      lfoGain.gain.setValueAtTime(gains[idx] * 0.32, now)
      lfo.connect(lfoGain)
      lfoGain.connect(g.gain)

      osc.connect(g)
      g.connect(droneFilter)

      osc.start(now)
      lfo.start(now)
      this.nodes.push(osc, lfo, g, lfoGain)
    })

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
    windFilter.type = 'bandpass'
    windFilter.frequency.setValueAtTime(340, now)
    windFilter.Q.setValueAtTime(1.4, now)

    const windLfo = ctx.createOscillator()
    windLfo.type = 'sine'
    windLfo.frequency.setValueAtTime(0.09, now)
    const windLfoGain = ctx.createGain()
    windLfoGain.gain.setValueAtTime(140, now)
    windLfo.connect(windLfoGain)
    windLfoGain.connect(windFilter.frequency)

    const windGain = ctx.createGain()
    windGain.gain.setValueAtTime(0.22, now)

    noise.connect(windFilter)
    windFilter.connect(windGain)
    windGain.connect(master)

    noise.start(now)
    windLfo.start(now)

    this.nodes.push(noise, windFilter, windLfo, windLfoGain, windGain, droneFilter)
    this.isPlaying = true
    window.dispatchEvent(new Event('ehb-music-state'))
    return true
  }

  stop(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return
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
