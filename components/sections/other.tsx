'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { ArrowRight } from '@/components/icons'

// Built On Section
export function BuiltOnSection() {
  const logos = ['Solana', 'Jupiter', 'Jito', 'Anchor']

  return (
    <section className="py-24 border-t border-line" id="built-on">
      <div className="container">
        <div className="mb-16">
          <div className="eyebrow mb-4 inline-block">
            <span className="dot" />
            Built on
          </div>
          <h2 className="text-4xl font-semibold">
            Standing on Solana&apos;s shoulders.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          {logos.map((l) => (
            <Card key={l} className="p-8 flex flex-col items-center justify-center min-h-[200px]">
              <div className="w-16 h-16 bg-chip rounded-lg mb-4" />
              <div className="text-sm font-medium text-foreground">{l}</div>
            </Card>
          ))}
        </div>

        <p className="text-xs font-mono text-foreground-dim text-center">
          Placeholder wordmarks. Production build swaps in real brand marks with permission.
        </p>
      </div>
    </section>
  )
}

// FAQ Section
export function FAQSection() {
  const items = [
    {
      q: 'Is FlowBack safe to use?',
      a: 'Yes. You sign the exact same Jupiter-routed transaction you would sign going direct. FlowBack never custodies your funds. The rebate program is an on-chain Anchor program — audited, verifiable, immutable once deployed. If our relayer goes down, your wallet falls back to a normal Jupiter submission.',
    },
    {
      q: 'What if no searcher bids on my swap?',
      a: 'Your swap lands exactly as it would have on Jupiter, with jitodontfront still included for sandwich protection. No bid means no rebate, but no penalty either — you never pay anything for using FlowBack.',
    },
    {
      q: 'Can the auction fail and cost me execution?',
      a: 'No. The auction runs in parallel with transaction preparation. If it times out (200ms hard cap), the bundle ships without a backrun. The user-facing path is identical either way.',
    },
    {
      q: 'Is my swap output ever worse than going to Jupiter directly?',
      a: 'No. We use Jupiter v6 routing unchanged. The cashback is pure upside on top of the same execution quality you\'d get from the Jupiter frontend. Same input, same output, plus a rebate.',
    },
    {
      q: 'When does mainnet launch?',
      a: 'Devnet is live for whitelisted searchers. Mainnet beta targets Q3 2026 with a capped TVL and transparent kill-switch. We\'ll open the waitlist once the audits are public.',
    },
    {
      q: 'Do I need to approve a new program or stake anything?',
      a: 'No approvals, no staking, no token. You sign each swap the same way you do today. There is no FlowBack token — we\'re a protocol, funded by a small sliver (10%) of the winning bid.',
    },
  ]

  const [open, setOpen] = useState(0)

  return (
    <section className="py-24 border-t border-line" id="faq">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left */}
          <div>
            <div className="eyebrow mb-6 inline-block">
              <span className="dot" />
              FAQ
            </div>
            <h2 className="text-4xl font-semibold mb-6">Answers.</h2>
            <p className="text-foreground-muted mb-8">
              For anything more technical, the docs go deeper — including the auction mechanism,
              the rebate program source, and the Jito bundle format.
            </p>
            <Button variant="ghost" className="gap-2" asChild>
              <a href="#">
                Read the docs <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </div>

          {/* Right - Accordion */}
          <div className="lg:col-span-2">
            <Accordion type="single" collapsible value={String(open)} onValueChange={(v) => setOpen(Number(v) || -1)}>
              {items.map((item, i) => (
                <AccordionItem key={i} value={String(i)} className="border-b border-line">
                  <AccordionTrigger className="text-foreground hover:text-primary transition-colors">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-foreground-muted">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}

// CTA Band
export function CTABand() {
  return (
    <section className="py-24 border-t border-line" id="cta">
      <div className="container">
        <div className="bg-background-elevated rounded-lg p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-line-strong">
          <div className="flex-1">
            <h2 className="text-3xl font-semibold mb-2">
              Start earning back what&apos;s yours.
            </h2>
            <p className="text-foreground-muted">
              Devnet is live. Mainnet beta waitlist opens with the public audit.
            </p>
          </div>

          <div className="flex gap-3 flex-col sm:flex-row">
            <Button aria-disabled="true">
              Launch App <span className="text-xs ml-1">soon</span>
            </Button>
            <Button variant="ghost" className="gap-2" asChild>
              <a href="#">
                Read the docs <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

// Footer
export function Footer() {
  return (
    <footer className="border-t border-line py-12 text-sm text-foreground-muted">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 text-primary rounded" />
            <div>
              <div className="font-semibold text-foreground">FlowBack</div>
              <div className="text-xs font-mono mt-1">MEV, returned.</div>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 md:col-start-2">
            {['Docs', 'GitHub', 'X / Twitter', 'Discord', 'Security'].map((link) => (
              <a key={link} href="#" className="hover:text-foreground transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-line pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-foreground-dim">
          <span>© 2026 FlowBack Labs · Fair launch, no token, no pre-sale</span>
          <span>v0.3.0-devnet</span>
        </div>
      </div>
    </footer>
  )
}
