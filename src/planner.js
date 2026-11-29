// Builds a day plan, calorie target and macros from your numbers.
// Every rule here comes from a docs page and each block names it, so nothing is invented at the UI layer.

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
  cut: { label: 'Lose fat', page: 'get-lean' },
  maintain: { label: 'Stay here', page: 'calories' },
  lean: { label: 'Build muscle slowly', page: 'muscle' }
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
  const shift = goal === 'cut' ? -Math.round(tdee * 0.18) : goal === 'lean' ? Math.round(tdee * 0.08) : 0;
  const target = Math.round((tdee + shift) / 10) * 10;
  const proteinG = Math.round(kg * (goal === 'cut' ? 2.2 : 1.8));
  const fatG = Math.round(kg * (goal === 'cut' ? 0.7 : 0.9));
  const carbG = Math.max(0, Math.round((target - proteinG * 4 - fatG * 9) / 4));
  const perWeek = goal === 'cut' ? kg * 0.0075 : goal === 'lean' ? kg * 0.003 : 0;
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
export function buildDay({ wake, train = 'Rest', age = 25, hours, trainWhen = 'evening', h24 = false, n = null }) {
  const need = hours || sleepNeed(age);
  const bed = wake - need * 60;
  const isRest = train === 'Rest';
  const S = SESSIONS[train];
  const P = [];
  const phase = (name, note) => { P.push({ name, note, blocks: [] }); return P[P.length - 1]; };
  const add = (p, time, title, detail, page, tag) => p.blocks.push({ time, t: fmt(time, h24), title, detail, page, tag });
  const mealP = n ? `about ${n.perMeal} g protein` : 'protein';

  /* ---- morning ---- */
  const am = phase('Morning', 'Light and food set the clock for tonight.');
  add(am, wake, 'Wake up', 'Same time every day, within 30 minutes, weekends included. No snooze: dozing leaves you groggier, and the body clock anchors to wake time, not bedtime.', 'sleep-morning', 'Sleep');
  add(am, wake + 10, 'Water', n ? `About ${n.waterL} L of fluid across the day. Pale yellow urine is the check.` : 'Drink to thirst across the day.', 'hydration', 'Food');
  add(am, wake + 15, 'Daylight outside', '10 minutes in sun, 20 to 30 if overcast. Works through cloud, not through a window. This is the single thing that makes you sleepy on time tonight.', 'sleep-morning', 'Sleep');
  add(am, wake + 25, 'Morning skin', 'Rinse or gentle cleanser for 30 seconds. Optional vitamin C serum on dry skin. Moisturiser. Then SPF 30+, a quarter teaspoon for face and neck, 15 minutes before going out.', 'skin-routine', 'Skin');
  add(am, wake + 40, 'Shave or tidy', 'After a warm shower when the hair is soft. Sharp blade, with the grain, light pressure. Neckline one to two fingers above the Adam\'s apple.', 'shaving', 'Grooming');
  add(am, wake + 55, 'Breakfast', `Optional to eat at all, but if you do, ${mealP} makes the daily target reachable. Add fruit or vegetables.`, 'protein', 'Food');

  /* ---- training ---- */
  const trainTime = trainWhen === 'morning' ? wake + 100 : bed - 300;
  if (!isRest) {
    const tp = phase('Training', `${train}, about ${S.mins} minutes. Stop 0 to 3 reps short of failure, 2 to 3 minutes rest on the big lifts.`);
    add(tp, trainTime - 25, 'Pre-training food', 'Carbohydrate 1 to 3 hours before helps performance. Caffeine 3 to 6 mg per kg, 30 to 60 minutes before, if it is early enough in the day.', 'meal-timing', 'Food');
    add(tp, trainTime, 'Warm up', '5 minutes easy movement, then 2 to 3 ramp-up sets on the first exercise. Technique before load.', 'training-basics', 'Train');
    S.work.forEach(([name, sets, why], i) => add(tp, trainTime + 8 + i * 8, sets ? `${name}  ${sets}` : name, why, S.page, 'Train'));
    add(tp, trainTime + S.mins, 'Post-training meal', `${mealP} plus carbohydrate. There is no 30-minute window: within a couple of hours either side is enough.`, 'meal-timing', 'Food');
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
  add(night, bed, 'Lights out', 'Room 16 to 19 °C, humidity 40 to 60%, dark enough that you cannot see your hand, under about 30 dB. Phone out of reach and face down.', 'sleep-room', 'Sleep');
  add(night, bed + 5, 'Position', 'Back sleeping puts no pressure on the face; side and stomach sleeping press it into the pillow and add sleep lines over years. Waking sweating means the room or bedding is too warm.', 'sleep-face', 'Sleep');
  add(night, wake - 30, 'If you wake in the night', 'Once or twice is normal. Awake more than about 20 minutes: get up, keep the lights low, come back when sleepy.', 'sleep-problems', 'Sleep');

  const fromWake = t => ((t - wake) % 1440 + 1440) % 1440;
  for (const p of P) p.blocks.sort((a, b) => fromWake(a.time) - fromWake(b.time));
  return { phases: P, bed, need };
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
