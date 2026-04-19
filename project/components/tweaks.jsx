// Tweaks panel — theme + grain + hero variant
function TweaksPanel({ state, setState, visible, onClose }) {
  const update = (patch) => {
    const next = { ...state, ...patch };
    setState(next);
    try {
      window.parent.postMessage({ type: '__edit_mode_set_keys', edits: patch }, '*');
    } catch {}
  };

  return (
    <div className="tweaks" data-open={visible}>
      <h5>
        <span>Tweaks</span>
        <button onClick={onClose} title="Close">×</button>
      </h5>
      <div className="row">
        <label>Theme</label>
        <div className="seg">
          <button aria-pressed={state.theme === 'dark'} onClick={() => update({ theme: 'dark' })}>Dark</button>
          <button aria-pressed={state.theme === 'light'} onClick={() => update({ theme: 'light' })}>Light</button>
        </div>
      </div>
      <div className="row">
        <label>Hero variant</label>
        <div className="seg">
          <button aria-pressed={state.heroVariant === 'A'} onClick={() => update({ heroVariant: 'A' })}>Orbit</button>
          <button aria-pressed={state.heroVariant === 'B'} onClick={() => update({ heroVariant: 'B' })}>Pipeline</button>
        </div>
      </div>
      <div className="row">
        <label>Grain</label>
        <input
          type="range" min="0" max="0.16" step="0.01"
          value={state.grain}
          onChange={(e) => update({ grain: parseFloat(e.target.value) })}
        />
      </div>
      <div style={{paddingTop: 10, borderTop: '1px solid var(--line)', marginTop: 4, fontFamily:'var(--font-mono)', fontSize: 10.5, color:'var(--fg-dim)', letterSpacing:'0.04em'}}>
        Toggle via top-bar "Tweaks" or press <b>T</b>.
      </div>
    </div>
  );
}

window.TweaksPanel = TweaksPanel;
