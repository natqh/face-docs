import { useEffect, useMemo, useState } from 'react';
import { SPLITS, DAY_NAMES, SESSIONS, WEEKLY, buildDay, parseTime, fmt } from './planner.js';
import { PAGE } from './docs.js';

const KEY = 'face-docs-planner';
const DEFAULTS = { wake: '7:00 am', age: '25', hours: '8', split: 'ul-4', trainWhen: 'evening', h24: false, day: 0 };

const load = () => {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return DEFAULTS; }
};

export default function Planner({ onOpen }) {
  const [s, setS] = useState(load);
  const set = k => e => setS(v => ({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage off */ } }, [s]);

  const wake = parseTime(s.wake);
  const age = parseInt(s.age, 10) || 25;
  const hours = parseFloat(s.hours) || 8;
  const week = SPLITS[s.split].days;
  const day = Number(s.day);
  const train = week[day];

  const blocks = useMemo(
    () => (wake == null ? [] : buildDay({ wake, train, age, hours, trainWhen: s.trainWhen, h24: s.h24 })),
    [wake, train, age, hours, s.trainWhen, s.h24]
  );
  const bed = wake == null ? null : wake - hours * 60;

  return (
    <div className="planner">
      <div className="controls">
        <label>Wake up<input type="text" value={s.wake} onChange={set('wake')} placeholder="7:00 am" /></label>
        <label>Sleep hours<input type="number" step="0.5" min="6" max="11" value={s.hours} onChange={set('hours')} /></label>
        <label>Age<input type="number" min="12" max="99" value={s.age} onChange={set('age')} /></label>
        <label>Training split
          <select value={s.split} onChange={set('split')}>
            {Object.entries(SPLITS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </label>
        <label>Train when
          <select value={s.trainWhen} onChange={set('trainWhen')}>
            <option value="morning">Morning</option>
            <option value="evening">Afternoon or evening</option>
          </select>
        </label>
        <label className="check"><input type="checkbox" checked={!!s.h24} onChange={set('h24')} /> 24-hour clock</label>
      </div>

      {wake == null ? (
        <p className="warn">Enter a wake time like 7:00 am or 07:00.</p>
      ) : (
        <>
          <p className="note">
            Bed at <b>{fmt(bed, s.h24)}</b>, up at <b>{fmt(wake, s.h24)}</b>, {hours} hours.
            {age < 18 && ' Under 18: 8 to 10 hours, and do not run a large calorie deficit while you are still growing.'}
          </p>

          <div className="week" role="tablist" aria-label="Day of the week">
            {DAY_NAMES.map((n, i) => (
              <button key={n} type="button" role="tab" aria-selected={i === day}
                className={week[i] === 'Rest' ? 'rest' : ''} onClick={() => setS(v => ({ ...v, day: i }))}>
                <span>{n.slice(0, 3)}</span><b>{week[i]}</b>
              </button>
            ))}
          </div>

          <ol className="timeline">
            {blocks.map(bl => (
              <li key={bl.title + bl.time}>
                <time>{bl.t}</time>
                <div>
                  <b>{bl.title}</b>
                  <p>{bl.detail}</p>
                  {PAGE[bl.page] && <a href={'#/docs/' + bl.page}>{PAGE[bl.page].title}</a>}
                </div>
              </li>
            ))}
          </ol>

          <h2>Not on a clock</h2>
          <table>
            <tbody>
              {WEEKLY.map(([when, what, page]) => (
                <tr key={when}><th scope="row">{when}</th><td>{what} {PAGE[page] && <a href={'#/docs/' + page}>{PAGE[page].title}</a>}</td></tr>
              ))}
            </tbody>
          </table>

          <p className="foot">
            This is a template built from the timing rules on the habit pages, not a prescription. Shift any block to fit your life:
            consistency matters more than the exact minute. Nothing here involves drugs, and nothing replaces a doctor.
          </p>
        </>
      )}
    </div>
  );
}
