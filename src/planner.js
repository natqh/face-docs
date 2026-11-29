// Builds a day plan from a wake time and a weekly split.
// Every timing rule here comes from a docs page, and each block says which one, so nothing is invented at the UI layer.

export const SPLITS = {
  'full-3': { label: '3 days, full body', days: ['Full body', 'Rest', 'Full body', 'Rest', 'Full body', 'Rest', 'Rest'] },
  'ul-4': { label: '4 days, upper and lower', days: ['Upper', 'Lower', 'Rest', 'Upper', 'Lower', 'Rest', 'Rest'] },
  'ppl-5': { label: '5 days, push pull legs', days: ['Push', 'Pull', 'Legs', 'Rest', 'Push', 'Pull', 'Rest'] },
  'ppl-6': { label: '6 days, push pull legs twice', days: ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs', 'Rest'] },
  home: { label: '3 days, no gym', days: ['Home full body', 'Rest', 'Home full body', 'Rest', 'Home full body', 'Rest', 'Rest'] }
};

export const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// what each session trains, and which docs page it comes from
export const SESSIONS = {
  'Full body': { page: 'training-basics', work: ['Squat or leg press 3 x 6-12', 'Bench or incline press 3 x 6-12', 'Row 3 x 8-12', 'Lateral raise 3 x 12-20', 'Face pull 2 x 15-20', 'Neck curl and extension 2 x 15-20'] },
  'Home full body': { page: 'home-training', work: ['Split squat 3 x 8-12 each leg', 'Push-up, feet raised 3 x max-2', 'Door-bar pull-up or inverted row 3 x max-2', 'Band lateral raise 3 x 15-20', 'Single-leg hip thrust 3 x 10-15', 'Neck curl 2 x 15-20'] },
  Upper: { page: 'train-frame', work: ['Overhead press 3 x 6-10', 'Pull-up or pulldown 4 x 6-12', 'Incline press 3 x 6-12', 'Row 3 x 8-12', 'Lateral raise 4 x 12-20', 'Face pull 3 x 15-20'] },
  Lower: { page: 'train-rest', work: ['Squat 4 x 6-12', 'Romanian deadlift 3 x 8-12', 'Hip thrust 3 x 8-15', 'Calf raise 4 x 10-20', 'Abs 3 x 10-20'] },
  Push: { page: 'train-rest', work: ['Incline press 4 x 6-12', 'Overhead press 3 x 6-10', 'Lateral raise 4 x 12-20', 'Triceps pushdown 3 x 10-15'] },
  Pull: { page: 'train-frame', work: ['Pull-up or pulldown 4 x 6-12', 'Row 4 x 8-12', 'Face pull 3 x 15-20', 'Curl 3 x 8-15', 'Neck work 2 x 15-20'] },
  Legs: { page: 'train-rest', work: ['Squat 4 x 6-12', 'Romanian deadlift 3 x 8-12', 'Leg press or split squat 3 x 8-15', 'Calf raise 4 x 10-20'] },
  Rest: { page: 'recovery', work: ['No lifting', 'Walk, and anything easy you enjoy'] }
};

const pad = n => String(n).padStart(2, '0');
const fmt = (mins, h24) => {
  let m = ((mins % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60), mm = m % 60;
  if (h24) return `${pad(h)}:${pad(mm)}`;
  const ampm = h < 12 ? 'am' : 'pm';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${pad(mm)} ${ampm}`;
};
export const parseTime = str => {
  const m = /^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i.exec((str || '').trim());
  if (!m) return null;
  let h = +m[1];
  const mm = m[2] ? +m[2] : 0;
  const ap = (m[3] || '').toLowerCase();
  if (ap === 'pm' && h < 12) h += 12;
  if (ap === 'am' && h === 12) h = 0;
  if (h > 23 || mm > 59) return null;
  return h * 60 + mm;
};

// sleep need by age, from the sleep-timing page
export const sleepNeed = age => (age && age < 18 ? 9 : 8);

/**
 * Build one day.
 * wake: minutes after midnight. train: session name. opts: { age, hours, trainWhen, workStart, workEnd }
 * Returns blocks of { time, title, detail, page }.
 */
export function buildDay({ wake, train = 'Rest', age = 25, hours, trainWhen = 'evening', h24 = false }) {
  const need = hours || sleepNeed(age);
  const bed = wake - need * 60;                    // lights out
  const windDown = bed - 60;                       // screens down, dim light
  const lastBigMeal = bed - 150;                   // 2.5 h before bed
  const lastAlcohol = bed - 210;
  const lastCaffeine = bed - 540;                  // 9 h before bed
  const isRest = train === 'Rest';
  const b = [];
  const add = (time, title, detail, page) => b.push({ time, t: fmt(time, h24), title, detail, page });

  add(wake, 'Wake up', 'Same time every day, within 30 minutes, weekends included. No snooze: the body clock anchors to wake time.', 'sleep-morning');
  add(wake + 15, 'Daylight outside', '10 minutes in sun, 20 to 30 if overcast. This is what makes you sleepy on time tonight.', 'sleep-morning');
  add(wake + 20, 'Morning skin', 'Rinse or gentle cleanser, moisturiser, then SPF 30+: a quarter teaspoon for face and neck.', 'skin-routine');
  add(wake + 45, 'Breakfast with protein', 'Optional to eat, but if you do, 30 to 40 g of protein makes the daily target reachable.', 'protein');

  if (trainWhen === 'morning' && !isRest) {
    add(wake + 90, 'Train: ' + train, SESSIONS[train].work.join(' • '), SESSIONS[train].page);
    add(wake + 210, 'Post-training meal', 'Protein and carbohydrate. No 30-minute window: within a couple of hours is fine.', 'meal-timing');
  } else {
    add(wake + 150, 'Walk', '20 to 30 minutes. Steps are the easiest part of the deficit and they help you sleep.', 'cardio');
  }

  add(wake + 300, 'Lunch', 'Protein plus half a plate of vegetables. Colour on the plate becomes colour in the skin over weeks.', 'food-skin-hair');
  add(lastCaffeine, 'Last caffeine', 'Half is still in your blood 5 to 6 hours later, a quarter after 10 to 12.', 'caffeine-alcohol');
  add(wake + 420, 'Posture reset', 'Chin tucks, 10 slow reps. Head back over the shoulders. Screen up to eye height.', 'posture');

  if (trainWhen !== 'morning' && !isRest) {
    add(bed - 300, 'Train: ' + train, SESSIONS[train].work.join(' • '), SESSIONS[train].page);
    add(bed - 240, 'Walk home or 15 minute walk', 'Light movement after lifting helps recovery.', 'recovery');
  } else if (isRest) {
    add(bed - 300, 'Rest day movement', 'A longer walk, a sport, or nothing. No lifting.', 'recovery');
  }

  add(lastBigMeal, 'Last large meal', 'A full stomach within 2 to 3 hours of bed raises body temperature and reflux.', 'sleep-evening');
  add(lastAlcohol, 'Last alcohol, if any', 'It speeds sleep onset, then breaks up the second half of the night.', 'caffeine-alcohol');
  add(bed - 90, 'Warm shower', '10 minutes. You cool down afterwards, which is the signal to sleep. About 10 minutes faster to fall asleep in pooled studies.', 'sleep-evening');
  add(bed - 75, 'Night skin', 'Cleanser, retinoid (one pea for the whole face, on dry skin), moisturiser over it.', 'skin-routine');
  add(windDown, 'Screens down, lights dim', 'Under about 50 lux, warm lamps not ceiling lights. Bright light delays the sleep hormone.', 'light');
  add(bed - 30, 'Wind-down', 'The same thing every night: read, stretch, plan tomorrow. Routine becomes the cue.', 'sleep-evening');
  add(bed, 'Lights out', `Room 16 to 19 °C, dark enough that you cannot see your hand, phone out of reach. Target ${need} hours.`, 'sleep-room');

  // order from wake time onward, so blocks that fall after midnight still land at the end
  const fromWake = t => ((t - wake) % 1440 + 1440) % 1440;
  return b.sort((x, y) => fromWake(x.time) - fromWake(y.time));
}

// things that are not tied to a clock
export const WEEKLY = [
  ['Every day', 'Sunscreen in the morning, retinoid at night, 7 to 9 hours of sleep, a walk.', 'wins'],
  ['Most days', '1.6 to 2.2 g of protein per kg of bodyweight. Half a plate of vegetables at two meals.', 'protein'],
  ['2 to 3 times a week', 'Direct neck work. About 13% more neck muscle in 12 weeks in one study.', 'neck-training'],
  ['Weekly', 'Weigh yourself each morning, compare weekly averages, not daily numbers.', 'calories'],
  ['Every 4 to 8 weeks', 'Haircut. Tidy brows, keeping the thickness.', 'haircuts'],
  ['Every 6 to 8 weeks', 'Take a progress photo: 1.5 m away, zoomed in, front and true profile, same light.', 'measuring'],
  ['Every 6 months', 'Dentist. Brush twice daily and floss in between.', 'teeth'],
  ['Yearly', 'Doctor, and a skin check if you have many moles.', 'skin']
];

export { fmt };
