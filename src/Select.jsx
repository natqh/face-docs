import { useEffect, useId, useRef, useState } from 'react';

/** A dropdown styled like the rest of the site, with keyboard support. options: [value, label][] */
export default function Select({ value, options, onChange, label, wide }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() => Math.max(0, options.findIndex(o => o[0] === value)));
  const root = useRef(null), listRef = useRef(null);
  const id = useId();
  const current = options.find(o => o[0] === value);

  useEffect(() => {
    if (!open) return;
    const away = e => { if (!root.current.contains(e.target)) setOpen(false); };
    addEventListener('pointerdown', away);
    return () => removeEventListener('pointerdown', away);
  }, [open]);
  useEffect(() => {
    if (open) {
      setActive(Math.max(0, options.findIndex(o => o[0] === value)));
      requestAnimationFrame(() => listRef.current?.focus());
    }
  }, [open, value, options]);

  const pick = v => { onChange(v); setOpen(false); };
  const onKey = e => {
    if (e.key === 'Escape') { setOpen(false); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(i => Math.min(i + 1, options.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(i => Math.max(i - 1, 0)); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
    else if (e.key === 'End') { e.preventDefault(); setActive(options.length - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(options[active][0]); }
  };

  return (
    <div className={'sel' + (wide ? ' wide' : '') + (open ? ' open' : '')} ref={root}>
      <button type="button" id={id} aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(o => !o)}
        onKeyDown={e => { if (e.key === 'ArrowDown' && !open) { e.preventDefault(); setOpen(true); } }}>
        <span>{current ? current[1] : '—'}</span>
        <svg viewBox="0 0 10 10" width="9" height="9" aria-hidden="true"><path d="M2 3.5 L5 6.5 L8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <ul className="sel-menu" role="listbox" aria-label={label} tabIndex={-1} ref={listRef} onKeyDown={onKey}>
          {options.map(([v, l], i) => (
            <li key={v} role="option" aria-selected={v === value} className={(i === active ? 'on ' : '') + (v === value ? 'picked' : '')}
              onPointerEnter={() => setActive(i)} onClick={() => pick(v)}>
              {l}
              {v === value && <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2.5 6.5 L5 9 L9.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
