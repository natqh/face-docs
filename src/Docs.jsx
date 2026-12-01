import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { CATS, GROUPS, PAGES, PAGE, IMAGES, SAFE_NOTE } from './docs.js';
import { HOWTO } from './docs-howto.js';
import { FACE } from './face.js';
import CountUp from './components/reactbits/CountUp/CountUp.jsx';
import Planner from './Planner.jsx';
import BranchedMenu from './components/reactbits/BranchedMenu/BranchedMenu.jsx';
import Dock from './components/reactbits/Dock/Dock.jsx';
import 'ninja-keys';
import { Search } from 'lucide-react';


const href = id => '#/docs/' + id;
const CAT_LABEL = Object.fromEntries(CATS);

// [[page-id]] and [[page-id|text]] inside a line of text
function inline(text) {
  return text.split(/(\[\[[^\]]+\]\])/g).map((bit, i) => {
    if (!bit.startsWith('[[')) return bit;
    const [id, label] = bit.slice(2, -2).split('|');
    return PAGE[id] ? <a key={i} href={href(id)}>{label || PAGE[id].title}</a> : (label || id);
  });
}
const List = ({ items }) => <ul>{items.map(t => <li key={t}>{inline(t)}</li>)}</ul>;
const Table = ({ rows, head }) => (
  <table>
    {head && <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>}
    <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => j ? <td key={j}>{inline(c)}</td> : <th key={j} scope="row">{inline(c)}</th>)}</tr>)}</tbody>
  </table>
);

/**
 * A heading that opens. Long pages became a wall of prose, so the explanations
 * fold away and the headings act as the outline of the page.
 */
function Fold({ id, head, kind, open, onToggle, children }) {
  return (
    <section className={'fold' + (open ? ' open' : '') + (kind ? ' k-' + kind : '')} id={id}>
      <h2>
        <button type="button" aria-expanded={open} onClick={onToggle}>
          <span>{head}</span>
          {kind === 'how' && <em>Step by step</em>}
          {kind === 'ref' && <em>Movement</em>}
          <i className="caret" aria-hidden="true" />
        </button>
      </h2>
      {open && <div className="fold-body">{children}</div>}
    </section>
  );
}

const Steps = ({ items }) => <ol className="steps">{items.map((t, i) => <li key={i}>{inline(t)}</li>)}</ol>;

// The movement glossary: four fixed questions in the same order the planner asks them.
// Not a numbered list, because these are not steps you work through.
const WHAT_LABELS = ['What it is', 'What you need', 'If you cannot do it', 'Where to start'];
const Facts = ({ items }) => (
  <dl className="what">
    {items.map((t, i) => <Fragment key={i}><dt>{WHAT_LABELS[i]}</dt><dd>{inline(t)}</dd></Fragment>)}
  </dl>
);

// the overview page: every measure in one table, grouped by section
function Sheet() {
  return (
    <table className="sheet">
      <thead><tr><th>Measure</th><th>Typical</th><th>Forum</th></tr></thead>
      {CATS.map(([cat, label]) => {
        const rows = PAGES.filter(p => p.cat === cat && (p.typical || p.forum));
        return rows.length ? (
          <tbody key={cat}>
            <tr className="group"><th colSpan="3">{label}</th></tr>
            {rows.map(p => <tr key={p.id}><th scope="row"><a href={href(p.id)}>{p.title}</a></th><td>{p.typical || 'n/a'}</td><td>{p.forum || 'n/a'}</td></tr>)}
          </tbody>
        ) : null;
      })}
    </table>
  );
}

const BANDS = [[18.5, 'Underweight'], [25, 'Healthy weight'], [30, 'Overweight'], [Infinity, 'Obese']];
function Bmi() {
  const [units, setUnits] = useState('metric');
  const [v, setV] = useState({ cm: '175', kg: '70', ft: '5', in: '9', lb: '154' });
  const prev = useRef(0);
  const set = k => e => setV(s => ({ ...s, [k]: e.target.value }));
  const n = k => parseFloat(v[k]);
  const h = units === 'metric' ? n('cm') / 100 : ((n('ft') || 0) * 12 + (n('in') || 0)) * .0254;
  const w = units === 'metric' ? n('kg') : n('lb') * .45359237;
  const ok = h > .5 && h < 2.8 && w > 10 && w < 400;
  const bmi = ok ? Math.round(w / (h * h) * 10) / 10 : null;
  const from = prev.current;
  useEffect(() => { if (bmi != null) prev.current = bmi; }, [bmi]);
  const lo = 18.5 * h * h, hi = 24.9 * h * h, lb = kg => (kg / .45359237).toFixed(0);
  return (
    <div className="bmi">
      <div className="units" role="group" aria-label="Units">
        {['metric', 'imperial'].map(u => <button key={u} type="button" aria-pressed={units === u} onClick={() => setUnits(u)}>{u === 'metric' ? 'Metric' : 'Imperial'}</button>)}
      </div>
      {units === 'metric' ? (
        <div className="fields">
          <label>Height (cm)<input type="number" inputMode="decimal" value={v.cm} onChange={set('cm')} /></label>
          <label>Weight (kg)<input type="number" inputMode="decimal" value={v.kg} onChange={set('kg')} /></label>
        </div>
      ) : (
        <div className="fields">
          <label>Feet<input type="number" inputMode="numeric" value={v.ft} onChange={set('ft')} /></label>
          <label>Inches<input type="number" inputMode="decimal" value={v.in} onChange={set('in')} /></label>
          <label>Weight (lb)<input type="number" inputMode="decimal" value={v.lb} onChange={set('lb')} /></label>
        </div>
      )}
      <p className="result">
        <output>{ok ? <CountUp key={bmi} from={from} to={bmi} decimals={1} duration={.4} trigger="load" /> : 'n/a'}</output>
        <span>{ok ? BANDS.find(b => bmi < b[0])[1] : 'Enter your height and weight.'}</span>
      </p>
      <div className="scale" aria-hidden="true">
        <div className="bar"><i style={{ width: '14%' }} /><i style={{ width: '26%' }} /><i style={{ width: '20%' }} /><i style={{ width: '40%' }} /></div>
        {ok && <b style={{ left: Math.min(100, Math.max(0, (bmi - 15) / 25 * 100)) + '%' }} />}
        <div className="ticks"><span style={{ left: '14%' }}>18.5</span><span style={{ left: '40%' }}>25</span><span style={{ left: '60%' }}>30</span></div>
      </div>
      {ok && <p>Healthy range for your height: {units === 'metric' ? `${lo.toFixed(0)} to ${hi.toFixed(0)} kg` : `${lb(lo)} to ${lb(hi)} lb`}.</p>}
    </div>
  );
}


// Search: the ninja-keys command palette, fed with every page. Opens with / or Ctrl+K, or from the dock.
function Palette({ api }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.data = PAGES.map(p => ({
      id: p.id, title: p.title, section: CAT_LABEL[p.cat],
      // index everything on the page, so a compound named only inside a table is still findable
      keywords: [p.what, p.typical, p.forum, p.how, ...(p.rows || []).flat(), ...(p.works || []).flat(),
        ...(p.safe || []).flat(), ...(p.points || []), ...(p.risks || []), ...(p.skip || []),
        ...(p.looks || []), ...(p.more || []).flat(), ...(HOWTO[p.id] || []).flat(2)]
        .filter(x => typeof x === 'string').join(' ').replace(/\[\[([\w-]+)(?:\|([^\]]*))?\]\]/g, '$2'),
      handler: () => { location.hash = href(p.id); }
    }));
    api.current = ref.current;
  }, [api]);
  return <ninja-keys ref={ref} className="dark" placeholder="Search the docs" hideBreadcrumbs noAutoLoadMdIcons openHotkey="cmd+k,ctrl+k,/" />;
}

// sidebar: categories gathered under group headings. Pages are numbered by category, counted across the whole menu.
const SECTIONS = CATS.map(([cat, label]) => ({ cat, label, pages: PAGES.filter(p => p.cat === cat) })).filter(s => s.pages.length).map((s, i) => ({
  cat: s.cat, value: s.cat, label: s.label,
  children: s.pages.map((p, k) => ({ value: p.id, label: <>{p.title}<span className="num">{i + 1}.{k + 1}</span></> }))
}));
const MENU = GROUPS.map(([title, cats]) => ({ title, items: SECTIONS.filter(s => cats.includes(s.cat)) })).filter(g => g.items.length);
const DOCK_LOOK = {
  '--dock-panel': 'rgba(32, 33, 36, 0.72)', '--dock-tile': 'linear-gradient(180deg, #36373c 0%, #27282c 100%)',
  '--dock-label': '#0f1011', '--dock-label-ink': '#e7e7e8', '--dock-ink': '#e7e7e8'
};

export default function Docs({ pageId }) {
  const page = PAGE[pageId] || PAGES[0];
  const [menu, setMenu] = useState(false);
  const mainRef = useRef(null), palette = useRef(null);
  useEffect(() => { if (mainRef.current) mainRef.current.scrollTop = 0; setMenu(false); }, [page.id]);

  const dock = useMemo(() => [
    { label: '3D skull', icon: <img src="skull.png" alt="" />, onClick: () => { location.hash = '#/skull'; } },
    { label: 'Search', icon: <Search strokeWidth={1.8} />, onClick: () => palette.current?.open() }
  ], []);
  const index = PAGES.indexOf(page), prev = PAGES[index - 1], next = PAGES[index + 1];
  const img = page.img && IMAGES[page.img];
  const nums = [page.typical && ['Typical', page.typical], page.forum && ['Forum', page.forum], page.how && ['Measure', page.how]].filter(Boolean);

  // Every foldable section on this page, in render order.
  const how = HOWTO[page.id] || [];
  const folds = useMemo(() => [
    ...(page.more || []).map(([head, text], i) => ({ key: 'm' + i, head, kind: 'why', text })),
    ...how.map(([head, steps, kind], i) => ({ key: 'h' + i, head, kind: kind || 'how', steps }))
  ], [page.id]);
  // The first explanation is open so the page never starts as a list of closed headings.
  const start = useMemo(() => Object.fromEntries(folds.map((f, i) => [f.key, f.kind === 'how' || i === 0])), [folds]);
  const [open, setOpen] = useState(start);
  useEffect(() => { setOpen(start); }, [start]);
  const allOpen = folds.length > 0 && folds.every(f => open[f.key]);
  const anchors = [
    ...folds.map(f => [f.key, f.head]),
    page.risks && ['risks', 'Risks'], page.skip && ['skip', 'Disputed or risky'],
    page.safe && ['safe', 'How to do it safely']
  ].filter(Boolean);
  const jump = key => () => {
    setOpen(o => ({ ...o, [key]: true }));
    requestAnimationFrame(() => document.getElementById(key)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  return (
    <div id="docs" className={menu ? 'menu-open' : ''}>
      <button className="menu-btn" type="button" aria-expanded={menu} onClick={() => setMenu(m => !m)}>Pages</button>
      <div className="side">
        {MENU.map(group => (
          <section key={group.title} className="group" aria-label={group.title}>
            <BranchedMenu items={group.items} defaultOpen={group.items.findIndex(s => s.children.some(k => k.value === page.id))} defaultActive={page.id}
              onSelect={id => { location.hash = href(id); }} width={222} rowHeight={30} indent={30} trunk={10} radius={8} fontSize={13}
              color="#c3c4c8" accentColor="#ffffff" lineColor="#3a3b40" />
          </section>
        ))}
      </div>

      <main ref={mainRef}>
        <article key={page.id}>
          <p className="crumb">{CAT_LABEL[page.cat]}</p>
          <h1>{page.title}</h1>
          <div className={img ? 'lead has-img' : 'lead'}>
            <div>
              <p className="what">{inline(page.what)}</p>
              {nums.length > 0 && <Table rows={nums} />}
            </div>
            {img && (
              <figure>
                <img src={img.src} alt={img.alt} loading="lazy" />
                <figcaption>{img.note} <a href={img.page} target="_blank" rel="noopener">Photo: {img.by}</a></figcaption>
              </figure>
            )}
          </div>
          {page.tool === 'bmi' && <Bmi />}
          {page.tool === 'planner' && <Planner />}
          {page.rows && <Table rows={page.rows} head={page.head} />}
          {page.works && <><h2>What works</h2><Table rows={page.works} /></>}
          {page.points && <List items={page.points} />}
          {page.sheet && <Sheet />}

          {/* what is on this page, so a long one can be skimmed before it is read */}
          {anchors.length > 2 && (
            <nav className="toc" aria-label="On this page">
              <ul>{anchors.map(([k, label]) => (
                <li key={k}><button type="button" onClick={jump(k)}>{label}</button></li>
              ))}</ul>
              {folds.length > 1 && (
                <button type="button" onClick={() => setOpen(allOpen ? {} : Object.fromEntries(folds.map(f => [f.key, true])))}>
                  {allOpen ? 'Close all' : 'Open all'}
                </button>
              )}
            </nav>
          )}

          {/* explanation first, then how to do it, then risks and the safety table */}
          {folds.map(f => (
            <Fold key={f.key} id={f.key} head={f.head} kind={f.kind} open={!!open[f.key]}
              onToggle={() => setOpen(o => ({ ...o, [f.key]: !o[f.key] }))}>
              {f.text ? <p>{inline(f.text)}</p> : f.kind === 'ref' ? <Facts items={f.steps} /> : <Steps items={f.steps} />}
            </Fold>
          ))}
          {page.risks && <><h2 id="risks">Risks</h2><List items={page.risks} /></>}
          {page.skip && <><h2 id="skip">Disputed or risky</h2><List items={page.skip} /></>}
          {page.safe && <><h2 id="safe">How to do it safely</h2><p className="note">{SAFE_NOTE}</p><Table rows={page.safe} /></>}
          {page.skull && <p><a href={'#/skull/' + page.skull}>See the {FACE[page.skull].name.toLowerCase()} on the 3D skull</a></p>}
          <p className="pager">
            {prev ? <a href={href(prev.id)}>Previous: {prev.title}</a> : <span />}
            {next ? <a href={href(next.id)}>Next: {next.title}</a> : <span />}
          </p>
        </article>
      </main>

      <div className="dockwrap">
        <Dock items={dock} baseItemSize={42} magnification={58} panelHeight={56} gap={8} showIndicators={false} accentColor="#ffffff" style={DOCK_LOOK} />
      </div>
      <Palette api={palette} />
    </div>
  );
}
