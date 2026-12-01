import { useEffect, useMemo, useRef, useState } from 'react';
import { SPLITS, DAY_NAMES, ACTIVITY, GOALS, FOCUS, CONCERNS, EQUIP, TIMES, WEEKLY, buildDay, nutrition, decideGoal, parseTime, fmt } from './planner.js';
import { ALARMS } from './planner-steps.js';
import { TRAINED, bodyComp, project, milestones } from './project.js';
import { buildICS, download } from './ics.js';
import { PAGE } from './docs.js';
import Select from './Select.jsx';

const KEY = 'face-docs-planner';
const DEFAULTS = {
  wake: '7:00 am', hours: '8', age: '25', sex: 'male', units: 'metric',
  cm: '178', kg: '78', ft: '5', inch: '10', lb: '172',
  activity: 'moderate', trained: 'mid', split: 'ul-4', trainWhen: 'evening', h24: false, day: 0,
  focus: ['lean', 'skin', 'sleep'], concerns: [], equip: 'gym', mins: '60',
  busy: [{ what: 'School', from: '8:30 am', to: '3:30 pm', days: [0, 1, 2, 3, 4] }]
};
const load = () => {
  try {
    const s = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
    // Saved from an older version: the goal is derived now, and "frame" left the
    // focus list because the frame work happens in every plan.
    delete s.goal;
    s.focus = (s.focus || []).filter(k => FOCUS[k]);
    s.concerns = (s.concerns || []).filter(k => CONCERNS[k]);
    return s;
  } catch { return DEFAULTS; }
};
const opts = obj => Object.entries(obj).map(([k, v]) => [k, v.label]);
// The day tab and the open/closed state are live; everything else needs a regenerate.
const sig = s => JSON.stringify({ ...s, day: 0 });

function Field({ label, children, hint }) {
  return <label className="fld"><span>{label}</span>{children}{hint && <em>{hint}</em>}</label>;
}

/** Multi-select pills. Nothing is required: an empty set just means a plain day. */
function Chips({ options, value, onChange, label }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {Object.entries(options).map(([k, o]) => {
        const on = value.includes(k);
        return (
          <button key={k} type="button" className={on ? 'chip on' : 'chip'} aria-pressed={on}
            onClick={() => onChange(on ? value.filter(v => v !== k) : [...value, k])}>
            <span>{o.label}</span>
            {o.note && <i>{o.note}</i>}
          </button>
        );
      })}
    </div>
  );
}

/** One block of hours you are not free: a label, a range, and the days it applies to. */
function BusyRow({ row, onChange, onRemove }) {
  const t = (k, v) => onChange({ ...row, [k]: v });
  const bad = parseTime(row.from) == null || parseTime(row.to) == null;
  return (
    <div className="busy-row">
      <input className="what" type="text" value={row.what} onChange={e => t('what', e.target.value)}
        placeholder="School" aria-label="What it is" />
      <span className="pair">
        <input className={parseTime(row.from) == null ? 'bad' : ''} type="text" value={row.from}
          onChange={e => t('from', e.target.value)} placeholder="8:30 am" aria-label="From" />
        <i>to</i>
        <input className={parseTime(row.to) == null ? 'bad' : ''} type="text" value={row.to}
          onChange={e => t('to', e.target.value)} placeholder="3:30 pm" aria-label="To" />
      </span>
      <div className="days" role="group" aria-label="Which days">
        {DAY_NAMES.map((d, i) => {
          const on = row.days.includes(i);
          return (
            <button key={d} type="button" className={on ? 'on' : ''} aria-pressed={on} title={d}
              onClick={() => t('days', on ? row.days.filter(x => x !== i) : [...row.days, i].sort())}>
              {d.slice(0, 2)}
            </button>
          );
        })}
      </div>
      <button type="button" className="rm" onClick={onRemove} aria-label="Remove this block">Remove</button>
      {bad && <p className="bad-note">Needs a time like 8:30 am or 14:00.</p>}
    </div>
  );
}

/** One line of the day. Collapsed by default, so the timeline can be read at a glance. */
function Block({ bl, open, onToggle }) {
  const body = bl.detail || bl.steps || bl.what;
  return (
    <li className={(bl.busy ? 'is-busy ' : '') + (open ? 'open' : '')}>
      <time>{bl.t}</time>
      <div>
        <button type="button" className="bl-head" aria-expanded={open} onClick={onToggle} disabled={!body}>
          <b>{bl.title}</b>
          <span className={'tag t-' + bl.tag.toLowerCase()}>{bl.tag}</span>
          {bl.moved && <em className="mv">moved</em>}
          {bl.late && <em className="mv late">after bedtime</em>}
          {body && <i className="caret" aria-hidden="true" />}
        </button>
        {open && body && (
          <div className="bl-body">
            {bl.detail && <p>{bl.detail}</p>}
            {bl.what && (
              <dl className="what">
                <dt>What it is</dt><dd>{bl.what.is}</dd>
                <dt>What you need</dt><dd>{bl.what.kit}</dd>
                <dt>If you cannot do it</dt><dd>{bl.what.swap}</dd>
                <dt>Where to start</dt><dd>{bl.what.start}</dd>
              </dl>
            )}
            {bl.steps && <><p className="steps-head">How to do it</p><ol className="steps">{bl.steps.map((st, i) => <li key={i}>{st}</li>)}</ol></>}
            {PAGE[bl.page] && <a href={'#/docs/' + bl.page}>{PAGE[bl.page].title}</a>}
          </div>
        )}
      </div>
    </li>
  );
}

export default function Planner() {
  const [s, setS] = useState(load);
  const [built, setBuilt] = useState(null);
  const [open, setOpen] = useState({});
  const [allOpen, setAllOpen] = useState(false);
  const out = useRef(null);
  const set = (k, v) => setS(p => ({ ...p, [k]: v }));
  const onInput = k => e => set(k, e.target.value);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage off */ } }, [s]);

  // Keep the week tab live without needing a regenerate.
  const b = built && { ...built, day: s.day };
  const stale = built && sig(built) !== sig(s);

  const wake = b && parseTime(b.wake);
  const age = b ? parseInt(b.age, 10) || 25 : 25;
  const hours = b ? parseFloat(b.hours) || 8 : 8;
  const metric = b && b.units === 'metric';
  const cm = b ? (metric ? parseFloat(b.cm) : ((parseFloat(b.ft) || 0) * 12 + (parseFloat(b.inch) || 0)) * 2.54) : 0;
  const kg = b ? (metric ? parseFloat(b.kg) : (parseFloat(b.lb) || 0) * 0.45359237) : 0;
  const week = b ? SPLITS[b.split].days : [];
  const day = b ? Number(b.day) : 0;
  const train = b ? week[day] : 'Rest';
  const training = train !== 'Rest';

  // Which blocked-out hours apply to a given weekday.
  const busyFor = (cfg, d) => (cfg || [])
    .filter(w => w.days.includes(d))
    .map(w => [parseTime(w.from), parseTime(w.to), w.what && w.what.trim()])
    .filter(w => w[0] != null && w[1] != null);
  const busyDays = useMemo(() => {
    const m = {};
    for (let d = 0; d < 7; d++) m[d] = busyFor(s.busy, d).length;
    return m;
  }, [JSON.stringify(s.busy)]);

  // The direction comes from BMI, not from a dropdown: staying where you are is
  // not a plan, so the only question is whether fat comes off first.
  const verdict = b ? decideGoal({ kg, cm, age }) : null;
  const goal = verdict ? verdict.goal : 'lean';
  const comp = b ? bodyComp({ sex: b.sex, age, kg, cm }) : null;
  const n = useMemo(() => (b ? nutrition({ sex: b.sex, age, kg, cm, activity: b.activity, goal, training, lbm: comp && comp.lbm }) : null),
    [b && sig(b), training, goal]);
  // The week-by-week simulation. Recomputed only on a rebuild, since it is 52
  // iterations of Mifflin-St Jeor and nothing about it changes with the day tab.
  const proj = useMemo(() => (b ? project({
    sex: b.sex, age, kg, cm, activityF: (ACTIVITY[b.activity] || ACTIVITY.moderate).f, goal, trained: b.trained
  }) : null), [b && sig(b), goal]);
  const marks = useMemo(() => milestones(proj), [proj]);
  // Index of the last week still in deficit, so the drift example never quotes a
  // maintenance week back at you as if the target had gone up.
  const lastCut = proj ? Math.max(0, Math.min(25, (proj.hit || 52) - 1)) : 0;
  const dayPlan = (d, cfg) => buildDay({
    wake, train: week[d], age, hours, trainWhen: cfg.trainWhen, h24: cfg.h24, n,
    focus: cfg.focus, concerns: cfg.concerns, equip: cfg.equip, mins: parseInt(cfg.mins, 10) || 60,
    busy: busyFor(cfg.busy, d)
  });
  const plan = useMemo(() => (b && n && wake != null ? dayPlan(day, b) : null), [b && sig(b), train, n, wake, day]);

  const generate = () => {
    setBuilt(s);
    setOpen({});
    requestAnimationFrame(() => out.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };
  const ready = parseTime(s.wake) != null && (s.units === 'metric' ? (+s.cm > 0 && +s.kg > 0) : (+s.ft > 0 && +s.lb > 0));

  // The same verdict from what is currently typed, so the direction is visible
  // before you press Generate rather than appearing afterwards as a surprise.
  const liveCm = s.units === 'metric' ? parseFloat(s.cm) : ((parseFloat(s.ft) || 0) * 12 + (parseFloat(s.inch) || 0)) * 2.54;
  const liveKg = s.units === 'metric' ? parseFloat(s.kg) : (parseFloat(s.lb) || 0) * 0.45359237;
  const live = liveCm > 50 && liveKg > 20 ? decideGoal({ kg: liveKg, cm: liveCm, age: parseInt(s.age, 10) || 25 }) : null;

  const toggleAll = () => {
    const next = !allOpen;
    setAllOpen(next);
    setOpen(next ? Object.fromEntries(plan.timeline.map(bl => [bl.seq, true])) : {});
  };

  // The day in clock order, cut into runs wherever the part of the day changes.
  // A phase can appear more than once: a session pushed past school really does
  // sit in the middle of the afternoon, and pretending otherwise is what put 5pm
  // above 11am. The note under the heading only prints the first time.
  const runs = useMemo(() => {
    if (!plan) return [];
    let r = [];
    for (const bl of plan.timeline) {
      const last = r[r.length - 1];
      if (last && last.name === bl.phase) last.blocks.push(bl);
      else r.push({ name: bl.phase, note: bl.phaseNote, blocks: [bl] });
    }
    // A stray block or two between two runs of the same part of the day is not worth
    // a heading of its own; without this a walk landing mid-session splits Training in
    // half. Each block keeps its own tag, so nothing is lost by absorbing it.
    for (let changed = true; changed;) {
      changed = false;
      for (let i = 1; i < r.length - 1; i++) {
        if (r[i].blocks.length > 2 || r[i - 1].name !== r[i + 1].name) continue;
        // Never absorb part of a session: the lifting keeps its own heading even
        // when a walk or a meal lands in the middle of it.
        if (r[i].blocks.some(x => x.grp)) continue;
        r[i - 1].blocks.push(...r[i].blocks, ...r[i + 1].blocks);
        r.splice(i, 2);
        changed = true;
        break;
      }
    }
    // The note under a heading only prints the first time that heading appears.
    const seen = new Set();
    r = r.map(run => {
      const note = seen.has(run.name) ? null : run.note;
      seen.add(run.name);
      return { ...run, note };
    });
    return r;
  }, [plan]);

  // Exports every day of the week, not just the one on screen, with the alarm-worthy
  // blocks only. The phone's calendar fires the alerts; a web page cannot.
  const exportWeek = () => {
    const days = [];
    for (let d = 0; d < 7; d++) {
      const p = dayPlan(d, b);
      const events = [];
      for (const bl of p.timeline) {
        if (!ALARMS.has(bl.title)) continue;
        const detail = [bl.detail, ...(bl.steps || []).map((x, i) => `${i + 1}. ${x}`)].filter(Boolean).join('\n');
        events.push({ title: bl.title, mins: bl.time, detail, page: bl.page, dur: bl.title === 'Warm up' ? p.session.mins : 15 });
      }
      days.push({ day: d, name: DAY_NAMES[d], events });
    }
    download(buildICS(days, { name: 'Daily plan' }), 'daily-plan.ics');
  };

  const kcalToday = n && (training ? n.target : Math.round((n.target - 100) / 10) * 10);
  const lb = x => Math.round(x / 0.45359237 * 10) / 10;
  const count = plan && plan.timeline.length;

  return (
    <div className="planner">
      {/* ---- your numbers ---- */}
      <section className="card">
        <h2>You</h2>
        <div className="grid">
          <Field label="Wake up"><input type="text" value={s.wake} onChange={onInput('wake')} placeholder="7:00 am" /></Field>
          <Field label="Sleep hours"><input type="number" step="0.5" min="6" max="11" value={s.hours} onChange={onInput('hours')} /></Field>
          <Field label="Age"><input type="number" min="12" max="99" value={s.age} onChange={onInput('age')} /></Field>
          <Field label="Sex"><Select label="Sex" value={s.sex} onChange={v => set('sex', v)} options={[['male', 'Male'], ['female', 'Female']]} /></Field>
          <Field label="Units"><Select label="Units" value={s.units} onChange={v => set('units', v)} options={[['metric', 'cm and kg'], ['imperial', 'ft and lb']]} /></Field>
          {s.units === 'metric' ? (
            <>
              <Field label="Height (cm)"><input type="number" value={s.cm} onChange={onInput('cm')} /></Field>
              <Field label="Weight (kg)"><input type="number" step="0.5" value={s.kg} onChange={onInput('kg')} /></Field>
            </>
          ) : (
            <>
              <Field label="Height"><span className="pair">
                <input type="number" value={s.ft} onChange={onInput('ft')} aria-label="Feet" /><i>ft</i>
                <input type="number" value={s.inch} onChange={onInput('inch')} aria-label="Inches" /><i>in</i>
              </span></Field>
              <Field label="Weight (lb)"><input type="number" value={s.lb} onChange={onInput('lb')} /></Field>
            </>
          )}
          <Field label="Daily activity"><Select wide label="Activity" value={s.activity} onChange={v => set('activity', v)} options={opts(ACTIVITY)} /></Field>
          <Field label="Clock"><Select label="Clock" value={s.h24 ? '24' : '12'} onChange={v => set('h24', v === '24')} options={[['12', '12 hour'], ['24', '24 hour']]} /></Field>
        </div>
        {live && (
          <div className={'verdict v-' + live.goal}>
            <b>BMI {live.bmi} <span>{live.band}</span></b>
            <p><strong>{GOALS[live.goal].label}.</strong> {live.why}</p>
          </div>
        )}
      </section>

      {/* ---- hours you are not free ---- */}
      <section className="card">
        <h2>Hours you are not free</h2>
        <p className="lead">School, work, a commute, a lecture. Anything that falls inside these hours gets moved to
          after them, and a training session moves as a whole rather than being split up. Leave it empty if your day is open.</p>
        {(s.busy || []).map((row, i) => (
          <BusyRow key={i} row={row}
            onChange={v => set('busy', s.busy.map((r, j) => (j === i ? v : r)))}
            onRemove={() => set('busy', s.busy.filter((r, j) => j !== i))} />
        ))}
        <div className="busy-add">
          <button type="button" onClick={() => set('busy', [...(s.busy || []), { what: '', from: '', to: '', days: [] }])}>
            Add another block
          </button>
          {!!(s.busy || []).length && (
            <button type="button" onClick={() => set('busy', [])}>Clear all</button>
          )}
        </div>
      </section>

      {/* ---- training setup ---- */}
      <section className="card">
        <h2>Training</h2>
        <div className="grid">
          <Field label="Split"><Select wide label="Split" value={s.split} onChange={v => set('split', v)} options={opts(SPLITS)} /></Field>
          <Field label="What you have"><Select wide label="Equipment" value={s.equip} onChange={v => set('equip', v)} options={opts(EQUIP)} /></Field>
          <Field label="Time per session"><Select label="Time" value={String(s.mins)} onChange={v => set('mins', v)} options={opts(TIMES)} /></Field>
          <Field label="Lifting for" hint="Sets how fast muscle can arrive">
            <Select wide label="Training experience" value={s.trained} onChange={v => set('trained', v)} options={opts(TRAINED)} />
          </Field>
          <Field label="Train when" hint="Moved if it lands in your busy hours">
            <Select label="Train when" value={s.trainWhen} onChange={v => set('trainWhen', v)} options={[['morning', 'Morning'], ['evening', 'Afternoon or evening']]} />
          </Field>
        </div>
      </section>

      {/* ---- what you want ---- */}
      <section className="card">
        <h2>What you want to work on</h2>
        <Chips options={FOCUS} value={s.focus} onChange={v => set('focus', v)} label="Focus" />
        <h2 className="sub">Anything you are dealing with</h2>
        <Chips options={CONCERNS} value={s.concerns} onChange={v => set('concerns', v)} label="Concerns" />
      </section>

      <div className="go">
        <button type="button" className="gen" onClick={generate} disabled={!ready}>
          {built ? (stale ? 'Update plan' : 'Rebuild plan') : 'Generate plan'}
        </button>
        <p>{!ready ? 'Needs a wake time, height and weight.'
          : stale ? 'Something changed. Update to see it in the plan.'
            : built ? `${s.focus.length + s.concerns.length} choices built into the day below.`
              : 'Builds a full day from your numbers and what you picked.'}</p>
      </div>

      <div ref={out}>
        {!plan ? null : (
          <>
            {/* ---- numbers ---- */}
            <section className="card">
              <h2>Your numbers</h2>
              <div className="stats">
                <div><b>{kcalToday}</b><span>kcal today</span><i>{training ? 'training day' : 'rest day, 100 fewer'}</i></div>
                <div><b>{n.proteinG} g</b><span>protein</span><i>about {n.perMeal} g across {n.meals} meals</i></div>
                <div><b>{n.carbG} g</b><span>carbs</span><i>fills what is left</i></div>
                <div><b>{n.fatG} g</b><span>fat</span><i>{metric ? `${(n.fatG / kg).toFixed(1)} g per kg` : 'keeps hormones steady'}</i></div>
                <div><b>{n.waterL} L</b><span>fluid</span><i>pale yellow urine</i></div>
                <div><b>{n.stepsK},000</b><span>steps</span><i>plus training</i></div>
              </div>
              <table className="why">
                <tbody>
                  <tr><th scope="row">At rest you burn</th><td>{n.bmr} kcal. Mifflin-St Jeor equation from your height, weight, age and sex, accurate to about 10% for a given person.</td></tr>
                  <tr><th scope="row">With your activity</th><td>{n.tdee} kcal a day. That is maintenance: eat this and weight holds.</td></tr>
                  <tr><th scope="row">Your BMI sets the direction</th><td><b>BMI {verdict.bmi}, {verdict.band.toLowerCase()}, so: {GOALS[goal].label.toLowerCase()}.</b> {n.shift === 0 ? 'No change to the target.' : `${n.shift > 0 ? '+' : ''}${n.shift} kcal, so ${n.target} a day.`} {n.perWeekKg > 0 && `About ${metric ? n.perWeekKg + ' kg' : lb(n.perWeekKg) + ' lb'} a week.`} <a href={'#/docs/' + GOALS[goal].page}>{PAGE[GOALS[goal].page].title}</a></td></tr>
                  <tr><th scope="row">Why that one</th><td>{verdict.why}</td></tr>
                  <tr><th scope="row">Either way, the frame</th><td>Every version of this plan trains for the frame: shoulder width, back thickness and a neck that the split will not grow on its own. On a cut that keeps the muscle you have and the protein target is set high for it; on a surplus it is what the extra calories are for. <a href="#/docs/train-frame">Shoulders and back</a></td></tr>
                  <tr><th scope="row">Fibre</th><td>About {n.fibreG} g a day. Vegetables, fruit, beans and whole grains. <a href="#/docs/micronutrients">Vitamins and minerals</a></td></tr>
                  <tr><th scope="row">Check it is working</th><td>Weigh every morning, compare weekly averages. If the average has not moved in 2 weeks, change by 100 to 200 kcal. <a href="#/docs/calories">Calories and targets</a></td></tr>
                </tbody>
              </table>
            </section>

            {/* ---- getting there ---- */}
            <section className="card">
              <h2>Getting there</h2>
              <div className="stats">
                <div><b>{proj.bf}%</b><span>body fat, estimated</span><i>give or take {proj.bfErr}</i></div>
                <div><b>{metric ? proj.lbm : lb(proj.lbm)}{metric ? ' kg' : ' lb'}</b><span>lean mass</span><i>{metric ? proj.fatKg : lb(proj.fatKg)} {metric ? 'kg' : 'lb'} of fat</i></div>
                <div><b>{proj.ffmi}</b><span>FFMI</span><i>{proj.leanHeadroom > 0 ? `${metric ? proj.leanHeadroom : lb(proj.leanHeadroom)} ${metric ? 'kg' : 'lb'} below ${proj.ffmiHigh}` : `past ${proj.ffmiHigh}`}</i></div>
                <div><b>{metric ? proj.goalKg : lb(proj.goalKg)}{metric ? ' kg' : ' lb'}</b><span>target</span><i>{proj.goalLabel}</i></div>
                <div><b>{proj.reached ? proj.months : '36+'}</b><span>months</span><i>{proj.reached ? `about ${proj.hit} weeks` : 'more than three years out'}</i></div>
                <div><b>{metric ? proj.weeklyTarget : lb(proj.weeklyTarget)}{metric ? ' kg' : ' lb'}</b><span>a week</span><i>{goal === 'cut' ? 'the rate that keeps muscle' : 'what muscle can keep up with'}</i></div>
              </div>

              {marks.length > 0 && (
                <ol className="marks">
                  {marks.map((m, i) => (
                    <li key={i} className={m.kind === 'goal' ? 'goal' : ''}>
                      <b>Week {m.week}</b>
                      <span>{m.label}</span>
                      <i>{metric ? m.kg + ' kg' : lb(m.kg) + ' lb'}</i>
                      <u>{new Date(Date.now() + m.week * 7 * 864e5).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</u>
                    </li>
                  ))}
                </ol>
              )}

              <table className="why">
                <tbody>
                  <tr><th scope="row">How the body fat figure is made</th><td>
                    Deurenberg 1991, from 1,229 people aged 7 to 83: {proj.child
                      ? 'the under-18 equation, which fits far worse than the adult one at R² 0.38'
                      : 'body fat = 1.20 × BMI + 0.23 × age − 10.8 if male − 5.4, R² 0.79'}. The standard error
                    is {proj.bfErr} percentage points either way, which is the width of a whole physique, and it reads high on
                    heavier people. A caliper or a scan beats it. It is here because every number below needs lean mass, and
                    scaling those off total weight is worse than estimating.
                  </td></tr>
                  <tr><th scope="row">Why protein is {n.proteinG} g</th><td>
                    {metric ? proj.lbm : lb(proj.lbm)} {metric ? 'kg' : 'lb'} of lean mass × {goal === 'cut' ? '2.6' : '2.2'} g.
                    Fat tissue does not need feeding, so taking protein off bodyweight overshoots at a higher body fat and
                    undershoots at a low one. On a deficit the figure goes up, not down: holding muscle is the whole job.
                    <a href="#/docs/protein">Protein</a>
                  </td></tr>
                  <tr><th scope="row">FFMI {proj.ffmi}, and what it means</th><td>
                    Lean mass divided by height squared. About {proj.ffmiHigh} is roughly the 97th percentile of drug-free
                    potential, from Kouri 1995 on 157 lifters, not a wall: drug-tested athletes above it have been reported
                    since. Lean mass also counts bone, organs and water, not just muscle, so it is a rough marker rather than
                    a verdict. {proj.leanHeadroom > 0
                      ? `You have about ${metric ? proj.leanHeadroom : lb(proj.leanHeadroom)} ${metric ? 'kg' : 'lb'} of lean mass between here and it.`
                      : 'You are past it, which usually means the body fat estimate is reading low.'}
                  </td></tr>
                  {goal !== 'cut' && (
                    <tr><th scope="row">Why {proj.weeklyTarget} {metric ? 'kg' : 'lb'} a week and not more</th><td>
                      {proj.trainedNote} rate: about {proj.monthlyPct}% of bodyweight a month, so around {metric ? proj.leanGain : lb(proj.leanGain)} {metric ? 'kg' : 'lb'} over
                      a year{proj.yearVsHeadroom ? `, which is ${proj.yearVsHeadroom}% of the lean mass you have left before FFMI ${proj.ffmiHigh}` : ''}. These
                      bands are practitioner estimates rather than trial data, and beginner gains are front-loaded. Eating
                      faster than this does not build muscle faster, it adds fat you then have to cut off, which costs months.
                      <a href="#/docs/muscle">Build muscle</a>
                    </td></tr>
                  )}
                  {goal === 'cut' && (
                    <tr><th scope="row">The deficit is not a fixed number</th><td>
                      The simulation recomputes BMR every week from the new weight, so the target drifts down as you do:
                      {' '}{proj.weeks[0].intake} kcal this week against {proj.weeks[lastCut].intake} at
                      week {lastCut + 1}, the last week of the deficit or six months in, whichever comes first.
                      It also discounts expenditure by up to {proj.adaptEnd}% over
                      {' '}16 weeks for adaptive thermogenesis, where expenditure falls further than the weight loss alone
                      predicts. The size of that effect is argued over and some of it fades once weight is stable, so this
                      uses a deliberately modest figure. The target never goes below your BMR of {proj.floor} kcal.
                    </td></tr>
                  )}
                  <tr><th scope="row">The arithmetic underneath</th><td>
                    A kilogram of fat holds about 7,700 kcal and a kilogram of lean tissue about 1,800, which is why a
                    surplus adds weight far faster per calorie than a deficit removes it. Losing is costed at
                    {' '}{proj.kcalPerKgLost} kcal/kg, assuming 90% of it is fat, which only holds with the protein target met
                    and hard lifting. Gaining is costed at {proj.kcalPerKgGained} kcal/kg at a 60/40 lean-to-fat split.
                  </td></tr>
                  <tr><th scope="row">What this cannot know</th><td>
                    Your real expenditure, your adherence, your body fat to better than about {proj.bfErr} points, or how your
                    sleep and stress land. Treat the date as the optimistic end of a range. The weekly weigh-in average is the
                    only thing that tells you whether any of this is true for you, and after two flat weeks you change the
                    target by 100 to 200 kcal rather than waiting on the projection. <a href="#/docs/calories">Calories and targets</a>
                  </td></tr>
                </tbody>
              </table>
            </section>

            {/* ---- week ---- */}
            <div className="week" role="tablist" aria-label="Day of the week">
              {DAY_NAMES.map((d, i) => (
                <button key={d} type="button" role="tab" aria-selected={i === day}
                  className={week[i] === 'Rest' ? 'rest' : ''} onClick={() => set('day', i)}>
                  <span>{d.slice(0, 3)}</span>
                  <b>{b.equip === 'gym' || week[i] === 'Rest' ? week[i] : 'Home'}</b>
                  {!!busyDays[i] && <u title="You have blocked-out hours on this day" />}
                </button>
              ))}
            </div>

            {/* ---- clashes you have to decide about ---- */}
            {!!plan.clashes.length && (
              <div className="clash">
                <b>Your sleep runs into {plan.clashes[0].label}.</b>
                <p>{plan.clashes.map(c => c.title).join(', ')} {plan.clashes.length > 1 ? 'fall' : 'falls'} inside hours
                  you said you are not free. Nothing has been moved, because shuffling sleep is not the answer: either the
                  wake time or those hours has to change. A shorter night is the one trade that undoes most of the rest of
                  this page. <a href="#/docs/sleep-timing">Sleep timing</a></p>
              </div>
            )}

            {/* ---- the day ---- */}
            <div className="day-bar">
              <span>{count} blocks</span>
              <button type="button" onClick={toggleAll}>{allOpen ? 'Hide all details' : 'Show all details'}</button>
              <button type="button" onClick={exportWeek}>Send the week to my phone</button>
            </div>

            {runs.map((ph, i) => (
              <section className="phase" key={ph.name + i}>
                <div className="phase-head">
                  <h2>{ph.name}</h2>
                  {ph.note && <p>{ph.note}</p>}
                </div>
                <ol>
                  {ph.blocks.map(bl => (
                    <Block key={bl.seq} bl={bl} open={!!open[bl.seq]}
                      onToggle={() => setOpen(o => ({ ...o, [bl.seq]: !o[bl.seq] }))} />
                  ))}
                </ol>
              </section>
            ))}

            {/* ---- alarms ---- */}
            <section className="card">
              <h2>Getting this onto your phone</h2>
              <p className="lead">A web page cannot set an alarm. Browsers have no way to fire a notification at a time
                when the page is closed, and on iOS a saved web app gets nothing of the kind at all. Your phone's own
                calendar can, so the button above writes the week as a calendar file and the phone does the waking up.</p>
              <table className="why">
                <tbody>
                  <tr><th scope="row">What you get</th><td>{ALARMS.size} alarm-worthy blocks a day, each a repeating weekly entry with an alert 5 minutes before and the full instructions in the notes. The rest of the day stays on this page, because 40 daily alarms is the fastest way to start ignoring all of them.</td></tr>
                  <tr><th scope="row">iPhone</th><td>Tap the file, then Add All to a calendar. Make a calendar called Plan first if you want to hide them all in one tap later.</td></tr>
                  <tr><th scope="row">Android</th><td>Open the file with Google Calendar, or import it from calendar.google.com on a computer and let the phone sync.</td></tr>
                  <tr><th scope="row">Times</th><td>Written without a timezone, so they stay at the same clock time wherever you are. Change a time here and export again: the old entries are separate and you delete them yourself.</td></tr>
                  <tr><th scope="row">A real app</th><td>Proper repeating alarms, streaks and a widget need a native app, which this is not. The calendar route gets you the same alerts without one.</td></tr>
                </tbody>
              </table>
            </section>

            {/* ---- not on a clock ---- */}
            <section className="card">
              <h2>Not on a clock</h2>
              <table className="why">
                <tbody>
                  {WEEKLY.map(([when, what, page], i) => (
                    <tr key={i}><th scope="row">{when}</th><td>{what} {PAGE[page] && <a href={'#/docs/' + page}>{PAGE[page].title}</a>}</td></tr>
                  ))}
                </tbody>
              </table>
            </section>

            <p className="foot">
              A template built from the timing rules on the habit pages, not a prescription. Move any block to fit your life:
              consistency beats the exact minute. The calorie figure is an estimate from an equation, so the weekly weigh-in is what
              actually tells you whether it is right. Under 18 the BMI bands are an approximation of percentile charts
              that move with age, so the direction holds but the exact cutoff may not; a doctor can place you properly.
              Nothing here involves drugs, and nothing replaces a doctor.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
