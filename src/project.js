// Works out where you are, where the BMI band says you are going, and how long it
// takes at a rate that does not cost you muscle. Every constant here is named with
// where it comes from, because a projection that hides its assumptions is a guess
// with extra decimal places.

export const TRAINED = {
  new: { label: 'Less than a year', rate: 0.0125, note: 'Beginner' },
  mid: { label: 'One to three years', rate: 0.0075, note: 'Intermediate' },
  adv: { label: 'Three years or more', rate: 0.00375, note: 'Advanced' }
};

// Energy in a kilogram of tissue. Fat is about 7700 kcal/kg. Lean tissue is mostly
// water and costs far less, roughly 1800 kcal/kg, which is why a surplus puts on
// weight so much faster per calorie than a deficit takes it off.
const KCAL_FAT = 7700;
const KCAL_LEAN = 1800;
// Losing with enough protein and hard lifting, most of what goes is fat.
const CUT_FAT_SHARE = 0.9;
// Gaining, a realistic split for a slow surplus is more lean than fat.
const GAIN_LEAN_SHARE = 0.6;
const kcalPerKgLost = CUT_FAT_SHARE * KCAL_FAT + (1 - CUT_FAT_SHARE) * KCAL_LEAN;
const kcalPerKgGained = GAIN_LEAN_SHARE * KCAL_LEAN + (1 - GAIN_LEAN_SHARE) * KCAL_FAT;

// Adaptive thermogenesis: expenditure falls further than the weight loss alone
// predicts. The size is argued over and some of it fades once weight is stable, so
// this uses a deliberately modest 10%, reached over about 16 weeks of deficit.
const ADAPT_MAX = 0.10;
const ADAPT_WEEKS = 16;

// Where a face stops changing much from fat loss alone. Not a competition figure.
const TARGET_BF = { male: 12, female: 22 };
// Fat-free mass index. 25 is roughly the 97th percentile of drug-free potential
// from Kouri 1995, not a wall: drug-tested athletes above it have been reported.
const FFMI_HIGH = 25;

export const mifflin = ({ sex, age, kg, cm }) =>
  Math.round(10 * kg + 6.25 * cm - 5 * age + (sex === 'female' ? -161 : 5));

/**
 * Body fat from BMI, age and sex: Deurenberg 1991, n=1229, aged 7 to 83.
 * Adults R² 0.79 with a standard error of 4.1 percentage points; under 18 it is a
 * separate and much weaker equation, R² 0.38 and 4.4 points. It overestimates in
 * obese subjects, and 4 points either way is the width of a whole physique.
 */
export function bodyComp({ sex = 'male', age = 25, kg, cm }) {
  if (!kg || !cm) return null;
  const h = cm / 100;
  const bmi = kg / (h * h);
  const s = sex === 'female' ? 0 : 1;
  const child = age < 18;
  const raw = child
    ? 1.51 * bmi - 0.70 * age - 3.6 * s + 1.4
    : 1.20 * bmi + 0.23 * age - 10.8 * s - 5.4;
  const bf = Math.min(60, Math.max(3, raw));
  const lbm = kg * (1 - bf / 100);
  const ffmi = lbm / (h * h);
  return {
    bmi: Math.round(bmi * 10) / 10,
    bf: Math.round(bf * 10) / 10,
    bfErr: child ? 4.4 : 4.1,
    child,
    lbm: Math.round(lbm * 10) / 10,
    fatKg: Math.round((kg - lbm) * 10) / 10,
    ffmi: Math.round(ffmi * 10) / 10,
    // Lean mass at the high-percentile FFMI, and what is left between here and it.
    ffmiHigh: FFMI_HIGH,
    leanCeiling: Math.round(FFMI_HIGH * h * h * 10) / 10,
    leanHeadroom: Math.round((FFMI_HIGH * h * h - lbm) * 10) / 10
  };
}

/**
 * Simulates the next year a week at a time rather than dividing a total by a rate.
 * Every week the weight changes, so BMR changes, so the target changes: a flat
 * figure held for six months is the reason people stall and assume it stopped
 * working. On a deficit the expenditure is also discounted for adaptation.
 */
export function project({ sex = 'male', age = 25, kg, cm, activityF = 1.6, goal = 'lean', trained = 'mid' }) {
  if (!kg || !cm) return null;
  const h = cm / 100;
  const comp = bodyComp({ sex, age, kg, cm });
  const rate = (TRAINED[trained] || TRAINED.mid).rate;

  // Where this is going.
  let goalKg, goalLabel, goalBf = null;
  if (goal === 'cut') {
    // Hold the lean mass you have, bar a little, and take the fat down to a figure
    // where the face has stopped changing from fat loss. That is the target weight,
    // not a round BMI number, because two people at one BMI look nothing alike.
    goalBf = TARGET_BF[sex] || TARGET_BF.male;
    goalKg = (comp.lbm * 0.97) / (1 - goalBf / 100);
    goalLabel = `${goalBf}% body fat`;
  } else if (goal === 'gain') {
    goalKg = 20.0 * h * h; // middle of the healthy range, not the bottom edge
    goalLabel = 'BMI 20';
  }

  // Weekly target rate: on a cut a share of bodyweight, on a gain whatever the
  // muscle can actually be built at, since calories above that only add fat.
  const weeklyTarget = goal === 'cut' ? kg * 0.0075 : (kg * rate) / 4.345;
  if (goal === 'lean') {
    // Already in range: the target is a year of lean mass, not a weight. Derived
    // from the weekly rate so the simulation and the target cannot disagree.
    goalKg = kg + weeklyTarget * 52;
    goalLabel = 'a year of lifting';
  }
  goalKg = Math.round(goalKg * 10) / 10;

  // Three years, not one. A large amount to lose genuinely takes longer than a
  // year, and stopping the simulation at 52 weeks reported "no milestones at all"
  // for exactly the people with the most to show.
  const HORIZON = 156;
  const weeks = [];
  let w = kg, adapt = 0, hit = null;
  for (let i = 1; i <= HORIZON; i++) {
    const bmr = mifflin({ sex, age, kg: w, cm });
    const tdee = bmr * activityF;
    if (goal === 'cut') adapt = Math.min(ADAPT_MAX, (ADAPT_MAX * i) / ADAPT_WEEKS);
    const effTdee = tdee * (1 - adapt);
    // The calories that produce the target rate this week, not a fixed number.
    const perDay = (weeklyTarget * (goal === 'cut' ? kcalPerKgLost : kcalPerKgGained)) / 7;
    let intake, delta;
    if (hit) {
      // Target reached: hold. Without this the simulation carried on cutting for
      // three years and cheerfully reported the week you pass into underweight.
      intake = effTdee;
      delta = 0;
    } else {
      intake = goal === 'cut' ? effTdee - perDay : effTdee + perDay;
      // Never below this week's BMR, which falls as you do, so the deficit
      // self-limits rather than running away as the weight comes off.
      if (goal === 'cut') intake = Math.max(bmr, intake);
      delta = ((intake - effTdee) * 7) / (goal === 'cut' ? kcalPerKgLost : kcalPerKgGained);
    }
    w = w + delta;
    const bmiNow = w / (h * h);
    weeks.push({
      week: i, kg: Math.round(w * 10) / 10, bmi: Math.round(bmiNow * 10) / 10,
      // Rounded up, so a displayed figure is never under the floor it was clamped to.
      intake: Math.ceil(intake / 10) * 10, tdee: Math.round(effTdee / 10) * 10,
      bmr: Math.round(bmr), adapt: Math.round(adapt * 100)
    });
    if (!hit && (goal === 'cut' ? w <= goalKg : w >= goalKg)) hit = i;
  }

  const done = new Date();
  done.setDate(done.getDate() + (hit || HORIZON) * 7);
  const floor = mifflin({ sex, age, kg, cm });
  const leanGain = goal === 'cut' ? 0 : Math.round(kg * rate * 12 * 10) / 10;

  return {
    ...comp, goal, goalKg, goalLabel, goalBf,
    toGo: Math.round(Math.abs(goalKg - kg) * 10) / 10,
    weeklyTarget: Math.round(weeklyTarget * 100) / 100,
    monthlyPct: Math.round(rate * 1000) / 10,
    trainedNote: (TRAINED[trained] || TRAINED.mid).note,
    weeks, hit, reached: hit != null,
    when: hit ? done : null,
    months: hit ? Math.round((hit / 4.345) * 10) / 10 : null,
    leanGain,
    // Twelve months of lifting against what is left before the high percentile.
    yearVsHeadroom: comp.leanHeadroom > 0 ? Math.round((leanGain / comp.leanHeadroom) * 100) : null,
    adaptEnd: goal === 'cut' ? ADAPT_MAX * 100 : 0,
    floor,
    kcalPerKgLost: Math.round(kcalPerKgLost),
    kcalPerKgGained: Math.round(kcalPerKgGained)
  };
}

/** Milestones worth showing rather than 52 rows of near-identical numbers. */
export function milestones(p) {
  if (!p) return [];
  const out = [];
  // Only bands you cross on the way to the target, and only in the useful
  // direction: coming down, passing 18.5 is not a milestone, it is a mistake.
  const bands = p.goal === 'cut' ? [30, 25] : [18.5, 20];
  const upto = p.hit || p.weeks.length;
  for (const b of bands) {
    const i = p.weeks.findIndex(w => w.week <= upto && (p.goal === 'cut' ? w.bmi < b : w.bmi > b));
    const before = p.goal === 'cut' ? p.bmi > b : p.bmi < b;
    if (i >= 0 && before) out.push({ kind: 'band', label: `Out of BMI ${b}`, week: p.weeks[i].week, kg: p.weeks[i].kg });
  }
  if (p.reached) out.push({ kind: 'goal', label: `${p.goalKg} kg, ${p.goalLabel}`, week: p.hit, kg: p.goalKg });
  return out.sort((a, b) => a.week - b.week);
}
