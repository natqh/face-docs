// Builds a day plan, calorie target and macros from your numbers.
// Every rule here comes from a docs page and each block names it, so nothing is invented at the UI layer.

import { STEPS, formFor } from './planner-steps.js';

export const SPLITS = {
  'full-3': { label: '3 days, full body', days: ['Full body', 'Rest', 'Full body', 'Rest', 'Full body', 'Rest', 'Rest'] },
  'ul-4': { label: '4 days, upper and lower', days: ['Upper', 'Lower', 'Rest', 'Upper', 'Lower', 'Rest', 'Rest'] },
  'ppl-5': { label: '5 days, push pull legs', days: ['Push', 'Pull', 'Legs', 'Rest', 'Push', 'Pull', 'Rest'] },
  'ppl-6': { label: '6 days, push pull legs twice', days: ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs', 'Rest'] },
  home: { label: '3 days, no gym', days: ['Home full body', 'Rest', 'Home full body', 'Rest', 'Home full body', 'Rest', 'Rest'] }
};
export const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const ACTIVITY = {
  sedentary: { label: 'Desk job, few steps', f: 1.3 },
  light: { label: 'Some walking, 1 to 2 sessions', f: 1.45 },
  moderate: { label: 'On your feet, 3 to 4 sessions', f: 1.6 },
  high: { label: 'Active job or 5+ sessions', f: 1.75 }
};
export const GOALS = {
  gain: { label: 'Gain weight', page: 'muscle' },
  lean: { label: 'Build muscle slowly', page: 'muscle' },
  maintain: { label: 'Hold while you grow', page: 'calories' },
  cut: { label: 'Lose fat first', page: 'get-lean' }
};

/**
 * Picks the calorie direction from BMI rather than from preference. Staying where
 * you are is not one of the options: the frame is always being built, so the only
 * question is whether fat has to come off first.
 *
 * BMI cannot tell muscle from fat, and the bands below were drawn for adults, so
 * both limits are reported alongside the decision instead of being hidden.
 */
export function decideGoal({ kg, cm, age = 25 }) {
  if (!kg || !cm) return null;
  const bmi = Math.round(kg / ((cm / 100) ** 2) * 10) / 10;
  // Under 18 the adult cutoffs do not apply: the bands are percentiles for age and
  // sex, and a deficit during growth costs height and bone. Never cut a teenager.
  if (age < 18) {
    // Teen bands are percentiles for age and sex, not these numbers, so this only
    // chooses between a small surplus and holding. It never runs a deficit: a
    // deficit during growth costs height and bone you do not get back. Carrying a
    // lot of weight, the standard approach is to hold it and grow into it, which
    // is a conversation for a doctor rather than a target from a calculator.
    const heavy = bmi >= 25;
    return {
      bmi, goal: heavy ? 'maintain' : 'lean', band: 'Still growing',
      why: heavy
        ? 'Under 18 the adult BMI bands do not apply, so this will not put you in a deficit however the number reads. You get maintenance instead: you keep training, you keep the protein high, and you grow into the weight rather than cutting during the years you are still gaining height. If the weight concerns you, take it to a doctor, who can use the percentile charts this cannot.'
        : 'Under 18 the adult BMI bands do not apply, so nothing here reads your weight as a problem to fix. You get a small surplus, because a deficit while you are still growing costs height and bone that you do not get back. If your weight genuinely worries you, that conversation happens with a doctor, not with a calculator.'
    };
  }
  if (bmi < 18.5) {
    return {
      bmi, goal: 'gain', band: 'Underweight',
      why: 'Below 18.5 you are under the healthy range, and a deficit is the wrong direction whatever you look like in the mirror. You get a surplus of about 15%, which is faster than a lean gain because there is real ground to cover. Being underweight shows in the face as hollow temples, flat cheeks and dark circles, and none of that improves by eating less.'
    };
  }
  if (bmi < 25) {
    return {
      bmi, goal: 'lean', band: 'Healthy weight',
      why: 'You are inside the healthy range, so there is nothing to lose first. You get a small surplus of about 8%, slow enough that most of what goes on is muscle. If you are at the top of this range and carrying more fat than you want, the slow surplus still works: you will see the jaw and the abs before the scale gives you much.'
    };
  }
  if (bmi < 30) {
    return {
      bmi, goal: 'cut', band: 'Overweight',
      why: 'Above 25, fat comes off before anything else: it is the single biggest change to most faces, and it is the one that makes everything else visible. You still train for the frame throughout, and the protein target is set high to keep the muscle you have. BMI counts muscle as weight, so if you are visibly lean and train hard, read this as a hold rather than a cut.'
    };
  }
  return {
    bmi, goal: 'cut', band: 'Obese',
    why: 'Above 30, losing fat is the priority and the health reasons outweigh the appearance ones. The target here is a steady deficit, not a crash: faster loss costs muscle and the face ages for it. Worth a doctor rather than a calculator, especially before any large change, and they can check the things a BMI figure cannot.'
  };
}

// What you want out of it. Each one adds blocks to the day.
// Building the frame is not on this list: it is in every plan, whatever you pick.
export const FOCUS = {
  lean: { label: 'Track fat loss closely', note: 'Daily weigh-in and a step target' },
  skin: { label: 'Skin', note: 'Texture, tone and ageing' },
  hair: { label: 'Hair', note: 'Keep what you have, treat the scalp' },
  sleep: { label: 'Fix sleep', note: 'Timing, room and wind-down' },
  face: { label: 'Jaw and face', note: 'What habits can and cannot move' },
  teeth: { label: 'Teeth and smile', note: 'The cheapest high-return area' },
  posture: { label: 'Posture and height', note: 'Costs nothing and shows immediately' }
};

// Specific complaints. Each one adds a targeted block with its page.
export const CONCERNS = {
  acne: { label: 'Acne or breakouts', page: 'acne' },
  shedding: { label: 'Hair shedding', page: 'forum-hair' },
  circles: { label: 'Dark circles', page: 'dark-circles' },
  puffy: { label: 'Puffy face in the morning', page: 'sleep-face' },
  snore: { label: 'Snoring or blocked nose', page: 'sleep-problems' },
  redness: { label: 'Redness', page: 'skin-types' },
  dry: { label: 'Dry or tight skin', page: 'skin-routine' },
  tired: { label: 'Tired all day', page: 'sleep-timing' }
};

export const EQUIP = {
  gym: { label: 'Full gym' },
  home: { label: 'Home, bands or dumbbells' },
  none: { label: 'Nothing at all' }
};
export const TIMES = {
  30: { label: '30 minutes' }, 45: { label: '45 minutes' },
  60: { label: '1 hour' }, 90: { label: '1.5 hours' }
};

// Each training session: the exercises, and which docs page it comes from.
export const SESSIONS = {
  'Full body': { page: 'training-basics', mins: 60, work: [
    ['Squat or leg press', '3 x 6-12', 'Quads and glutes'],
    ['Incline press', '3 x 6-12', 'Upper chest, fills the collarbone area'],
    ['Row', '3 x 8-12', 'Mid-back thickness'],
    ['Lateral raise', '3 x 12-20', 'Side shoulder: the main source of visible width'],
    ['Face pull', '2 x 15-20', 'Rear shoulder and posture'],
    ['Neck curl and extension', '2 x 15-20', 'About 13% more neck muscle in 12 weeks in one study']] },
  'Home full body': { page: 'home-training', mins: 45, work: [
    ['Split squat', '3 x 8-12 each leg', 'Add a backpack when it gets easy'],
    ['Push-up, feet raised', '3 x to 2 reps short', 'Chest, shoulders, triceps'],
    ['Door-bar pull-up or inverted row', '3 x to 2 reps short', 'Back and biceps'],
    ['Band or bottle lateral raise', '3 x 15-20', 'Side shoulder'],
    ['Single-leg hip thrust', '3 x 10-15', 'Glutes'],
    ['Neck curl', '2 x 15-20', 'Start with bodyweight only']] },
  Bodyweight: { page: 'home-training', mins: 40, work: [
    ['Split squat', '3 x 10-15 each leg', 'Slow down, pause at the bottom. Hold a bag of books when it gets easy'],
    ['Push-up, feet raised', '3 x to 2 reps short', 'Raising the feet shifts the load to the upper chest and shoulders'],
    ['Inverted row under a table', '3 x to 2 reps short', 'The only bodyweight pull without a bar. Pulling is what builds the frame'],
    ['Pike push-up', '3 x 6-12', 'Shoulders, the closest bodyweight version of an overhead press'],
    ['Single-leg hip thrust', '3 x 10-15', 'Glutes'],
    ['Neck curl and extension', '2 x 15-20', 'Bodyweight only, slow. Stop at any dizziness or tingling']] },
  Upper: { page: 'train-frame', mins: 65, work: [
    ['Overhead press', '3 x 6-10', 'Front and side shoulder'],
    ['Pull-up or lat pulldown', '4 x 6-12', 'Lats, which give the V taper'],
    ['Incline press at about 30°', '3 x 6-12', 'Upper chest'],
    ['Row', '3 x 8-12', 'Mid-back'],
    ['Lateral raise', '4 x 12-20', 'Recovers fast, takes more sets than most muscles'],
    ['Face pull', '3 x 15-20', 'Opens rounded shoulders']] },
  Lower: { page: 'train-rest', mins: 60, work: [
    ['Squat', '4 x 6-12', 'Deep squats load the glutes in the stretch'],
    ['Romanian deadlift', '3 x 8-12', 'Hamstrings and glutes'],
    ['Hip thrust', '3 x 8-15', 'Glutes at lockout'],
    ['Calf raise', '4 x 10-20', 'Pause in the stretch at the bottom'],
    ['Abs', '3 x 10-20', 'Thicker abs show at slightly higher body fat']] },
  Push: { page: 'train-rest', mins: 55, work: [
    ['Incline press', '4 x 6-12', 'Upper chest'],
    ['Overhead press', '3 x 6-10', 'Shoulders'],
    ['Lateral raise', '4 x 12-20', 'Width'],
    ['Triceps pushdown or overhead extension', '3 x 10-15', 'Two thirds of arm size']] },
  Pull: { page: 'train-frame', mins: 55, work: [
    ['Pull-up or pulldown', '4 x 6-12', 'Lats'],
    ['Row', '4 x 8-12', 'Mid-back thickness'],
    ['Face pull', '3 x 15-20', 'Rear delts and posture'],
    ['Curl', '3 x 8-15', 'Biceps'],
    ['Neck curl and extension', '2 x 15-20', 'Frames the jaw from the front']] },
  Legs: { page: 'train-rest', mins: 55, work: [
    ['Squat', '4 x 6-12', 'Quads and glutes'],
    ['Romanian deadlift', '3 x 8-12', 'Hamstrings'],
    ['Leg press or split squat', '3 x 8-15', 'Go deep'],
    ['Calf raise', '4 x 10-20', 'Straight knees hit the gastrocnemius']] },
  Rest: { page: 'recovery', mins: 0, work: [
    ['No lifting', '', 'Each muscle gets about 48 hours before it is trained again'],
    ['Walk, or any sport you enjoy', '', 'Light movement speeds recovery']] }
};

const pad = n => String(n).padStart(2, '0');
export const fmt = (mins, h24) => {
  const m = ((mins % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60), mm = m % 60;
  if (h24) return `${pad(h)}:${pad(mm)}`;
  const ampm = h < 12 ? 'am' : 'pm';
  return `${h % 12 === 0 ? 12 : h % 12}:${pad(mm)} ${ampm}`;
};
export const parseTime = str => {
  const m = /^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i.exec((str || '').trim());
  if (!m) return null;
  let h = +m[1];
  const mm = m[2] ? +m[2] : 0, ap = (m[3] || '').toLowerCase();
  if (ap === 'pm' && h < 12) h += 12;
  if (ap === 'am' && h === 12) h = 0;
  return h > 23 || mm > 59 ? null : h * 60 + mm;
};
export const sleepNeed = age => (age && age < 18 ? 9 : 8);

/** Calories and macros. Mifflin-St Jeor for BMR, then activity, then the goal. */
export function nutrition({ sex = 'male', age = 25, kg, cm, activity = 'moderate', goal = 'cut', training = false }) {
  if (!kg || !cm) return null;
  const bmr = Math.round(10 * kg + 6.25 * cm - 5 * age + (sex === 'female' ? -161 : 5));
  const tdee = Math.round(bmr * (ACTIVITY[activity] || ACTIVITY.moderate).f);
  const shift = goal === 'cut' ? -Math.round(tdee * 0.18)
    : goal === 'gain' ? Math.round(tdee * 0.15)
      : goal === 'lean' ? Math.round(tdee * 0.08) : 0;
  const target = Math.round((tdee + shift) / 10) * 10;
  const proteinG = Math.round(kg * (goal === 'cut' ? 2.2 : 1.8));
  const fatG = Math.round(kg * (goal === 'cut' ? 0.7 : 0.9));
  const carbG = Math.max(0, Math.round((target - proteinG * 4 - fatG * 9) / 4));
  // Gaining: about 0.5% of body weight a week. Faster is mostly fat.
  const perWeek = goal === 'cut' ? kg * 0.0075 : goal === 'gain' ? kg * 0.005 : goal === 'lean' ? kg * 0.003 : 0;
  return {
    bmr, tdee, target, shift, proteinG, fatG, carbG,
    perWeekKg: Math.round(perWeek * 100) / 100,
    perMeal: Math.round((kg * 0.4) / 5) * 5,
    meals: training ? 4 : 3,
    waterL: Math.round((kg * 0.033 + (training ? 0.5 : 0)) * 10) / 10,
    fibreG: Math.round((target / 1000) * 14),
    stepsK: goal === 'cut' ? 10 : 8
  };
}

/** Build one day as phases of blocks. */
export function buildDay({ wake, train = 'Rest', age = 25, hours, trainWhen = 'evening', h24 = false, n = null,
  focus = [], concerns = [], equip = 'gym', mins = 60, busy = [] }) {
  const need = hours || sleepNeed(age);
  const bed = wake - need * 60;
  const isRest = train === 'Rest';
  const want = k => focus.includes(k);
  const has = k => concerns.includes(k);
  // No gym means the home session, whatever split was picked.
  const S0 = SESSIONS[isRest ? 'Rest' : equip === 'gym' ? train : equip === 'home' ? 'Home full body' : 'Bodyweight'];
  // Trim the session to the time you said you have, keeping the first exercises.
  const fit = Math.max(2, Math.floor((mins - 13) / 8));
  const S = isRest || S0.work.length <= fit ? S0
    : { ...S0, mins: Math.min(S0.mins, mins), work: S0.work.slice(0, fit) };
  const P = [];
  const phase = (name, note) => { P.push({ name, note, blocks: [] }); return P[P.length - 1]; };
  let seq = 0;
  const add = (p, time, title, detail, page, tag, opt) => p.blocks.push({
    time, t: fmt(time, h24), title, detail, page, tag, seq: seq++,
    steps: STEPS[title] || null, ...opt
  });
  const mealP = n ? `about ${n.perMeal} g protein` : 'protein';

  /* ---- morning ---- */
  const am = phase('Morning', 'Light and food set the clock for tonight.');
  add(am, wake, 'Wake up', 'Same time every day, within 30 minutes, weekends included. No snooze: dozing leaves you groggier, and the body clock anchors to wake time, not bedtime.', 'sleep-morning', 'Sleep', { fixed: true });
  add(am, wake + 10, 'Water', n ? `About ${n.waterL} L of fluid across the day. Pale yellow urine is the check.` : 'Drink to thirst across the day.', 'hydration', 'Food');
  add(am, wake + 15, 'Daylight outside', '10 minutes in sun, 20 to 30 if overcast. Works through cloud, not through a window. This is the single thing that makes you sleepy on time tonight.', 'sleep-morning', 'Sleep');
  add(am, wake + 25, 'Morning skin', 'Rinse or gentle cleanser for 30 seconds. Optional vitamin C serum on dry skin. Moisturiser. Then SPF 30+, a quarter teaspoon for face and neck, 15 minutes before going out.', 'skin-routine', 'Skin');
  add(am, wake + 40, 'Shave or tidy', 'After a warm shower when the hair is soft. Sharp blade, with the grain, light pressure. Neckline one to two fingers above the Adam\'s apple.', 'shaving', 'Grooming');
  add(am, wake + 55, 'Breakfast', `Optional to eat at all, but if you do, ${mealP} makes the daily target reachable. Add fruit or vegetables.`, 'protein', 'Food');

  /* ---- training ---- */
  const trainTime = trainWhen === 'morning' ? wake + 100 : bed - 300;
  if (!isRest) {
    const tp = phase('Training', `${train}, about ${S.mins} minutes. Stop 0 to 3 reps short of failure, 2 to 3 minutes rest on the big lifts.`);
    const G = { grp: 'train' };
    add(tp, trainTime - 25, 'Pre-training food', 'Carbohydrate 1 to 3 hours before helps performance. Caffeine 3 to 6 mg per kg, 30 to 60 minutes before, if it is early enough in the day.', 'meal-timing', 'Food', G);
    add(tp, trainTime, 'Warm up', '5 minutes easy movement, then 2 to 3 ramp-up sets on the first exercise. Technique before load.', 'training-basics', 'Train', G);
    S.work.forEach(([name, sets, why], i) => add(tp, trainTime + 8 + i * 8, sets ? `${name}  ${sets}` : name, why, S.page, 'Train',
      { ...G, steps: formFor(name) }));
    add(tp, trainTime + S.mins, 'Post-training meal', `${mealP} plus carbohydrate. There is no 30-minute window: within a couple of hours either side is enough.`, 'meal-timing', 'Food', G);
  } else {
    const tp = phase('Rest day', 'Growth happens between sessions.');
    add(tp, trainTime, 'No lifting', 'Each muscle gets about 48 hours before it is trained again. Signs of doing too much: strength falling for two weeks, poor sleep, sore joints, no appetite.', 'recovery', 'Train');
    add(tp, trainTime + 10, 'Longer walk or sport', 'Anything easy you enjoy. Light movement speeds recovery rather than slowing it.', 'cardio', 'Move');
  }

  /* ---- through the day ---- */
  const mid = phase('Through the day', n ? `${n.target} kcal, ${n.proteinG} g protein, about ${n.stepsK},000 steps.` : 'Steps, food and posture.');
  if (trainWhen === 'morning' || isRest) add(mid, wake + 170, 'Walk', `20 to 30 minutes. Steps are the easiest part of a deficit and they help you sleep. Target about ${n ? n.stepsK : 8},000 a day.`, 'cardio', 'Move');
  add(mid, wake + 300, 'Lunch', `${mealP}, half the plate vegetables or fruit. Colour on the plate becomes colour in the skin over about 6 weeks.`, 'food-skin-hair', 'Food');
  add(mid, bed - 540, 'Last caffeine', 'Half is still in your blood 5 to 6 hours later, a quarter after 10 to 12. This lands 9 hours before lights out.', 'caffeine-alcohol', 'Sleep');
  add(mid, wake + 430, 'Posture reset', 'Chin tucks, 10 slow reps, head drawn straight back over the shoulders. Screen up to eye height. A forward head slackens the skin under the jaw and costs 1 to 3 cm of apparent height.', 'posture', 'Posture');
  if (trainWhen !== 'morning' && !isRest) add(mid, trainTime + S.mins + 20, 'Short walk', '15 minutes after lifting. Light movement speeds recovery.', 'recovery', 'Move');

  /* ---- evening ---- */
  const pm = phase('Evening', 'Everything here protects the first half of the night, where deep sleep sits.');
  add(pm, bed - 210, 'Last alcohol, if any', 'It speeds sleep onset, then breaks up the second half of the night and cuts dream sleep. At most 14 units a week, spread out.', 'caffeine-alcohol', 'Sleep');
  add(pm, bed - 150, 'Last large meal', 'A full stomach within 2 to 3 hours of bed raises body temperature and reflux. Salt and alcohol tonight show as a puffy face tomorrow; that is water and it clears in a day.', 'sleep-evening', 'Food');
  add(pm, bed - 90, 'Warm shower', 'About 10 minutes at 40 to 42 °C. You cool afterwards, and that drop in core temperature is what starts sleep. People fell asleep about 10 minutes faster in pooled studies.', 'sleep-evening', 'Sleep');
  add(pm, bed - 75, 'Night skin', 'Cleanser to remove sunscreen and oil. Retinoid on dry skin: one pea for the whole face, avoiding eyelids and the corners of the nose. Moisturiser over the top. Build up from every third night.', 'skin-routine', 'Skin');
  add(pm, bed - 60, 'Screens down, lights dim', 'Under about 50 lux. Lamps rather than ceiling lights, warm colour. Bright evening light delays the sleep hormone.', 'light', 'Sleep');
  add(pm, bed - 30, 'Wind-down', 'The same thing every night: read, stretch, plan tomorrow. A fixed routine becomes the cue for sleep. Last big drink about 2 hours before bed so you do not wake up.', 'sleep-evening', 'Sleep');

  /* ---- night ---- */
  const night = phase('Night', `${need} hours. Most of the day's growth hormone is released in deep sleep, early in the night.`);
  const F = { fixed: true };
  add(night, bed, 'Lights out', 'Room 16 to 19 °C, humidity 40 to 60%, dark enough that you cannot see your hand, under about 30 dB. Phone out of reach and face down.', 'sleep-room', 'Sleep', F);
  add(night, bed + 5, 'Position', 'Back sleeping puts no pressure on the face; side and stomach sleeping press it into the pillow and add sleep lines over years. Waking sweating means the room or bedding is too warm.', 'sleep-face', 'Sleep', F);
  add(night, wake - 30, 'If you wake in the night', 'Once or twice is normal. Awake more than about 20 minutes: get up, keep the lights low, come back when sleepy.', 'sleep-problems', 'Sleep', F);

  /* ---- what you picked adds to the day ---- */

  if (want('skin')) {
    add(am, wake + 30, 'Vitamin C, then SPF', 'L-ascorbic acid 10% to 20% at pH 3.5 or lower on dry skin, 60 seconds before anything else. It is a cofactor for the enzymes that cross-link collagen, and it works with sunscreen rather than instead of it.', 'skin-strengths', 'Skin');
    add(mid, wake + 360, 'Reapply sunscreen', 'Every 2 hours outdoors. A third to half a teaspoon for face and neck, because SPF is measured at a thickness almost nobody applies.', 'sunscreen', 'Skin');
    add(pm, bed - 70, 'Retinoid, properly', 'A pea for the whole face on completely dry skin, 20 minutes after cleansing. Every third night for 2 weeks, then every other, then nightly. Moisturiser over the top, not under. Expect it to get worse before it gets better, for about 6 weeks.', 'c-tretinoin', 'Skin');
  }
  if (want('hair')) {
    add(am, wake + 35, 'Scalp check', 'Same light, same angle, hairline and crown, once a month in a photo. Pattern loss is far easier to hold than to recover, so the useful move is noticing early.', 'how-hair', 'Grooming');
    add(pm, bed - 100, 'Wash and scalp care', 'Wash as often as your scalp needs, not on a rule. Ketoconazole or zinc pyrithione twice a week if there is flaking: Malassezia-driven inflammation makes shedding worse.', 'hair-care', 'Grooming');
  }
  if (want('teeth')) {
    add(am, wake + 45, 'Brush, 2 minutes', 'Fluoride toothpaste, spit, do not rinse: rinsing washes away the fluoride you just applied. Brush before breakfast, or wait 30 minutes after, because enamel is softened by acid.', 'teeth', 'Grooming');
    add(pm, bed - 45, 'Brush and floss', 'Floss once a day, at night. Gum health shows in the smile line long before the teeth do.', 'teeth', 'Grooming');
  }
  if (want('posture')) {
    add(am, wake + 50, 'Thoracic opener', '2 minutes: foam roller or doorway stretch. A stiff upper back makes an upright chest impossible to hold however strong you are.', 'posture', 'Posture');
    add(pm, bed - 170, 'Second posture reset', 'Chin tucks and wall slides, 10 slow reps. Holding position for hours is an endurance task, not a strength one.', 'posture', 'Posture');
  }
  if (want('face')) {
    add(mid, wake + 390, 'Tongue and jaw posture', 'Lips together, teeth lightly apart, tongue resting on the palate, breathing through the nose. In adults this changes soft tissue and habit, not bone: the childhood growth evidence does not transfer. Read the page before spending years on it.', 'forum-maxilla', 'Posture');
    add(pm, bed - 190, 'Chewing, if you do it', 'Masseter size is trainable and it does widen the lower face. Start at a few minutes a side, both sides evenly, and stop at any jaw joint clicking or pain. Hard gums and mastic have broken teeth.', 'forum-jaw', 'Train');
  }
  if (want('sleep')) {
    add(mid, wake + 480, 'No naps after this', 'A late nap drops sleep pressure right when you need it highest. Before mid-afternoon and under 30 minutes, or not at all.', 'sleep-timing', 'Sleep');
    add(pm, bed - 240, 'Room ready', '16 to 19 °C, blackout, phone charging in another room. Set it now so the wind-down is not a chore later.', 'sleep-room', 'Sleep');
  }
  if (want('lean')) {
    add(am, wake + 5, 'Weigh in', 'Same time, after the toilet, before food. Daily swings of 1 to 2 kg are water. The weekly average is the number that means anything.', 'calories', 'Food');
    add(mid, wake + 600, 'Step check', `Hit about ${n ? n.stepsK : 10},000 before the evening. Non-exercise movement falls silently as you diet, so it has to be a number, not an intention.`, 'cardio', 'Move');
  }
  // Always on. The frame is the goal of every version of this plan, so it is not
  // something you opt into: shoulder width, back thickness and neck circumference
  // are what read as build from across a room, and the neck is the one the split
  // will not cover on its own.
  add(mid, wake + 420, 'Neck work', '15 to 20 slow reps, curls and extensions, 2 to 3 times a week. Compound lifting alone did not grow the neck in the study that checked, so it needs its own slot. Start with no added weight.', 'neck-training', 'Train');
  if (!isRest) {
    add(mid, trainTime - 5, 'Frame first, today and every session', 'Whatever the split says, the shoulder and back work gets your best effort while you are fresh, and the lateral raises get the full 3-second lowering rather than the last two minutes of the session. Width at the shoulders against a narrow waist is the ratio people read as build, and it is the one you can still move at any age.', 'train-frame', 'Train');
  }

  if (has('acne')) {
    add(am, wake + 20, 'Benzoyl peroxide or adapalene', 'One of the two, not both at the same time of day. Thin layer over the whole area, not spot-treated: you are preventing the next breakout, not treating this one. Give it 12 weeks before judging it.', 'acne', 'Skin');
    add(pm, bed - 80, 'Wash after sweating, change the pillowcase', 'Sweat left under friction worsens acne mechanica. Pillowcase twice a week. Do not pick: picking is what turns a spot into a mark that lasts months.', 'acne', 'Skin');
  }
  if (has('shedding')) {
    add(am, wake + 36, 'Shedding, first question', 'Where is it thinning? Temples and crown is pattern loss and it is progressive. All over, two to three months after a diet, illness or stress, is telogen effluvium and it usually reverses. A ferritin and thyroid panel answers the second case cheaply.', 'forum-hair', 'Grooming');
  }
  if (has('circles')) {
    add(am, wake + 12, 'Cold, 2 minutes', 'Cold compress or a cold rinse under the eye. This treats the fluid and blood-flow component. If the circles are still there at 4pm they are pigment or shadow, not sleep, and the fix is different.', 'dark-circles', 'Skin');
  }
  if (has('puffy')) {
    add(am, wake + 8, 'Drain it', 'Light strokes from the inner eye out toward the ear, then down the neck. It clears in 30 to 90 minutes standing up anyway. Prevention is last night: less salt and no alcohol late.', 'sleep-face', 'Skin');
    add(pm, bed - 160, 'Keep salt and alcohol early', 'Both pull fluid into the loose tissue under the eye overnight. This is the single biggest lever on how your face looks at 8am.', 'hydration', 'Food');
  }
  if (has('snore')) {
    add(night, bed + 2, 'Side, and check the nose', 'Side sleeping reduces obstruction. If you snore with witnessed pauses and wake unrefreshed after a full night, that is a sleep study, not a habit fix: untreated apnoea raises cardiovascular risk regardless of how you look.', 'sleep-problems', 'Sleep', { fixed: true });
  }
  if (has('redness')) {
    add(am, wake + 27, 'Gentle, and mineral SPF', 'Lukewarm water, no scrubs, no alcohol-heavy toners. Zinc oxide sunscreen. Heat, spice and alcohol are the common triggers. Persistent central-face redness with visible vessels is rosacea and it has real treatments.', 'skin-types', 'Skin');
  }
  if (has('dry')) {
    add(pm, bed - 65, 'Barrier repair', 'Moisturiser with ceramides, cholesterol and fatty acids on slightly damp skin. Water loss through the skin is highest at night, which is why the night application does more than the same product in the morning. Pause the retinoid until it settles.', 'skin-routine', 'Skin');
  }
  if (has('tired')) {
    add(am, wake + 16, 'Light first, caffeine after', 'Daylight before the first coffee. Caffeine blocks the adenosine signal rather than clearing it, so taken too early it masks a clock that has not started yet.', 'light', 'Sleep');
  }

  /* ---- hours you are not free ---- */
  const wins = busyWindows(busy, wake);
  const clashes = shiftAroundBusy(P, wins, wake, bed, h24);
  if (wins.length) {
    for (const [a, z, label] of wins) {
      add(mid, wake + a, label || 'Not free', `Blocked out from ${fmt(wake + a, h24)} to ${fmt(wake + z, h24)}. Anything that fell in here has been moved to after it, except sleep, which is a clash to solve rather than a block to shuffle.`, null, 'Busy', { fixed: true, busy: true });
    }
  }

  // One list in clock order. The phases are only labels: once a block moves around
  // your busy hours it can land anywhere, so grouping by phase would print 5pm above
  // 11am. The heading reappears wherever the day goes back into that part of itself.
  const fromWake = t => ((t - wake) % 1440 + 1440) % 1440;
  const timeline = [];
  for (const p of P) for (const b of p.blocks) timeline.push({ ...b, phase: p.name, phaseNote: p.note });
  timeline.sort((a, b) => fromWake(a.time) - fromWake(b.time) || a.seq - b.seq);
  return { timeline, bed, need, session: S, busy: wins, clashes };
}

/**
 * Turns wall-clock busy ranges into minutes-after-wake ranges, splitting any
 * range that runs back past the wake time so later maths never has to wrap.
 */
export function busyWindows(busy, wake) {
  const out = [];
  for (const w of busy || []) {
    const [from, to, label] = w;
    if (from == null || to == null) continue;
    const len = ((to - from) % 1440 + 1440) % 1440;
    if (!len) continue;
    const a = ((from - wake) % 1440 + 1440) % 1440;
    if (a + len <= 1440) out.push([a, a + len, label]);
    else { out.push([a, 1440, label]); out.push([0, a + len - 1440, label]); }
  }
  return out.sort((p, q) => p[0] - q[0]);
}

/**
 * Moves blocks out of the busy windows. A whole training session moves together,
 * because splitting a session across a school day is not a plan. Sleep does not
 * move at all: if it overlaps, that is reported back as a clash for you to decide.
 */
function shiftAroundBusy(P, wins, wake, bed, h24) {
  const clashes = [];
  if (!wins.length) return clashes;
  const all = [];
  for (const p of P) for (const b of p.blocks) { b.x = ((b.time - wake) % 1440 + 1440) % 1440; all.push(b); }

  for (const [a, z, label] of wins) {
    const hit = all.filter(b => b.x >= a && b.x < z).sort((p, q) => p.x - q.x);
    if (!hit.length) continue;
    let k = 0;
    const deltas = {};
    for (const b of hit) {
      if (b.fixed) {
        if (!clashes.some(c => c.title === b.title)) clashes.push({ title: b.title, at: b.t, label: label || 'those hours' });
        continue;
      }
      // A group moves as one, measured from its earliest block, so the whole
      // session clears the window rather than leaving the pre-training meal inside it.
      if (b.grp) {
        if (deltas[b.grp] == null) {
          const first = Math.min(...all.filter(q => q.grp === b.grp).map(q => q.x));
          deltas[b.grp] = z + k++ * 4 - first;
        }
        continue;
      }
      b.x = z + k++ * 4;
      b.moved = true;
    }
    for (const g of Object.keys(deltas)) {
      for (const b of all) if (b.grp === g) { b.x += deltas[g]; b.moved = true; }
    }
  }

  const bedX = ((bed - wake) % 1440 + 1440) % 1440;
  for (const b of all) {
    if (b.moved && b.x > bedX) b.late = true;
    b.time = wake + b.x;
    b.t = fmt(b.time, h24);
  }
  return clashes;
}

export const WEEKLY = [
  ['Every day', 'Sunscreen in the morning, retinoid at night, a walk, 7 to 9 hours of sleep.', 'wins'],
  ['Every day', 'Protein target hit. Half a plate of vegetables at two meals.', 'protein'],
  ['2 to 3 times a week', 'Direct neck work: curls and extensions, 15 to 20 slow reps. Squats and deadlifts alone did not grow the neck in one study.', 'neck-training'],
  ['2 to 3 times a week', 'Harder cardio: run, cycle, swim or sport. Baseline is 150 minutes a week of moderate activity.', 'cardio'],
  ['Weekly', 'Weigh every morning, compare weekly averages. Daily swings of 1 to 2 kg are water.', 'calories'],
  ['Every 6 to 8 weeks', 'Easier training week: halve the sets. Also a progress photo, 1.5 m away and zoomed in, front and true profile, same light.', 'measuring'],
  ['Every 4 to 8 weeks', 'Haircut. Tidy the brow edges, keep the thickness.', 'haircuts'],
  ['Every 6 months', 'Dentist. Brush 2 minutes twice a day with fluoride, floss once.', 'teeth'],
  ['Yearly', 'Doctor. Skin check if you have many moles, and ask about hair loss early if it runs in your family.', 'hair']
];
