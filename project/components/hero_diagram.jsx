// HeroDiagram — animated swap flow with two variants
// A: horizontal (default, with orbit-auction centerpiece)
// B: vertical stacked

const useInView = (ref, opts = {}) => {
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    if (!ref.current || seen) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setSeen(true); });
    }, { threshold: 0.25, ...opts });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, seen]);
  return seen;
};

const useTick = (active, intervalMs = 50) => {
  const [t, setT] = React.useState(0);
  React.useEffect(() => {
    if (!active) return;
    const start = performance.now();
    let raf;
    const loop = (now) => {
      setT((now - start) / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active]);
  return t;
};

function HeroDiagram({ variant = "A" }) {
  const wrapRef = React.useRef(null);
  const inView = useInView(wrapRef);
  const t = useTick(inView);

  // Cycle over 4s: user -> auction -> bundle -> cashback
  const cycle = 4.2;
  const phase = (t % cycle) / cycle; // 0..1

  // Packet travels along the path 0..1
  // user(0..0.28) -> auction(0.28..0.55) -> bundle(0.55..0.75) -> cashback(0.75..1)
  const packet = phase;

  // Cashback counter ticks up per cycle
  const cycleCount = Math.floor(t / cycle);
  const baseLamports = 12470000 + cycleCount * 2310 + Math.floor((phase > 0.9 ? (phase - 0.9) * 10 : 0) * 487);
  const display = inView ? baseLamports : 12470000;

  if (variant === "B") {
    return <DiagramB wrapRef={wrapRef} phase={phase} inView={inView} display={display} />;
  }
  return <DiagramA wrapRef={wrapRef} phase={phase} inView={inView} display={display} t={t} />;
}

// ─────────────────────────────────────────────────────────────────
// Variant A — square canvas with nodes in diamond layout
// ─────────────────────────────────────────────────────────────────
function DiagramA({ wrapRef, phase, inView, display, t }) {
  // Layout on a 400x400 viewBox
  const W = 400, H = 400;
  const nodes = {
    user:     { x: 60,  y: 210, label: "USER",     sub: "wallet" },
    auction:  { x: 200, y: 120, label: "AUCTION",  sub: "200ms sealed bid" },
    bundle:   { x: 340, y: 210, label: "BUNDLE",   sub: "jitodontfront" },
    cashback: { x: 200, y: 310, label: "CASHBACK", sub: "90% of backrun" },
  };
  // Path segments (0..1 along full loop)
  const segs = [
    { a: "user", b: "auction",  from: 0.0,  to: 0.28 },
    { a: "auction", b: "bundle", from: 0.28, to: 0.55 },
    { a: "bundle", b: "cashback", from: 0.55, to: 0.75 },
    { a: "cashback", b: "user",   from: 0.75, to: 1.0, returning: true },
  ];

  // Which node is "active"
  const activeNode =
    phase < 0.28 ? "user" :
    phase < 0.55 ? "auction" :
    phase < 0.75 ? "bundle" : "cashback";

  // Packet position
  const seg = segs.find(s => phase >= s.from && phase <= s.to) || segs[0];
  const segT = (phase - seg.from) / (seg.to - seg.from);
  const a = nodes[seg.a], b = nodes[seg.b];
  const pkt = {
    x: a.x + (b.x - a.x) * segT,
    y: a.y + (b.y - a.y) * segT,
  };

  // Bid-dot orbit around auction during 0.28..0.55
  const auctionActive = phase >= 0.25 && phase <= 0.58;
  const orbitPhase = ((t * 1.8) % 1);

  return (
    <div className="diagram-frame reveal" ref={wrapRef} style={{opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(12px)'}}>
      <div className="hdr">
        <span>flowback / live</span>
        <span className="live">streaming</span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{display:'block'}}>
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.7"/>
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0"/>
          </radialGradient>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2"/>
          </filter>
        </defs>

        {/* background grid dots */}
        <g opacity="0.35">
          {Array.from({length: 9}).map((_, r) =>
            Array.from({length: 9}).map((_, c) => (
              <circle key={`${r}-${c}`} cx={40 + c*40} cy={40 + r*40} r="0.8" fill="var(--line-strong)"/>
            ))
          )}
        </g>

        {/* Connection lines */}
        {segs.map((s, i) => {
          const na = nodes[s.a], nb = nodes[s.b];
          const traveled = phase >= s.from;
          return (
            <g key={i}>
              <line x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
                stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="3 4"/>
              {traveled && phase <= s.to && (
                <line x1={na.x} y1={na.y} x2={pkt.x} y2={pkt.y}
                  stroke="var(--accent)" strokeWidth="1.2" opacity="0.6"/>
              )}
            </g>
          );
        })}

        {/* Auction ring when active */}
        {auctionActive && (
          <g>
            <circle cx={nodes.auction.x} cy={nodes.auction.y} r="46" fill="url(#glow)" opacity="0.5"/>
            <circle cx={nodes.auction.x} cy={nodes.auction.y} r="38" fill="none"
              stroke="var(--accent)" strokeWidth="1" opacity="0.45"
              strokeDasharray="4 6"
              style={{transformOrigin: `${nodes.auction.x}px ${nodes.auction.y}px`, transform: `rotate(${(t*60)%360}deg)`}}/>
            {/* orbiting bids */}
            {[0, 0.33, 0.66].map((o, i) => {
              const ang = (orbitPhase + o) * Math.PI * 2;
              return (
                <circle key={i} r="2.2" fill="var(--accent)"
                  cx={nodes.auction.x + Math.cos(ang) * 30}
                  cy={nodes.auction.y + Math.sin(ang) * 30}
                  opacity={0.4 + 0.6 * Math.abs(Math.cos(ang))}/>
              );
            })}
          </g>
        )}

        {/* Nodes */}
        {Object.entries(nodes).map(([k, n]) => {
          const isActive = k === activeNode;
          return (
            <g key={k}>
              <circle cx={n.x} cy={n.y} r={isActive ? 28 : 22}
                fill={isActive ? "var(--accent-soft)" : "var(--bg-elev-2)"}
                stroke={isActive ? "var(--accent)" : "var(--line-strong)"}
                strokeWidth="1"
                style={{transition: 'r .3s ease, fill .3s ease, stroke .3s ease'}}/>
              <circle cx={n.x} cy={n.y} r="3"
                fill={isActive ? "var(--accent)" : "var(--fg-dim)"}
                style={{transition: 'fill .3s ease'}}/>
              <text x={n.x} y={n.y + 45} textAnchor="middle"
                fontFamily="var(--font-mono)" fontSize="9.5" letterSpacing="1"
                fill="var(--fg)" fontWeight="500">{n.label}</text>
              <text x={n.x} y={n.y + 58} textAnchor="middle"
                fontFamily="var(--font-mono)" fontSize="8.5"
                fill="var(--fg-dim)">{n.sub}</text>
            </g>
          );
        })}

        {/* Packet */}
        <g>
          <circle cx={pkt.x} cy={pkt.y} r="8" fill="url(#glow)"/>
          <circle cx={pkt.x} cy={pkt.y} r="3" fill="var(--accent)"/>
        </g>

        {/* Cashback amount floater when returning */}
        {phase > 0.75 && (
          <g opacity={Math.min(1, (phase - 0.75) * 4)}>
            <text x={pkt.x + 14} y={pkt.y + 4}
              fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent)" fontWeight="500">
              +0.0038 SOL
            </text>
          </g>
        )}
      </svg>

      <div className="ftr">
        <span>lamports returned (session)</span>
        <span style={{color: 'var(--accent)', fontVariantNumeric:'tabular-nums'}}>
          {display.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// Variant B — vertical timeline with pulse emphasis
// ─────────────────────────────────────────────────────────────────
function DiagramB({ wrapRef, phase, inView, display }) {
  const steps = [
    { key: "sign",    label: "Intent signed",     kv: "signature/ed25519" },
    { key: "auction", label: "Auction 200ms",     kv: "bids/sealed" },
    { key: "bundle",  label: "Bundle landed",     kv: "slot +1" },
    { key: "cash",    label: "Cashback credited", kv: "+0.0038 SOL" },
  ];

  const activeIdx =
    phase < 0.25 ? 0 :
    phase < 0.55 ? 1 :
    phase < 0.78 ? 2 : 3;

  return (
    <div className="diagram-frame reveal" ref={wrapRef}
      style={{opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(12px)'}}>
      <div className="hdr">
        <span>flowback / pipeline</span>
        <span className="live">streaming</span>
      </div>

      <div style={{position:'absolute', inset:'60px 32px 56px', display:'flex', flexDirection:'column', justifyContent:'space-between'}}>
        {steps.map((s, i) => {
          const done = i < activeIdx;
          const active = i === activeIdx;
          return (
            <div key={s.key} style={{
              display:'flex', alignItems:'center', gap:16,
              padding: '14px 0',
              borderBottom: i < steps.length - 1 ? '1px dashed var(--line)' : 'none',
              position:'relative',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: active ? 'var(--accent-soft)' : done ? 'var(--accent)' : 'var(--bg-elev-2)',
                border: `1px solid ${active || done ? 'var(--accent)' : 'var(--line-strong)'}`,
                display:'grid', placeItems:'center',
                transition: 'all .3s ease',
                flexShrink: 0,
              }}>
                <div style={{
                  width: active ? 14 : 8, height: active ? 14 : 8,
                  borderRadius:'50%',
                  background: active || done ? 'var(--accent)' : 'var(--fg-dim)',
                  opacity: active ? 1 : done ? 1 : 0.6,
                  animation: active ? 'pulse 1.2s ease-in-out infinite' : 'none',
                  transition: 'all .3s ease',
                }}/>
              </div>
              <div style={{flex:1}}>
                <div style={{
                  fontFamily:'var(--font-sans)', fontSize:15, fontWeight:500,
                  color: active || done ? 'var(--fg)' : 'var(--fg-muted)',
                  transition: 'color .3s ease',
                }}>{s.label}</div>
                <div style={{fontFamily:'var(--font-mono)', fontSize:11, color:'var(--fg-dim)', marginTop: 2}}>{s.kv}</div>
              </div>
              <div style={{
                fontFamily:'var(--font-mono)', fontSize:11,
                color: active ? 'var(--accent)' : 'var(--fg-dim)',
                letterSpacing: '0.05em',
              }}>
                {done ? '✓' : active ? '···' : '—'}
              </div>
            </div>
          );
        })}
      </div>

      <div className="ftr">
        <span>lamports returned (session)</span>
        <span style={{color: 'var(--accent)', fontVariantNumeric:'tabular-nums'}}>
          {display.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

window.HeroDiagram = HeroDiagram;
window.useInView = useInView;
