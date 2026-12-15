'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const BEAT_SECONDS = 60 / 70
const STEP_SECONDS = BEAT_SECONDS / 2
const LOOKAHEAD_SECONDS = 0.5
const MASTER_VOLUME = 0.8

// Maqam Hijaz on D: D Eb F# G A Bb C D. Each entry is [midi note or null for rest, beats].
const MELODY: [number | null, number][] = [
  [62, 1], [66, 1], [67, 1], [69, 1],
  [70, 1.5], [69, 0.5], [67, 1], [69, 1],
  [66, 1], [67, 0.5], [66, 0.5], [63, 1], [62, 1],
  [62, 3], [null, 1],
  [69, 1], [70, 1], [72, 1], [74, 1],
  [72, 1.5], [70, 0.5], [69, 2],
  [67, 1], [66, 1], [67, 0.5], [66, 0.5], [63, 1],
  [62, 3], [null, 1],
]

const MELODY_SLOTS = (() => {
  const slots = new Map<number, { midi: number; beats: number }>()
  let cursor = 0
  for (const [midi, beats] of MELODY) {
    if (midi !== null) slots.set(cursor, { midi, beats })
    cursor += beats * 2
  }
  return { slots, length: cursor }
})()

// One bar of daf in eighth notes: D = low "dum", T = bright "tak".
const DAF_PATTERN = ['D', null, 'T', null, 'D', 'T', null, 'T'] as const
const STEPS_PER_BAR = DAF_PATTERN.length

const midiToFreq = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

type Graph = { ctx: AudioContext; master: GainNode; noise: AudioBuffer }

function createGraph(): Graph {
  const ctx = new AudioContext()
  const master = ctx.createGain()
  master.gain.value = 0

  const echo = ctx.createDelay()
  echo.delayTime.value = 0.33
  const feedback = ctx.createGain()
  feedback.gain.value = 0.28
  const wet = ctx.createGain()
  wet.gain.value = 0.3

  master.connect(ctx.destination)
  master.connect(echo)
  echo.connect(feedback).connect(echo)
  echo.connect(wet).connect(ctx.destination)

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const data = noise.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1

  return { ctx, master, noise }
}

function envelope(ctx: AudioContext, start: number, attack: number, duration: number, peak: number) {
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(peak, start + attack)
  gain.gain.setValueAtTime(peak, start + Math.max(attack, duration - 0.25))
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  return gain
}

/** A soft hummed voice: two detuned saws through a warm filter with a gentle, delayed vibrato. */
function playVoice({ ctx, master }: Graph, midi: number, start: number, duration: number) {
  const freq = midiToFreq(midi)
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 1100
  filter.Q.value = 0.8
  const gain = envelope(ctx, start, 0.12, duration, 0.035)

  const vibrato = ctx.createOscillator()
  vibrato.frequency.value = 5.2
  const vibratoDepth = ctx.createGain()
  vibratoDepth.gain.setValueAtTime(0, start)
  vibratoDepth.gain.linearRampToValueAtTime(freq * 0.007, start + Math.min(0.6, duration))
  vibrato.connect(vibratoDepth)

  for (const detune of [-6, 6]) {
    const osc = ctx.createOscillator()
    osc.type = 'sawtooth'
    osc.frequency.value = freq
    osc.detune.value = detune
    vibratoDepth.connect(osc.frequency)
    osc.connect(filter)
    osc.start(start)
    osc.stop(start + duration + 0.05)
  }
  vibrato.start(start)
  vibrato.stop(start + duration + 0.05)
  filter.connect(gain).connect(master)
}

function playDrone({ ctx, master }: Graph, start: number, duration: number) {
  for (const midi of [38, 45]) {
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = midiToFreq(midi)
    const gain = envelope(ctx, start, 0.9, duration, 0.05)
    osc.connect(gain).connect(master)
    osc.start(start)
    osc.stop(start + duration + 0.05)
  }
}

function playDaf({ ctx, master, noise }: Graph, stroke: 'D' | 'T', start: number) {
  const source = ctx.createBufferSource()
  source.buffer = noise
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()

  if (stroke === 'D') {
    const body = ctx.createOscillator()
    const bodyGain = ctx.createGain()
    body.frequency.setValueAtTime(120, start)
    body.frequency.exponentialRampToValueAtTime(65, start + 0.18)
    bodyGain.gain.setValueAtTime(0.22, start)
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.4)
    body.connect(bodyGain).connect(master)
    body.start(start)
    body.stop(start + 0.45)

    filter.type = 'lowpass'
    filter.frequency.value = 400
    gain.gain.setValueAtTime(0.08, start)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.2)
  } else {
    filter.type = 'bandpass'
    filter.frequency.value = 2600
    filter.Q.value = 0.9
    gain.gain.setValueAtTime(0.07, start)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.08)
  }

  source.connect(filter).connect(gain).connect(master)
  source.start(start, Math.random() * 0.5, 0.45)
}

/** A gentle nasheed-style loop (hummed voice, daf and drone) synthesised in the browser, so no audio file is needed. */
export function useAmbientMusic() {
  const graphRef = useRef<Graph | null>(null)
  const timerRef = useRef<number | null>(null)
  const suspendRef = useRef<number | null>(null)
  const stepRef = useRef(0)
  const nextTimeRef = useRef(0)
  const [playing, setPlaying] = useState(false)

  const scheduleAhead = useCallback(() => {
    const graph = graphRef.current
    if (!graph) return
    while (nextTimeRef.current < graph.ctx.currentTime + LOOKAHEAD_SECONDS) {
      const step = stepRef.current
      const time = nextTimeRef.current
      const slot = step % MELODY_SLOTS.length

      if (step % STEPS_PER_BAR === 0) playDrone(graph, time, STEPS_PER_BAR * STEP_SECONDS + 0.6)

      const note = MELODY_SLOTS.slots.get(slot)
      if (note) playVoice(graph, note.midi, time, note.beats * BEAT_SECONDS * 1.02)

      const stroke = DAF_PATTERN[step % STEPS_PER_BAR]
      if (stroke) playDaf(graph, stroke, time)

      nextTimeRef.current += STEP_SECONDS
      stepRef.current += 1
    }
  }, [])

  const start = useCallback(async () => {
    try {
      graphRef.current ??= createGraph()
      const { ctx, master } = graphRef.current
      if (suspendRef.current) window.clearTimeout(suspendRef.current)
      await ctx.resume()
      if (nextTimeRef.current < ctx.currentTime) nextTimeRef.current = ctx.currentTime + 0.1
      master.gain.cancelScheduledValues(ctx.currentTime)
      master.gain.setTargetAtTime(MASTER_VOLUME, ctx.currentTime, 0.6)
      if (timerRef.current === null) timerRef.current = window.setInterval(scheduleAhead, 100)
      scheduleAhead()
      setPlaying(true)
    } catch {
      setPlaying(false)
    }
  }, [scheduleAhead])

  const stop = useCallback(() => {
    const graph = graphRef.current
    setPlaying(false)
    if (!graph) return
    graph.master.gain.cancelScheduledValues(graph.ctx.currentTime)
    graph.master.gain.setTargetAtTime(0, graph.ctx.currentTime, 0.2)
    suspendRef.current = window.setTimeout(() => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current)
      timerRef.current = null
      void graph.ctx.suspend()
    }, 900)
  }, [])

  const toggle = useCallback(() => (playing ? stop() : void start()), [playing, start, stop])

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current)
      if (suspendRef.current) window.clearTimeout(suspendRef.current)
      void graphRef.current?.ctx.close()
    },
    [],
  )

  return { playing, start, stop, toggle }
}
