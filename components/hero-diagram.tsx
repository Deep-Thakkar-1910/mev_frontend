'use client'

import { useRef } from 'react'
import { useInView, useTick } from '@/lib/hooks'

export function HeroDiagram({ variant = 'A' }: { variant?: 'A' | 'B' }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const inView = useInView(wrapRef)
  const t = useTick(inView)

  // Cycle over 4s: user -> auction -> bundle -> cashback
  const cycle = 4.2
  const phase = (t % cycle) / cycle // 0..1

  // Packet travels along the path 0..1
  const packet = phase

  // Cashback counter ticks up per cycle
  const cycleCount = Math.floor(t / cycle)
  const baseLamports =
    12470000 +
    cycleCount * 2310 +
    Math.floor((phase > 0.9 ? (phase - 0.9) * 10 : 0) * 487)
  const display = inView ? baseLamports : 12470000

  if (variant === 'B') {
    return <DiagramB wrapRef={wrapRef} phase={phase} inView={inView} display={display} />
  }

  return (
    <DiagramA wrapRef={wrapRef} phase={phase} inView={inView} display={display} t={t} />
  )
}

function DiagramA({
  wrapRef,
  phase,
  inView,
  display,
  t,
}: {
  wrapRef: React.RefObject<HTMLDivElement>
  phase: number
  inView: boolean
  display: number
  t: number
}) {
  // Layout on a 400x400 viewBox
  const W = 400
  const H = 400

  const nodes = {
    user: { x: 60, y: 210, label: 'USER', sub: 'wallet' },
    auction: { x: 200, y: 120, label: 'AUCTION', sub: '200ms sealed bid' },
    bundle: { x: 340, y: 210, label: 'BUNDLE', sub: 'jitodontfront' },
    cashback: { x: 200, y: 310, label: 'CASHBACK', sub: '90% of backrun' },
  }

  const segs = [
    { a: 'user' as const, b: 'auction' as const, from: 0.0, to: 0.28 },
    { a: 'auction' as const, b: 'bundle' as const, from: 0.28, to: 0.55 },
    { a: 'bundle' as const, b: 'cashback' as const, from: 0.55, to: 0.75 },
    { a: 'cashback' as const, b: 'user' as const, from: 0.75, to: 1.0, returning: true },
  ]

  const activeNode =
    phase < 0.28 ? 'user' : phase < 0.55 ? 'auction' : phase < 0.75 ? 'bundle' : 'cashback'

  const seg = segs.find((s) => phase >= s.from && phase <= s.to) || segs[0]
  const segT = (phase - seg.from) / (seg.to - seg.from)
  const a = nodes[seg.a]
  const b = nodes[seg.b]
  const pkt = {
    x: a.x + (b.x - a.x) * segT,
    y: a.y + (b.y - a.y) * segT,
  }

  const auctionActive = phase >= 0.25 && phase <= 0.58
  const orbitPhase = (t * 1.8) % 1

  return (
    <div
      ref={wrapRef}
      className="diagram-frame animate-fade-in"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
      }}
    >
      <div className="flex items-center justify-between py-3 px-4 border-b border-line-strong text-xs font-mono text-foreground-dim">
        <span>flowback / live</span>
        <span className="text-primary animate-pulse-primary">streaming</span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        height="100%"
        style={{ display: 'block' }}
      >
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </radialGradient>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>

        {/* Background grid dots */}
        <g opacity={0.35}>
          {Array.from({ length: 9 }).map((_, r) =>
            Array.from({ length: 9 }).map((_, c) => (
              <circle
                key={`${r}-${c}`}
                cx={40 + c * 40}
                cy={40 + r * 40}
                r="0.8"
                fill="var(--line-strong)"
              />
            ))
          )}
        </g>

        {/* Connection lines */}
        {segs.map((s, i) => {
          const na = nodes[s.a]
          const nb = nodes[s.b]
          const traveled = phase >= s.from

          return (
            <g key={i}>
              <line
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                stroke="var(--line-strong)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              {traveled && phase <= s.to && (
                <line
                  x1={na.x}
                  y1={na.y}
                  x2={pkt.x}
                  y2={pkt.y}
                  stroke="var(--primary)"
                  strokeWidth="1.2"
                  opacity="0.6"
                />
              )}
            </g>
          )
        })}

        {/* Auction ring when active */}
        {auctionActive && (
          <g>
            <circle
              cx={nodes.auction.x}
              cy={nodes.auction.y}
              r="46"
              fill="url(#glow)"
              opacity="0.5"
            />
            <circle
              cx={nodes.auction.x}
              cy={nodes.auction.y}
              r="38"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="1"
              opacity="0.45"
              strokeDasharray="4 6"
              style={{
                transformOrigin: `${nodes.auction.x}px ${nodes.auction.y}px`,
                transform: `rotate(${(t * 60) % 360}deg)`,
              }}
            />
            {/* orbiting bids */}
            {[0, 0.33, 0.66].map((o, i) => {
              const ang = (orbitPhase + o) * Math.PI * 2
              const r = 18
              const ox = nodes.auction.x + Math.cos(ang) * r
              const oy = nodes.auction.y + Math.sin(ang) * r
              return (
                <circle key={i} cx={ox} cy={oy} r="3" fill="var(--primary)" opacity={0.6} />
              )
            })}
          </g>
        )}

        {/* Nodes */}
        {Object.entries(nodes).map(([key, node]) => {
          const isActive = key === activeNode
          return (
            <g key={key}>
              <circle
                cx={node.x}
                cy={node.y}
                r="16"
                fill={isActive ? 'var(--primary)' : 'var(--background-elevated)'}
                stroke={isActive ? 'var(--primary)' : 'var(--line-strong)'}
                strokeWidth="1.5"
              />
              <text
                x={node.x}
                y={node.y - 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={isActive ? 'var(--primary-ink)' : 'var(--foreground-muted)'}
                fontSize="7"
                fontWeight="600"
                fontFamily="monospace"
                letterSpacing="0.04em"
              >
                {key.toUpperCase()}
              </text>
            </g>
          )
        })}

        {/* Packet dot */}
        <circle
          cx={pkt.x}
          cy={pkt.y}
          r="4"
          fill="var(--primary)"
          opacity={0.8}
          filter="url(#soft)"
        />

        {/* Cashback accumulator text */}
        <text
          x={W / 2}
          y={H - 20}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="var(--foreground-dim)"
          fontSize="10"
          fontFamily="monospace"
          letterSpacing="0.02em"
        >
          Cumulative: {display.toLocaleString()} lamports
        </text>
      </svg>
    </div>
  )
}

function DiagramB({
  wrapRef,
  phase,
  inView,
  display,
}: {
  wrapRef: React.RefObject<HTMLDivElement>
  phase: number
  inView: boolean
  display: number
}) {
  // Simplified vertical variant
  return (
    <div
      ref={wrapRef}
      className="diagram-frame animate-fade-in"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
      }}
    >
      <div className="flex items-center justify-between py-3 px-4 border-b border-line-strong text-xs font-mono text-foreground-dim">
        <span>flowback / live</span>
        <span className="text-primary animate-pulse-primary">streaming</span>
      </div>

      <div className="p-6">
        <p className="text-xs font-mono text-foreground-dim mb-4">
          Phase: {(phase * 100).toFixed(1)}%
        </p>
        <div className="space-y-3">
          {['USER', 'AUCTION', 'BUNDLE', 'CASHBACK'].map((label, i) => {
            const segPhase = [
              [0, 0.28],
              [0.28, 0.55],
              [0.55, 0.75],
              [0.75, 1.0],
            ][i]
            const isActive =
              phase >= segPhase[0] && (i === 3 ? phase <= segPhase[1] : phase < segPhase[1])
            return (
              <div
                key={label}
                className="flex items-center gap-3 p-3 rounded-lg transition-colors"
                style={{
                  backgroundColor: isActive ? 'var(--primary)' : 'var(--background-elevated)',
                  color: isActive ? 'var(--primary-ink)' : 'var(--foreground)',
                }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: isActive ? 'var(--primary-ink)' : 'var(--line-strong)',
                  }}
                />
                <span className="text-sm font-mono">{label}</span>
              </div>
            )
          })}
        </div>
        <p className="text-xs font-mono text-foreground-dim mt-6">
          Cumulative: {display.toLocaleString()} lamports
        </p>
      </div>
    </div>
  )
}
