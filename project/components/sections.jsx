// Sections: Problem stats, How it works, Searchers, Comparison, Built on, FAQ, CTA, Footer

// Count-up hook
function useCountUp(target, { duration = 1800, start = 0, active = true, decimals = 0 } = {}) {
  const [v, setV] = React.useState(start);
  const started = React.useRef(false);
  React.useEffect(() => {
    if (!active || started.current) return;
    started.current = true;
    const t0 = performance.now();
    let raf;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      // easeOutExpo
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setV(start + (target - start) * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration, start]);
  return decimals === 0 ? Math.round(v) : Number(v.toFixed(decimals));
}

function StatCard({ eyebrow, target, format, unit, caption, sparkPath, decimals = 0, prefix = "" }) {
  const ref = React.useRef(null);
  const seen = useInView(ref);
  const val = useCountUp(target, { active: seen, decimals });
  const display = format ? format(val) : val.toLocaleString();
  return (
    <div className="stat-card reveal" ref={ref} style={{opacity: seen ? 1 : 0, transform: seen ? 'none' : 'translateY(12px)'}}>
      <div className="k">{eyebrow}</div>
      <div className="v">
        <span>{prefix}{display}</span>
        {unit && <span className="unit">{unit}</span>}
      </div>
      {caption && <div className="caption">{caption}</div>}
      {sparkPath && (
        <svg className="spark" viewBox="0 0 200 34" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`sg-${eyebrow.replace(/\s/g,'')}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--accent)" stopOpacity="0.35"/>
              <stop offset="1" stopColor="var(--accent)" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <path d={sparkPath + " L200,34 L0,34 Z"} fill={`url(#sg-${eyebrow.replace(/\s/g,'')})`} opacity={seen ? 1 : 0} style={{transition:'opacity .8s ease .4s'}}/>
          <path d={sparkPath} fill="none" stroke="var(--accent)" strokeWidth="1.2"
            strokeDasharray="400" strokeDashoffset={seen ? 0 : 400}
            style={{transition:'stroke-dashoffset 1.6s ease .3s'}}/>
        </svg>
      )}
    </div>
  );
}

function ProblemSection() {
  return (
    <section className="section" id="problem">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow"><span className="dot"/>The problem</span>
          <h2>Every day, Solana traders lose money to bots they can't see.</h2>
          <p>MEV isn't an abstraction. It's the difference between the quote you saw and the price you got — skimmed by searchers, routed through private lanes, and paid back to no one.</p>
        </div>
        <div className="stats-row">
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
  );
}

function HowItWorksSection() {
  const steps = [
    { n: "01", t: "~50ms",  title: "Sign intent", icon: "Signature",
      body: "One signature on your Jupiter-routed swap. We forward the transaction to the FlowBack relayer — nothing leaks to the public mempool.",
      detail: "ed25519 · versioned tx" },
    { n: "02", t: "200ms", title: "Sealed-bid auction", icon: "Auction",
      body: "Searchers bid for exclusive backrun rights. Bids stay sealed until the window closes; honest bidders price at their true expected profit.",
      detail: "fixed window · highest bid wins" },
    { n: "03", t: "~150ms", title: "Bundle lands",     icon: "Bundle",
      body: "Your swap and the winning backrun ship as one Jito bundle with jitodontfront. Nothing can land before yours. Same execution as going direct.",
      detail: "jito bundle · slot +1" },
    { n: "04", t: "same block", title: "Cashback on-chain", icon: "Cashback",
      body: "90% of the winning bid is transferred to your wallet by the rebate program in the same block. Visible before you leave the page.",
      detail: "on-chain · program-signed" },
  ];
  return (
    <section className="section" id="how">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow"><span className="dot"/>How it works</span>
          <h2>Four steps. Roughly 400 milliseconds. Every swap.</h2>
        </div>
        <div className="flow">
          {steps.map((s, i) => {
            const Ico = Icon[s.icon];
            return (
              <div className="step reveal-child" key={s.n}>
                <div className="num">
                  <span>{s.n} / STEP</span>
                  <span className="t">{s.t}</span>
                </div>
                <div className="icon-wrap"><Ico/></div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <div className="detail">{s.detail}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SearchersSection() {
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setTick(x => x + 1), 2600);
    return () => clearInterval(id);
  }, []);

  const bids = [
    ["9kF8…ePQ2", "0.0018"],
    ["A1pX…m9Wq", "0.0034"],
    ["7bNh…cR5z", "0.0029"],
    ["3vYT…kL8e", "0.0041"],
    ["dG4s…qN2m", "0.0026"],
  ];
  const winner = tick % bids.length;
  const sorted = [...bids].map((b, i) => ({ addr: b[0], amt: parseFloat(b[1]), win: i === winner }))
    .sort((a, b) => b.amt - a.amt);

  return (
    <section className="section" id="searchers">
      <div className="container">
        <div className="searchers">
          <div className="searchers-copy">
            <span className="eyebrow"><span className="dot"/>For searchers</span>
            <h2 style={{marginTop: 18}}>Bid once. Win the whole backrun.</h2>
            <p>A private, sealed-bid market for Solana backrun rights. No mempool racing, no priority-fee wars, no sniping. Price your bid at what the opportunity is worth — the second-price mechanic keeps it honest.</p>
            <ul className="searchers-bullets">
              <li>Exclusive backrun rights on every winning trade<span className="k">no racing, no reverts</span></li>
              <li>Sealed bids, second-price settlement<span className="k">honest pricing by construction</span></li>
              <li>Low-latency bid API over QUIC<span className="k">&lt; 5ms to relay from TYO / FRA / NYC</span></li>
              <li>Post-trade proofs for every fill<span className="k">auditable by bidders and users</span></li>
            </ul>
            <div style={{marginTop: 32, display:'flex', gap: 12}}>
              <a className="btn btn-ghost btn-sm" href="#">Read searcher docs <Icon.Arrow/></a>
            </div>
          </div>
          <div className="searchers-panel">
            <h4>Auction window · 200ms</h4>
            {sorted.map((b, i) => (
              <div className={"bid-row" + (b.win ? " winner" : "")} key={b.addr}>
                <span className="addr">{b.addr}</span>
                <span>
                  <span className="amt">{b.amt.toFixed(4)} SOL</span>
                  {b.win && <span className="tag">win</span>}
                </span>
              </div>
            ))}
            <div style={{marginTop: 8, fontFamily:'var(--font-mono)', fontSize: 11, color:'var(--fg-dim)', display:'flex', justifyContent:'space-between'}}>
              <span>slot 287,418,{200 + tick}</span>
              <span>settled · 90% to user</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ComparisonSection() {
  const cols = [
    { key: "flow",  label: "FlowBack", highlight: true },
    { key: "jup",   label: "Jupiter direct" },
    { key: "sandwich", label: "Sandwich outcome" },
  ];
  const rows = [
    { label: "MEV returned to user",
      flow: { kind: "good", v: "90% of bid" },
      jup:  { kind: "meh",  v: "0%" },
      sandwich: { kind: "bad", v: "—" } },
    { label: "Sandwich protection",
      flow: { kind: "good", v: "jitodontfront" },
      jup:  { kind: "meh",  v: "Best-effort" },
      sandwich: { kind: "bad", v: "None" } },
    { label: "Execution routing",
      flow: { kind: "good", v: "Jupiter v6" },
      jup:  { kind: "good", v: "Jupiter v6" },
      sandwich: { kind: "bad", v: "Degraded" } },
    { label: "Additional gas cost",
      flow: { kind: "good", v: "0 lamports" },
      jup:  { kind: "good", v: "0 lamports" },
      sandwich: { kind: "bad", v: "Higher fees" } },
    { label: "Transactions to sign",
      flow: { kind: "good", v: "1" },
      jup:  { kind: "good", v: "1" },
      sandwich: { kind: "meh",  v: "1" } },
    { label: "Settlement time",
      flow: { kind: "good", v: "~400ms" },
      jup:  { kind: "good", v: "~400ms" },
      sandwich: { kind: "bad", v: "~400ms · worse price" } },
  ];
  const Cell = ({ c, hi }) => (
    <td className={hi ? "highlight" : ""}>
      <span className={"cell-" + c.kind}>
        <span className="cell-dot"/>
        <span className="mono">{c.v}</span>
      </span>
    </td>
  );

  return (
    <section className="section" id="compare">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow"><span className="dot"/>Comparison</span>
          <h2>The same swap, three different outcomes.</h2>
        </div>
        <div className="table-wrap">
          <table className="ctable">
            <thead>
              <tr>
                <th></th>
                {cols.map(c => (
                  <th key={c.key} className={c.highlight ? "highlight" : ""}>{c.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <th>{r.label}</th>
                  <Cell c={r.flow} hi/>
                  <Cell c={r.jup}/>
                  <Cell c={r.sandwich}/>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function BuiltOnSection() {
  const logos = ["Solana", "Jupiter", "Jito", "Anchor"];
  return (
    <section className="section" id="built-on">
      <div className="container">
        <div className="section-head" style={{marginBottom: 40}}>
          <span className="eyebrow"><span className="dot"/>Built on</span>
          <h2>Standing on Solana's shoulders.</h2>
        </div>
        <div className="built-on">
          {logos.map(l => (
            <div className="logo-tile" key={l}>
              <div className="ph"/>
              <div className="name">{l}</div>
            </div>
          ))}
        </div>
        <p style={{marginTop: 20, color:'var(--fg-dim)', fontFamily:'var(--font-mono)', fontSize: 11, letterSpacing:'0.04em'}}>
          Placeholder wordmarks. Production build swaps in real brand marks with permission.
        </p>
      </div>
    </section>
  );
}

function FAQSection() {
  const items = [
    { q: "Is FlowBack safe to use?",
      a: "Yes. You sign the exact same Jupiter-routed transaction you would sign going direct. FlowBack never custodies your funds. The rebate program is an on-chain Anchor program — audited, verifiable, immutable once deployed. If our relayer goes down, your wallet falls back to a normal Jupiter submission." },
    { q: "What if no searcher bids on my swap?",
      a: "Your swap lands exactly as it would have on Jupiter, with jitodontfront still included for sandwich protection. No bid means no rebate, but no penalty either — you never pay anything for using FlowBack." },
    { q: "Can the auction fail and cost me execution?",
      a: "No. The auction runs in parallel with transaction preparation. If it times out (200ms hard cap), the bundle ships without a backrun. The user-facing path is identical either way." },
    { q: "Is my swap output ever worse than going to Jupiter directly?",
      a: "No. We use Jupiter v6 routing unchanged. The cashback is pure upside on top of the same execution quality you'd get from the Jupiter frontend. Same input, same output, plus a rebate." },
    { q: "When does mainnet launch?",
      a: "Devnet is live for whitelisted searchers. Mainnet beta targets Q3 2026 with a capped TVL and transparent kill-switch. We'll open the waitlist once the audits are public." },
    { q: "Do I need to approve a new program or stake anything?",
      a: "No approvals, no staking, no token. You sign each swap the same way you do today. There is no FlowBack token — we're a protocol, funded by a small sliver (10%) of the winning bid." },
  ];

  const [open, setOpen] = React.useState(0);

  return (
    <section className="section" id="faq">
      <div className="container" style={{display:'grid', gridTemplateColumns: '1fr 2fr', gap: 64}}>
        <div className="section-head" style={{marginBottom: 0}}>
          <span className="eyebrow"><span className="dot"/>FAQ</span>
          <h2 style={{marginTop: 18}}>Answers.</h2>
          <p>For anything more technical, the docs go deeper — including the auction mechanism, the rebate program source, and the Jito bundle format.</p>
          <div style={{marginTop: 24}}><a className="btn btn-ghost btn-sm" href="#">Read the docs <Icon.Arrow/></a></div>
        </div>
        <div className="faq-list">
          {items.map((item, i) => (
            <div className="faq-item" key={i} data-open={open === i}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{item.q}</span>
                <span className="plus"/>
              </button>
              <div className="faq-a">{item.a}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          #faq .container { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}

function CTABand() {
  return (
    <section className="section" id="cta">
      <div className="container">
        <div className="cta-band">
          <div>
            <h2>Start earning back what's yours.</h2>
            <p>Devnet is live. Mainnet beta waitlist opens with the public audit.</p>
          </div>
          <div style={{display:'flex', gap: 10, flexWrap:'wrap'}}>
            <a className="btn btn-primary" aria-disabled="true" href="#">Launch App <span className="soon-tag">soon</span></a>
            <a className="btn btn-ghost" href="#">Read the docs <Icon.Arrow/></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="brand-mark"><BrandMark/></span>
            <span style={{fontWeight: 500}}>FlowBack</span>
            <span style={{color:'var(--fg-dim)', fontFamily:'var(--font-mono)', fontSize: 11, letterSpacing:'0.04em', marginLeft: 8}}>
              MEV, returned.
            </span>
          </div>
          <div className="footer-links">
            <a href="#">Docs</a>
            <a href="#">GitHub</a>
            <a href="#">X / Twitter</a>
            <a href="#">Discord</a>
            <a href="#">Security</a>
          </div>
        </div>
        <div className="footer-small">
          <span>© 2026 FlowBack Labs · Fair launch, no token, no pre-sale</span>
          <span>v0.3.0-devnet</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, {
  ProblemSection, HowItWorksSection, SearchersSection,
  ComparisonSection, BuiltOnSection, FAQSection,
  CTABand, Footer, useCountUp,
});
