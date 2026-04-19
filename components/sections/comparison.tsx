'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const cols = [
  { key: 'flow', label: 'FlowBack', highlight: true },
  { key: 'jup', label: 'Jupiter direct' },
  { key: 'sandwich', label: 'Sandwich outcome' },
]

const rows = [
  {
    label: 'MEV returned to user',
    flow: { kind: 'good', v: '90% of bid' },
    jup: { kind: 'meh', v: '0%' },
    sandwich: { kind: 'bad', v: '—' },
  },
  {
    label: 'Sandwich protection',
    flow: { kind: 'good', v: 'jitodontfront' },
    jup: { kind: 'meh', v: 'Best-effort' },
    sandwich: { kind: 'bad', v: 'None' },
  },
  {
    label: 'Execution routing',
    flow: { kind: 'good', v: 'Jupiter v6' },
    jup: { kind: 'good', v: 'Jupiter v6' },
    sandwich: { kind: 'bad', v: 'Degraded' },
  },
  {
    label: 'Additional gas cost',
    flow: { kind: 'good', v: '0 lamports' },
    jup: { kind: 'good', v: '0 lamports' },
    sandwich: { kind: 'bad', v: 'Higher fees' },
  },
  {
    label: 'Transactions to sign',
    flow: { kind: 'good', v: '1' },
    jup: { kind: 'good', v: '1' },
    sandwich: { kind: 'meh', v: '1' },
  },
  {
    label: 'Settlement time',
    flow: { kind: 'good', v: '~400ms' },
    jup: { kind: 'good', v: '~400ms' },
    sandwich: { kind: 'bad', v: '~400ms · worse price' },
  },
]

function Cell({ c, hi }: { c: { kind: string; v: string }; hi?: boolean }) {
  const colorMap = {
    good: 'text-primary',
    meh: 'text-foreground-muted',
    bad: 'text-foreground-dim',
  }

  return (
    <TableCell className={hi ? 'bg-primary-soft/30' : ''}>
      <div
        className={`flex items-center gap-2 ${colorMap[c.kind as keyof typeof colorMap]}`}
      >
        <span className="w-2 h-2 rounded-full bg-current" />
        <span className="font-mono text-sm">{c.v}</span>
      </div>
    </TableCell>
  )
}

export function ComparisonSection() {
  return (
    <section className="py-24 border-t border-line" id="compare">
      <div className="container">
        <div className="mb-16">
          <div className="eyebrow mb-4 inline-block">
            <span className="dot" />
            Comparison
          </div>
          <h2 className="text-4xl font-semibold">
            The same swap, three different outcomes.
          </h2>
        </div>

        <div className="overflow-x-auto rounded-lg border border-line">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[180px]"></TableHead>
                {cols.map((c) => (
                  <TableHead
                    key={c.key}
                    className={c.highlight ? 'bg-primary-soft/30' : ''}
                  >
                    {c.label}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r, i) => (
                <TableRow key={i}>
                  <TableHead className="text-left font-medium text-foreground min-w-[180px]">
                    {r.label}
                  </TableHead>
                  <Cell c={r.flow} hi={true} />
                  <Cell c={r.jup} />
                  <Cell c={r.sandwich} />
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  )
}
