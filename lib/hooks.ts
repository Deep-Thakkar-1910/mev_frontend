'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * useInView - Detects when an element enters viewport
 */
export function useInView(
  ref: React.RefObject<HTMLElement>,
  opts: IntersectionObserverInit = {}
): boolean {
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (!ref.current || seen) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setSeen(true)
        })
      },
      { threshold: 0.25, ...opts }
    )

    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref, seen])

  return seen
}

/**
 * useTick - Provides time delta since effect activated
 */
export function useTick(active: boolean, intervalMs: number = 50): number {
  const [t, setT] = useState(0)

  useEffect(() => {
    if (!active) return

    const start = performance.now()
    let raf: number

    const loop = (now: number) => {
      setT((now - start) / 1000)
      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [active])

  return t
}

/**
 * useCountUp - Animates a counter from start to target
 */
export function useCountUp(
  target: number,
  {
    duration = 1800,
    start = 0,
    active = true,
    decimals = 0,
  }: {
    duration?: number
    start?: number
    active?: boolean
    decimals?: number
  } = {}
): number {
  const [v, setV] = useState(start)
  const started = useRef(false)

  useEffect(() => {
    if (!active || started.current) return

    started.current = true
    const t0 = performance.now()
    let raf: number

    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration)
      // easeOutExpo
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p)
      setV(start + (target - start) * eased)

      if (p < 1) raf = requestAnimationFrame(step)
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration, start])

  return decimals === 0 ? Math.round(v) : Number(v.toFixed(decimals))
}
