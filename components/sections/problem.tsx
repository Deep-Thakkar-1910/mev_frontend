'use client'

import { useRef } from 'react'
import { Card } from '@/components/ui/card'
import { useCountUp, useInView } from '@/lib/hooks'

function StatCard({
  eyebrow,
  target,
  unit,
  prefix = '',
  caption,
  sparkPath,
  decimals = 0,
  format,
}: {
  eyebrow: string
  target: number
  unit?: string
  prefix?: string
  caption?: string
  sparkPath?: string
  decimals?: number
  format?: (v: number) => string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref)
  const val = useCountUp(target, { active: seen, decimals })
  const display = format ? format(val) : val.toLocaleString()

  return (
    <Card
      ref={ref}
      className="animate-fade-in p-6"
      style={{
        opacity: seen ? 1 : 0,
        transform: seen ? 'none' : 'translateY(12px)',
        transition: 'opacity 0.6s ease-out 0.1s, transform 0.6s ease-out 0.1s',
      }}
    >
      <div className="eyebrow mb-4 text-foreground-dim">{eyebrow}</div>
      <div className="flex items-baseline gap-2 mb-3">
        <div className="text-3xl font-semibold text-foreground">
          {prefix}
          {display}
        </div>
        {unit && <div className="text-sm text-foreground-muted">{unit}</div>}
      </div>
      {caption && <p className="text-sm text-foreground-muted">{caption}</p>}

      {sparkPath && (
        <svg viewBox="0 0 200 34" className="w-full h-12 mt-4" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`sg-${eyebrow.replace(/\s/g, '')}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--primary)" stopOpacity="0.35" />
              <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d={sparkPath + ' L200,34 L0,34 Z'}
            fill={`url(#sg-${eyebrow.replace(/\s/g, '')})`}
            opacity={seen ? 1 : 0}
            style={{ transition: 'opacity 0.8s ease 0.4s' }}
          />
          <path
            d={sparkPath}
            fill="none"
            stroke="var(--primary)"
            strokeWidth="1.2"
            strokeDasharray="400"
            strokeDashoffset={seen ? 0 : 400}
            style={{ transition: 'stroke-dashoffset 1.6s ease 0.3s' }}
          />
        </svg>
      )}
    </Card>
  )
}

export function ProblemSection() {
  return (
    <section className="py-24 border-t border-line" id="problem">
      <div className="container">
        <div className="mb-16">
          <div className="eyebrow mb-4 inline-block">
            <span className="dot" />
            The problem
          </div>
          <h2 className="text-4xl font-semibold mb-6">
            Every day, Solana traders lose money to bots they can&apos;t see.
          </h2>
          <p className="text-lg text-foreground-muted max-w-2xl">
            MEV isn&apos;t an abstraction. It&apos;s the difference between the quote you saw
            and the price you got — skimmed by searchers, routed through private lanes, and
            paid back to no one.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            eyebrow="MEV extracted on Solana / 30d"
            target={41.8}
            prefix="$"
            unit="M"
            decimals={1}
            format={(v) => v.toFixed(1)}
            caption="Aggregate value captured by searchers across major Solana DEX volume, trailing 30 days."
            sparkPath="M0,28 L20,22 L40,25 L60,18 L80,21 L100,14 L120,16 L140,10 L160,12 L180,6 L200,8"
          />
          <StatCard
            eyebrow="Median sandwich loss / trade"
            target={0.42}
            unit="%"
            decimals={2}
            format={(v) => v.toFixed(2)}
            caption="On sandwich-affected swaps above $1k. Peaks above 1.1% on low-liquidity pairs."
            sparkPath="M0,18 L25,20 L50,15 L75,24 L100,16 L125,22 L150,12 L175,19 L200,14"
          />
          <StatCard
            eyebrow="Returned to users today"
            target={0}
            unit="SOL"
            caption="Existing tooling captures MEV for searchers and builders. Users see none of it."
            sparkPath="M0,30 L40,30 L80,30 L120,30 L160,30 L200,30"
          />
        </div>
      </div>
    </section>
  )
}
