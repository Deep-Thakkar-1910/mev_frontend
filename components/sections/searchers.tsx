'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowRight } from '@/components/icons'

export function SearchersSection() {
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setTick((x) => x + 1), 2600)
    return () => clearInterval(id)
  }, [])

  const bids = [
    ['9kF8…ePQ2', '0.0018'],
    ['A1pX…m9Wq', '0.0034'],
    ['7bNh…cR5z', '0.0029'],
    ['3vYT…kL8e', '0.0041'],
    ['dG4s…qN2m', '0.0026'],
  ]

  const winner = tick % bids.length
  const sorted = [...bids]
    .map((b, i) => ({ addr: b[0], amt: parseFloat(b[1]), win: i === winner }))
    .sort((a, b) => b.amt - a.amt)

  return (
    <section className="py-24 border-t border-line" id="searchers">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Copy */}
          <div>
            <div className="eyebrow mb-6 inline-block">
              <span className="dot" />
              For searchers
            </div>

            <h2 className="text-4xl font-semibold mb-6">
              Bid once. Win the whole backrun.
            </h2>

            <p className="text-lg text-foreground-muted mb-8">
              A private, sealed-bid market for Solana backrun rights. No mempool racing, no
              priority-fee wars, no sniping. Price your bid at what the opportunity is worth —
              the second-price mechanic keeps it honest.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                {
                  title: 'Exclusive backrun rights on every winning trade',
                  subtitle: 'no racing, no reverts',
                },
                {
                  title: 'Sealed bids, second-price settlement',
                  subtitle: 'honest pricing by construction',
                },
                {
                  title: 'Low-latency bid API over QUIC',
                  subtitle: '< 5ms to relay from TYO / FRA / NYC',
                },
                {
                  title: 'Post-trade proofs for every fill',
                  subtitle: 'auditable by bidders and users',
                },
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-primary mt-1 shrink-0">▸</span>
                  <div>
                    <div className="text-foreground font-medium">{item.title}</div>
                    <div className="text-sm text-foreground-muted">{item.subtitle}</div>
                  </div>
                </li>
              ))}
            </ul>

            <Button variant="ghost" className="gap-2" asChild>
              <a href="#">
                Read searcher docs <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </div>

          {/* Right Panel */}
          <Card className="p-6 sticky top-32">
            <h4 className="text-sm font-semibold text-foreground mb-4">
              Auction window · 200ms
            </h4>

            <div className="space-y-2 mb-6">
              {sorted.map((b) => (
                <div
                  key={b.addr}
                  className={`flex items-center justify-between p-3 rounded-lg transition-all ${
                    b.win
                      ? 'bg-primary/20 border border-primary'
                      : 'bg-background-elevated border border-line'
                  }`}
                >
                  <span className="text-sm font-mono text-foreground">{b.addr}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono text-foreground">
                      {b.amt.toFixed(4)} SOL
                    </span>
                    {b.win && (
                      <span className="text-xs font-semibold px-2 py-1 rounded bg-primary text-primary-ink">
                        win
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-foreground-dim border-t border-line pt-3">
              <span>slot 287,418,{200 + tick}</span>
              <span>settled · 90% to user</span>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
