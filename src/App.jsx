import { useCallback, useEffect, useRef, useState } from 'react';
import SkullView from './SkullView.jsx';
import Docs from './Docs.jsx';
import { FACE, ORDER, TIERS } from './face.js';
import { PAGE, SKULL_LINKS } from './docs.js';
import LineSidebar from './components/reactbits/LineSidebar/LineSidebar.jsx';
import GradientWaves from './components/reactbits/GradientWaves/GradientWaves.jsx';

const TIER_KEYS = ['works', 'limited', 'skip'];
const SIDEBAR = { accentColor: '#ffffff', textColor: '#8f9196', markerColor: '#3b3c40', showIndex: false, fontSize: .95, itemGap: 13, markerLength: 22, markerGap: 10, maxShift: 10, proximityRadius: 60 };
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// The address after # decides what is on screen. Docs come first:
//   '#/docs/<page>' is a docs page, '#/skull' is the 3D skull, '#/skull/<part>' opens one part of it.
const readRoute = () => {
  const skull = /^#\/skull(?:\/([\w-]+))?/.exec(location.hash);
  if (skull) return { view: 'skull', part: FACE[skull[1]] ? skull[1] : null };
  const docs = /^#\/docs\/([\w-]+)/.exec(location.hash);
  return { view: 'docs', page: docs ? docs[1] : 'overview' };
};

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [shown, setShown] = useState(ORDER[0]);   // what the info column displays; kept while it closes
  const [listHover, setListHover] = useState(null);
  const [touched, setTouched] = useState(false);
  const [opened, setOpened] = useState(route.view === 'skull');   // load the 3D skull only once it is first opened
  const lastPage = useRef('overview');
  const skull = route.view === 'skull', selected = skull ? route.part : null;
  if (!skull) lastPage.current = route.page;

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => { if (skull) setOpened(true); }, [skull]);
  useEffect(() => { if (selected) setShown(selected); }, [selected]);
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape' && selected) location.hash = '#/skull'; };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [selected]);

  const select = useCallback(key => { location.hash = '#/skull/' + key; }, []);
  const interact = useCallback(() => setTouched(true), []);
  // which list row the pointer is over, so the matching bone lights up on the skull
  const railHover = e => {
    const li = e.target.closest('.line-sidebar__item');
    setListHover(li ? ORDER[[...li.parentNode.children].indexOf(li)] : null);
  };
  const part = FACE[shown];
  // docs pages tied to this bone that carry numbers
  const measures = SKULL_LINKS[shown].map(id => PAGE[id]).filter(p => p && (p.typical || p.forum));

  return (
    <div className={'app ' + route.view + (selected ? ' has-info' : '')}>
      <div id="waves" aria-hidden="true">
        <GradientWaves horizonColor="#222326" waveColor="#2f3034" crestColor="#46484d" backgroundColor="#1a1b1d" opacity={.5} brightness={.85}
          speed={.12} grain={.08} quality="low" intro={false} mouseInteraction={false} swellOnClick={false} paused={still} dpr={1} />
      </div>

      {opened && <SkullView selected={selected} listHover={listHover} onSelect={select} onInteract={interact} />}

      {skull ? (
        <>
          <a id="back" href={'#/docs/' + lastPage.current}>Back to docs</a>
          <div id="rail" onPointerOver={railHover} onPointerLeave={() => setListHover(null)}>
            <LineSidebar key={selected || 'none'} {...SIDEBAR}
              items={ORDER.map(k => FACE[k].name)} defaultActive={selected ? ORDER.indexOf(selected) : null} onItemClick={i => select(ORDER[i])} />
          </div>
          <aside id="info" aria-label="About the selected bone" aria-hidden={!selected}>
            <a className="x" href="#/skull">Close</a>
            <h2>{part.name}</h2>
            <p className="latin">{part.latin}</p>
            <p>{part.blurb}</p>
            <ul>{part.looks.map(line => <li key={line}>{line}</li>)}</ul>
            {measures.length > 0 && (
              <section>
                <h3>Numbers</h3>
                <table>
                  <thead><tr><th>Measure</th><th>Typical</th><th>Forum</th></tr></thead>
                  <tbody>{measures.map(p => <tr key={p.id}><th scope="row"><a href={'#/docs/' + p.id}>{p.title}</a></th><td>{p.typical || 'n/a'}</td><td>{p.forum || 'n/a'}</td></tr>)}</tbody>
                </table>
              </section>
            )}
            {TIER_KEYS.map(t => (
              <section key={t}>
                <h3>{TIERS[t].label}</h3>
                <dl>{part[t].map(([title, why]) => <div key={title}><dt>{title}</dt><dd>{why}</dd></div>)}</dl>
              </section>
            ))}
            <section>
              <h3>Docs</h3>
              <p className="links">{SKULL_LINKS[shown].map(id => <a key={id} href={'#/docs/' + id}>{PAGE[id].title}</a>)}</p>
            </section>
          </aside>
          <p id="hint" className={touched ? 'gone' : ''}>Drag to turn. Scroll to zoom. Click a bone.</p>
          <p id="credit">Skull: BodyParts3D, © The Database Center for Life Science, CC BY 4.0.</p>
        </>
      ) : <Docs pageId={route.page} />}
    </div>
  );
}
