import { useEffect, useMemo, useState } from 'react';
import { SPLITS, DAY_NAMES, ACTIVITY, GOALS, WEEKLY, buildDay, nutrition, parseTime, fmt } from './planner.js';
import { PAGE } from './docs.js';
import Select from './Select.jsx';

const KEY = 'face-docs-planner';
const DEFAULTS = {
  wake: '7:00 am', hours: '8', age: '25', sex: 'male', units: 'metric',
  cm: '178', kg: '78', ft: '5', inch: '10', lb: '172',
  activity: 'moderate', goal: 'cut', split: 'ul-4', trainWhen: 'evening', h24: false, day: 0
};
const load = () => { try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return DEFAULTS; } };
const opts = obj => Object.entries(obj).map(([k, v]) => [k, v.label]);

function Field({ label, children }) {
  return <label className="fld"><span>{label}</span>{children}</label>;
}

export default function Planner() {
  const [s, setS] = useState(load);
  const set = (k, v) => setS(p => ({ ...p, [k]: v }));
  const onInput = k => e => set(k, e.target.value);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage off */ } }, [s]);

  const wake = parseTime(s.wake);
  const age = parseInt(s.age, 10) || 25;
  const hours = parseFloat(s.hours) || 8;
  const metric = s.units === 'metric';
  const cm = metric ? parseFloat(s.cm) : ((parseFloat(s.ft) || 0) * 12 + (parseFloat(s.inch) || 0)) * 2.54;
  const kg = metric ? parseFloat(s.kg) : (parseFloat(s.lb) || 0) * 0.45359237;
  const week = SPLITS[s.split].days;
  const day = Number(s.day);
  const train = week[day];
  const training = train !== 'Rest';

  const n = useMemo(() => nutrition({ sex: s.sex, age, kg, cm, activity: s.activity, goal: s.goal, training }),
    [s.sex, age, kg, cm, s.activity, s.goal, training]);
  const plan = useMemo(() => (wake == null ? null : buildDay({ wake, train, age, hours, trainWhen: s.trainWhen, h24: s.h24, n })),
    [wake, train, age, hours, s.trainWhen, s.h24, n]);

  const kcalToday = n && (training ? n.target : Math.round((n.target - 100) / 10) * 10);
  const lb = x => Math.round(x / 0.45359237 * 10) / 10;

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
          {metric ? (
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
          <Field label="Goal"><Select label="Goal" value={s.goal} onChange={v => set('goal', v)} options={opts(GOALS)} /></Field>
          <Field label="Training split"><Select wide label="Split" value={s.split} onChange={v => set('split', v)} options={opts(SPLITS)} /></Field>
          <Field label="Train when"><Select label="Train when" value={s.trainWhen} onChange={v => set('trainWhen', v)} options={[['morning', 'Morning'], ['evening', 'Afternoon or evening']]} /></Field>
          <Field label="Clock"><Select label="Clock" value={s.h24 ? '24' : '12'} onChange={v => set('h24', v === '24')} options={[['12', '12 hour'], ['24', '24 hour']]} /></Field>
        </div>
      </section>

      {!n || wake == null ? (
        <p className="warn">Fill in a wake time, height and weight to build the plan.</p>
      ) : (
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
                <tr><th scope="row">At rest you burn</th><td>{n.bmr} kcal. Mifflin-St Jeor equation from your height, weight, age and sex.</td></tr>
                <tr><th scope="row">With your activity</th><td>{n.tdee} kcal a day. That is maintenance: eat this and weight holds.</td></tr>
                <tr><th scope="row">Your goal shifts it</th><td>{n.shift === 0 ? 'No change. Maintenance.' : `${n.shift > 0 ? '+' : ''}${n.shift} kcal, so ${n.target} a day.`} {n.perWeekKg > 0 && `About ${metric ? n.perWeekKg + ' kg' : lb(n.perWeekKg) + ' lb'} a week.`} <a href={'#/docs/' + GOALS[s.goal].page}>{PAGE[GOALS[s.goal].page].title}</a></td></tr>
                <tr><th scope="row">Fibre</th><td>About {n.fibreG} g a day. Vegetables, fruit, beans and whole grains. <a href="#/docs/micronutrients">Vitamins and minerals</a></td></tr>
                <tr><th scope="row">Check it is working</th><td>Weigh every morning, compare weekly averages. If the average has not moved in 2 weeks, change by 100 to 200 kcal. <a href="#/docs/calories">Calories and targets</a></td></tr>
              </tbody>
            </table>
          </section>

          {/* ---- week ---- */}
          <div className="week" role="tablist" aria-label="Day of the week">
            {DAY_NAMES.map((d, i) => (
              <button key={d} type="button" role="tab" aria-selected={i === day}
                className={week[i] === 'Rest' ? 'rest' : ''} onClick={() => set('day', i)}>
                <span>{d.slice(0, 3)}</span><b>{week[i]}</b>
              </button>
            ))}
          </div>

          {/* ---- the day ---- */}
          {plan.phases.map(ph => (
            <section className="phase" key={ph.name}>
              <div className="phase-head">
                <h2>{ph.name}</h2>
                <p>{ph.note}</p>
              </div>
              <ol>
                {ph.blocks.map(b => (
                  <li key={b.title + b.time}>
                    <time>{b.t}</time>
                    <div>
                      <b>{b.title}</b>
                      <span className={'tag t-' + b.tag.toLowerCase()}>{b.tag}</span>
                      <p>{b.detail}</p>
                      {PAGE[b.page] && <a href={'#/docs/' + b.page}>{PAGE[b.page].title}</a>}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ))}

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
            actually tells you whether it is right. Under 18: do not run a deficit while you are still growing.
            Nothing here involves drugs, and nothing replaces a doctor.
          </p>
        </>
      )}
    </div>
  );
}
