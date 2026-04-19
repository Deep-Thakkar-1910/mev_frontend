// App — nav + hero + sections + theme state + tweak wiring

function Nav({ onToggleTheme, theme, onOpenTweaks }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  React.useEffect(() => {
    const onResize = () => { if (window.innerWidth > 760) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  const close = () => setMenuOpen(false);
  return (
    <nav className="nav" data-scrolled={scrolled}>
      <div className="nav-inner" style={{ fontFamily: "Geist" }}>
        <a href="#" className="brand">
          <span className="brand-mark"><BrandMark /></span>
          <span>FlowBack</span>
        </a>
        <div className="nav-links">
          <a href="#how">How it works</a>
          <a href="#searchers">Searchers</a>
          <a href="#compare">Compare</a>
          <a href="#faq">FAQ</a>
          <a href="#">Docs</a>
        </div>
        <div className="nav-right">
          <button className="theme-toggle" onClick={onToggleTheme} title="Toggle theme">
            {theme === 'dark' ? <Icon.Sun /> : <Icon.Moon />}
          </button>
          <a className="btn btn-primary btn-sm launch-full" aria-disabled="true" href="#">
            Launch App <span className="soon-tag">soon</span>
          </a>
          <button
            className="nav-burger"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(o => !o)}
          >
            <span/><span/><span/>
          </button>
        </div>
        <div className="nav-drawer" data-open={menuOpen}>
          <a href="#how" onClick={close}>How it works</a>
          <a href="#searchers" onClick={close}>Searchers</a>
          <a href="#compare" onClick={close}>Compare</a>
          <a href="#faq" onClick={close}>FAQ</a>
          <a href="#" onClick={close}>Docs</a>
          <a className="btn btn-primary btn-sm" aria-disabled="true" href="#">
            Launch App <span className="soon-tag">soon</span>
          </a>
        </div>
      </div>
    </nav>);

}

function Hero({ variant }) {
  const ref = React.useRef(null);
  const seen = useInView(ref);

  // Live-ish returned lamports counter for hero stat
  const [counter, setCounter] = React.useState(128_471_284);
  React.useEffect(() => {
    const id = setInterval(() => {
      setCounter((c) => c + Math.floor(Math.random() * 4800 + 1200));
    }, 1100);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero">
      <div className="hero-grid" />
      <div className="hero-bg" />
      <div className="container">
        <div className="hero-inner">
          <div className="hero-copy reveal" ref={ref} style={{ opacity: seen ? 1 : 0, transform: seen ? 'none' : 'translateY(12px)' }}>
            <span className="eyebrow"><span className="dot" />v0.3 · Solana devnet</span>
            <h1>MEV belongs to <span className="accent">the trader</span>, not the bot.</h1>
            <p className="sub">
              FlowBack runs a 200 ms sealed-bid auction before every swap lands on Solana.
              Searchers compete to backrun you; <b>90% of the winning bid is rebated as SOL</b>
              in the same block — same Jupiter-routed output, plus cashback.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary" aria-disabled="true" href="#">
                Launch App <Icon.Arrow /> <span className="soon-tag">soon</span>
              </a>
              <a className="btn btn-ghost" href="#">Read the docs</a>
            </div>
            <div className="hero-meta">
              <div>
                <div className="stat-label">Lamports returned · all time</div>
                <div className="stat-value">{counter.toLocaleString()}<span className="unit">lamports</span></div>
              </div>
              <div>
                <div className="stat-label">Auction window</div>
                <div className="stat-value">200<span className="unit">ms</span></div>
              </div>
              <div>
                <div className="stat-label">Rebate share</div>
                <div className="stat-value">90<span className="unit">%</span></div>
              </div>
            </div>
          </div>
          <div>
            <HeroDiagram variant={variant} />
          </div>
        </div>
      </div>
    </section>);

}

function App() {
  const [tweaks, setTweaks] = React.useState(window.__TWEAKS);
  const [tweaksOpen, setTweaksOpen] = React.useState(false);
  const [editAvailable, setEditAvailable] = React.useState(false);

  // Apply theme + grain via data-attr / CSS variable
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', tweaks.theme);
    document.documentElement.style.setProperty('--grain-opacity', String(tweaks.grain));
  }, [tweaks.theme, tweaks.grain]);

  // Edit mode protocol — register listener FIRST, then announce
  React.useEffect(() => {
    const onMsg = (e) => {
      const d = e.data || {};
      if (d.type === '__activate_edit_mode') setTweaksOpen(true);
      if (d.type === '__deactivate_edit_mode') setTweaksOpen(false);
    };
    window.addEventListener('message', onMsg);
    try {
      window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    } catch {}
    return () => window.removeEventListener('message', onMsg);
  }, []);

  // Keyboard shortcut: T toggles tweaks
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 't' || e.key === 'T') setTweaksOpen((x) => !x);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleTheme = () => {
    const next = tweaks.theme === 'dark' ? 'light' : 'dark';
    setTweaks((s) => ({ ...s, theme: next }));
    try {window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { theme: next } }, '*');} catch {}
  };

  return (
    <>
      <Nav onToggleTheme={toggleTheme} theme={tweaks.theme} />
      <main>
        <Hero variant={tweaks.heroVariant} />
        <ProblemSection />
        <HowItWorksSection />
        <SearchersSection />
        <ComparisonSection />
        <BuiltOnSection />
        <FAQSection />
        <CTABand />
      </main>
      <Footer />
      <TweaksPanel
        state={tweaks}
        setState={setTweaks}
        visible={tweaksOpen}
        onClose={() => setTweaksOpen(false)} />
      
    </>);

}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);