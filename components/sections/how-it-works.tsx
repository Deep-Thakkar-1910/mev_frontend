'use client'

import { Card } from '@/components/ui/card'
import { Signature, Auction, Bundle, Cashback } from '@/components/icons'

const steps = [
  {
    n: '01',
    t: '~50ms',
    title: 'Sign intent',
    icon: Signature,
    body: 'One signature on your Jupiter-routed swap. We forward the transaction to the FlowBack relayer — nothing leaks to the public mempool.',
    detail: 'ed25519 · versioned tx',
  },
  {
    n: '02',
    t: '200ms',
    title: 'Sealed-bid auction',
    icon: Auction,
    body: 'Searchers bid for exclusive backrun rights. Bids stay sealed until the window closes; honest bidders price at their true expected profit.',
    detail: 'fixed window · highest bid wins',
  },
  {
    n: '03',
    t: '~150ms',
    title: 'Bundle lands',
    icon: Bundle,
    body: 'Your swap and the winning backrun ship as one Jito bundle with jitodontfront. Nothing can land before yours. Same execution as going direct.',
    detail: 'jito bundle · slot +1',
  },
  {
    n: '04',
    t: 'same block',
    title: 'Cashback on-chain',
    icon: Cashback,
    body: '90% of the winning bid is transferred to your wallet by the rebate program in the same block. Visible before you leave the page.',
    detail: 'on-chain · program-signed',
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-24 border-t border-line" id="how">
      <div className="container">
        <div className="mb-16">
          <div className="eyebrow mb-4 inline-block">
            <span className="dot" />
            How it works
          </div>
          <h2 className="text-4xl font-semibold">
            Four steps. Roughly 400 milliseconds. Every swap.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => {
            const Icon = s.icon
            return (
              <Card
                key={s.n}
                className="p-6 flex flex-col gap-4 animate-fade-in"
                style={{
                  animation: `fade-in 0.6s ease-out ${Number(s.n) * 0.1}s backwards`,
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="text-xs font-mono text-foreground-dim">
                    <div className="font-semibold">{s.n} / STEP</div>
                    <div className="text-primary mt-1">{s.t}</div>
                  </div>
                </div>

                <div className="w-10 h-10 text-primary">
                  <Icon />
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-foreground-muted mb-4">{s.body}</p>
                  <div className="text-xs font-mono text-foreground-dim border-t border-line pt-3">
                    {s.detail}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
