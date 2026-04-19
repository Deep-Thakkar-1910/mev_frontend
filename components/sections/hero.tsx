'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { HeroDiagram } from '@/components/hero-diagram'
import { Arrow } from '@/components/icons'
import { useInView } from '@/lib/hooks'

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref)
  const [counter, setCounter] = useState(128_471_284)

  useEffect(() => {
    const id = setInterval(() => {
      setCounter((c) => c + Math.floor(Math.random() * 4800 + 1200))
    }, 1100)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative min-h-screen pt-32 pb-16 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-soft/30 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Copy */}
          <div
            ref={ref}
            className="animate-fade-in"
            style={{
              opacity: seen ? 1 : 0,
              transform: seen ? 'none' : 'translateY(12px)',
              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
            }}
          >
            <div className="eyebrow mb-6 inline-block">
              <span className="dot" />
              v0.3 · Solana devnet
            </div>

            <h1 className="text-5xl lg:text-6xl font-semibold tracking-tight mb-6">
              MEV belongs to{' '}
              <span className="text-primary">the trader</span>, not the bot.
            </h1>

            <p className="text-lg text-foreground-muted mb-8 max-w-2xl leading-relaxed">
              FlowBack runs a 200 ms sealed-bid auction before every swap lands on Solana.
              Searchers compete to backrun you;{' '}
              <span className="font-semibold">90% of the winning bid is rebated as SOL</span>
              {' '}in the same block — same Jupiter-routed output, plus cashback.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-12">
              <Button
                aria-disabled="true"
                className="inline-flex items-center gap-2"
              >
                Launch App{' '}
                <Arrow className="w-4 h-4" />
                <span className="text-xs opacity-75 ml-1">soon</span>
              </Button>
              <Button variant="ghost" asChild>
                <a href="#">Read the docs</a>
              </Button>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-3 gap-6 text-sm">
              <div>
                <div className="text-foreground-dim text-xs mb-1">Lamports returned · all time</div>
                <div className="text-xl font-semibold text-foreground">
                  {counter.toLocaleString()}
                  <span className="text-xs text-foreground-muted ml-2">lamports</span>
                </div>
              </div>
              <div>
                <div className="text-foreground-dim text-xs mb-1">Auction window</div>
                <div className="text-xl font-semibold text-foreground">
                  200<span className="text-xs text-foreground-muted ml-2">ms</span>
                </div>
              </div>
              <div>
                <div className="text-foreground-dim text-xs mb-1">Rebate share</div>
                <div className="text-xl font-semibold text-foreground">
                  90<span className="text-xs text-foreground-muted ml-2">%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Diagram */}
          <div>
            <HeroDiagram variant="A" />
          </div>
        </div>
      </div>
    </section>
  )
}
