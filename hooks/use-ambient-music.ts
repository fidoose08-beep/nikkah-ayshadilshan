'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const PROGRESSION = [
  [62, 66, 69, 73],
  [59, 62, 66, 69],
  [55, 59, 62, 66],
  [57, 61, 64, 67],
]
const ARPEGGIO = [0, 1, 2, 3, 2, 1, 2, 3]
const STEP_SECONDS = 0.5
const LOOKAHEAD_SECONDS = 0.4
const MASTER_VOLUME = 0.7

const midiToFreq = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

type Graph = { ctx: AudioContext; master: GainNode; bus: AudioNode }

function playTone(
  { ctx, bus }: Graph,
  freq: number,
  start: number,
  duration: number,
  peak: number,
  attack: number,
  type: OscillatorType,
) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(peak, start + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  osc.connect(gain).connect(bus)
  osc.start(start)
  osc.stop(start + duration + 0.05)
}

function createGraph(): Graph {
  const ctx = new AudioContext()
  const master = ctx.createGain()
  master.gain.value = 0
  const tone = ctx.createBiquadFilter()
  tone.type = 'lowpass'
  tone.frequency.value = 2600

  const echo = ctx.createDelay()
  echo.delayTime.value = 0.38
  const feedback = ctx.createGain()
  feedback.gain.value = 0.35
  const wet = ctx.createGain()
  wet.gain.value = 0.35

  master.connect(tone).connect(ctx.destination)
  master.connect(echo)
  echo.connect(feedback).connect(echo)
  echo.connect(wet).connect(tone)

  return { ctx, master, bus: master }
}

/** A gentle music-box and pad loop synthesised in the browser, so no audio file is needed. */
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
      const chord = PROGRESSION[Math.floor(step / ARPEGGIO.length) % PROGRESSION.length]
      const position = step % ARPEGGIO.length

      if (position === 0) {
        playTone(graph, midiToFreq(chord[0] - 24), time, 4.2, 0.09, 0.6, 'sine')
        chord.forEach((note) => playTone(graph, midiToFreq(note - 12), time, 4.4, 0.025, 1.2, 'triangle'))
      }
      playTone(graph, midiToFreq(chord[ARPEGGIO[position]] + 12), time, 1.6, 0.06, 0.01, 'sine')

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
