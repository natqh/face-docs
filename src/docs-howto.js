// Puts the planner's step-by-step instructions onto the docs pages they came from,
// so a page explains the mechanism and then tells you how to actually do the thing.
// Single-sourced: the planner and the docs render the same steps, so they cannot drift.

import { STEPS, WHAT } from './planner-steps.js';

// page id -> the step lists that belong on it, in the order they should read.
const MAP = {
  'sleep-morning': ['Wake up', 'Daylight outside'],
  'sleep-timing': ['No naps after this'],
  'sleep-room': ['Room ready', 'Lights out'],
  'sleep-evening': ['Last large meal', 'Warm shower', 'Wind-down'],
  'sleep-face': ['Position', 'Drain it'],
  'sleep-problems': ['If you wake in the night', 'Side, and check the nose'],
  light: ['Screens down, lights dim', 'Light first, caffeine after'],
  calories: ['Weigh in'],
  protein: ['Breakfast'],
  'food-skin-hair': ['Lunch'],
  hydration: ['Water'],
  'caffeine-alcohol': ['Last caffeine', 'Last alcohol, if any'],
  'meal-timing': ['Pre-training food', 'Post-training meal'],
  'training-basics': ['Warm up'],
  'neck-training': ['Neck work'],
  posture: ['Posture reset', 'Thoracic opener', 'Second posture reset'],
  cardio: ['Walk', 'Short walk'],
  recovery: ['No lifting', 'Longer walk or sport'],
  'skin-routine': ['Morning skin', 'Night skin', 'Barrier repair'],
  'skin-strengths': ['Vitamin C, then SPF'],
  sunscreen: ['Reapply sunscreen'],
  'c-tretinoin': ['Retinoid, properly'],
  acne: ['Benzoyl peroxide or adapalene', 'Wash after sweating, change the pillowcase'],
  'skin-types': ['Gentle, and mineral SPF'],
  'dark-circles': ['Cold, 2 minutes'],
  shaving: ['Shave or tidy'],
  'hair-care': ['Wash and scalp care'],
  'how-hair': ['Scalp check'],
  'forum-hair': ['Shedding, first question'],
  teeth: ['Brush, 2 minutes', 'Brush and floss'],
  'forum-maxilla': ['Tongue and jaw posture'],
  'forum-jaw': ['Chewing, if you do it']
};

// A few headings read oddly away from a time of day, so they get a page-side name.
const RENAME = {
  'Wake up': 'Getting up',
  'No naps after this': 'Napping, if you nap',
  'Room ready': 'Setting the room up',
  'Lights out': 'The room at lights out',
  'Last large meal': 'The last meal of the day',
  'Warm shower': 'The evening shower',
  Position: 'Sleeping position',
  'Drain it': 'A puffy face in the morning',
  'Screens down, lights dim': 'Evening light',
  'Light first, caffeine after': 'Morning light and the first coffee',
  'Weigh in': 'Weighing yourself',
  Breakfast: 'Breakfast',
  Lunch: 'Building a plate',
  Water: 'Drinking across the day',
  'Last caffeine': 'The caffeine cut-off',
  'Last alcohol, if any': 'Alcohol, if you drink',
  'Pre-training food': 'Eating before training',
  'Post-training meal': 'Eating after training',
  'Warm up': 'Warming up',
  'Neck work': 'Training the neck',
  'Posture reset': 'The desk reset',
  'Thoracic opener': 'Opening the upper back',
  'Second posture reset': 'A second reset later on',
  Walk: 'The daily walk',
  'Short walk': 'The walk after lifting',
  'No lifting': 'Taking the rest day properly',
  'Longer walk or sport': 'Active recovery',
  'Morning skin': 'The morning routine',
  'Night skin': 'The night routine',
  'Barrier repair': 'Repairing a stripped barrier',
  'Vitamin C, then SPF': 'Using vitamin C',
  'Reapply sunscreen': 'Reapplying through the day',
  'Retinoid, properly': 'Starting a retinoid',
  'Benzoyl peroxide or adapalene': 'Using benzoyl peroxide or adapalene',
  'Wash after sweating, change the pillowcase': 'The rest of it',
  'Gentle, and mineral SPF': 'A routine for reactive skin',
  'Cold, 2 minutes': 'Working out which kind you have',
  'Shave or tidy': 'Shaving without irritation',
  'Wash and scalp care': 'Washing and treating the scalp',
  'Scalp check': 'Tracking it month to month',
  'Shedding, first question': 'Working out which kind it is',
  'Brush, 2 minutes': 'Brushing',
  'Brush and floss': 'Flossing',
  'Tongue and jaw posture': 'Holding the position',
  'Chewing, if you do it': 'Chewing safely'
};

const BASE = Object.fromEntries(
  Object.entries(MAP).map(([id, titles]) => [
    id,
    titles.filter(t => STEPS[t]).map(t => [RENAME[t] || t, STEPS[t]])
  ]).filter(([, v]) => v.length)
);

// A movement glossary. Someone reading "Row 4 x 8-12" in the planner needs to know
// what a row is before any form cue means anything, so the same WHAT entries the
// planner uses are listed here under the page that teaches the session.
const LABEL = {
  squat: 'Squat', 'leg press': 'Leg press', 'split squat': 'Split squat',
  romanian: 'Romanian deadlift', 'hip thrust': 'Hip thrust',
  'incline press': 'Incline press', 'overhead press': 'Overhead press',
  'pull-up': 'Pull-up', pulldown: 'Lat pulldown', row: 'Row',
  'face pull': 'Face pull', 'lateral raise': 'Lateral raise',
  curl: 'Biceps curl', triceps: 'Triceps pushdown or overhead extension',
  'calf raise': 'Calf raise', 'neck curl': 'Neck curl and extension',
  abs: 'Abs', 'push-up': 'Push-up', 'pike push-up': 'Pike push-up',
  'inverted row': 'Inverted row and door-bar pull-up', walk: 'Walk'
};

const GYM = ['squat', 'leg press', 'romanian', 'hip thrust', 'incline press',
  'overhead press', 'pull-up', 'pulldown', 'row', 'face pull', 'lateral raise',
  'curl', 'triceps', 'calf raise', 'neck curl', 'abs'];
const HOME = ['push-up', 'pike push-up', 'inverted row', 'split squat',
  'hip thrust', 'neck curl', 'abs', 'walk'];

// Third element marks the fold as reference rather than a step list, so twenty
// exercises do not all open at once on the page.
const glossary = keys => keys.map(k => {
  const w = (WHAT.find(([key]) => key === k) || [])[1];
  return w && [LABEL[k] || k, [w.is, w.kit, w.swap, w.start], 'ref'];
}).filter(Boolean);

export const HOWTO = {
  ...BASE,
  'training-basics': [...(BASE['training-basics'] || []), ...glossary(GYM)],
  'home-training': [...(BASE['home-training'] || []), ...glossary(HOME)]
};
