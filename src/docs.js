// Docs content. Kept short on purpose: one line of "what", a numbers table, a few points.
// Fields (all optional except id, title, cat, what):
//   typical / forum / how  -> the numbers table, and a row in the overview table
//   rows   -> extra two-column table: [left, right]
//   points -> short bullets
//   works  -> ranked table: [method, what it does]
//   risks, skip -> bullets
//   img    -> key into IMAGES, skull -> part to open on the 3D skull
// Text may link with [[page-id]] or [[page-id|text]]. "Forum" numbers are the ones posted on looksmax.org.

import { EXTRA_PAGES, MORE } from './docs-more.js';
import { EXTRA_PAGES_2 } from './docs-extra.js';
import { METHOD_PAGES } from './docs-methods.js';
import { DEEP_PAGES, RECAT } from './docs-deep.js';
import { DEPTH, XROWS } from './docs-depth.js';
import { DEPTH2, XROWS2 } from './docs-depth2.js';
import { FORUM_PAGES_2, EYE_ROWS } from './docs-forum2.js';
import { SAFE, SAFE_NOTE } from './docs-safe.js';
import { FORUM_PAGES_3 } from './docs-forum3.js';
import { COMPOUND_PAGES } from './docs-compounds.js';
export { SAFE_NOTE };

export const CATS = [
  ['start', 'Start'], ['face', 'Proportions'], ['eyes', 'Eyes'], ['mid', 'Midface'], ['jaw', 'Jaw and chin'], ['profile', 'Side profile'], ['body', 'Body'],
  ['sleep', 'Sleep'], ['nutrition', 'Nutrition'], ['training', 'Training'], ['sun', 'Sun and light'], ['life', 'Other habits'],
  ['improve', 'Improve'], ['methods', 'Forum methods'], ['skinhair', 'Skin and hair'], ['style', 'Style and presence'], ['proc', 'Procedures'],
  ['drugs', 'Hormones and drugs'], ['compounds', 'Compounds in depth'], ['science', 'How it works'], ['inside', "What's inside"]
];

// Real photographs and X-rays from Wikimedia Commons, loaded from there.
// menu groups: each heading gathers several categories
export const GROUPS = [
  ['Start', ['start']],
  ['Measurements', ['face', 'eyes', 'mid', 'jaw', 'profile', 'body']],
  ['Lifestyle', ['sleep', 'nutrition', 'training', 'sun', 'life']],
  ['Improving', ['improve', 'methods', 'skinhair', 'style', 'proc']],
  ['Science', ['drugs', 'compounds', 'science', 'inside']]
];

const C = 'https://commons.wikimedia.org/wiki/File:';
export const IMAGES = {
  ceph: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Cephalometric_radiograph.JPG/960px-Cephalometric_radiograph.JPG',
    alt: 'Side X-ray of a head', note: 'A side X-ray (cephalogram). Orthodontists take jaw and profile angles from this, on bone.', by: 'ANUG, CC BY-SA 4.0', page: C + 'Cephalometric_radiograph.JPG' },
  cranium: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Cranium_-_lateral_view.jpg/960px-Cranium_-_lateral_view.jpg',
    alt: 'Human skull seen from the side', note: 'A real skull from the side: brow ridge, cheekbone, upper jaw.', by: 'MAKY.OREL, CC0', page: C + 'Cranium_-_lateral_view.jpg' },
  jawbone: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Human_jawbone_left.jpg/960px-Human_jawbone_left.jpg',
    alt: 'Human lower jaw bone seen from the left', note: 'A real lower jaw. Upright part = ramus. Corner = gonial angle. Front = chin.', by: 'Gregory F. Maxwell, GFDL 1.2', page: C + 'Human_jawbone_left.jpg' },
  hand: { src: 'https://upload.wikimedia.org/wikipedia/commons/7/78/Hand_Altersbestimmung.png',
    alt: 'X-ray of a hand used to read bone age', note: 'Hand X-ray. Doctors read growth plates from this to tell if you can still grow.', by: 'eigen, CC BY-SA 4.0', page: C + 'Hand_Altersbestimmung.png' },
  eye: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Human_eye_close_up%2C_anterior_view.jpg/960px-Human_eye_close_up%2C_anterior_view.jpg',
    alt: 'Close-up of a human eye', note: 'Inner corner, outer corner, upper lid and the white under the iris are what the eye measures use.', by: 'Rapidreflex, CC BY-SA 4.0', page: C + 'Human_eye_close_up,_anterior_view.jpg' },
  teeth: { src: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Before_and_After_Photos_following_Orthodontic_Treatment_-_Teeth_Braces.jpg',
    alt: 'Teeth before and after braces', note: 'The same teeth before and after braces.', by: 'Jeffrey Dorfman, CC BY-SA 3.0', page: C + 'Before_and_After_Photos_following_Orthodontic_Treatment_-_Teeth_Braces.jpg' }
};

const BASE_PAGES = [
  /* ---------------- start ---------------- */
  { id: 'overview', title: 'All the numbers', cat: 'start', sheet: true,
    what: 'Every face and body measure the forums use, in one table. "Typical" is what real people measure. "Forum" is what looksmax.org calls ideal.',
    points: ['Forum numbers are copied between threads with no source, and threads disagree. Treat them as opinion.',
             'No single number makes a face. People judge the whole thing at once.',
             'Most of these cannot change without surgery. What can change is in [[wins|Improve]].'] },
  { id: 'measuring', title: 'How to measure', cat: 'start',
    what: 'Selfies give wrong numbers. A close camera makes the nose about 30% wider and shrinks the jaw.',
    rows: [['Distance', '1.5 m or more, then zoom in'], ['Height', 'Camera at eye level'], ['Head', 'Level: ear hole and under-eye rim on one horizontal line'], ['Face', 'Relaxed, lips closed'], ['Front shot', 'Both ears show equally'], ['Side shot', 'True 90°, far eye hidden']],
    points: ['Angles and ratios need no ruler. Any image editor with an angle tool works.',
             'A photo measures skin. Only an X-ray measures bone.'], img: 'ceph' },

  /* ---------------- proportions ---------------- */
  { id: 'harmony', title: 'Harmony', cat: 'face',
    what: 'How well the features fit each other. No feature far too big or small for the rest.',
    points: ['People see a face as one pattern, not a list of parts.', 'Fix the one feature furthest from normal first.', 'Forum "harmony scores" only measure distance from forum numbers.'] },
  { id: 'averageness', title: 'Averageness', cat: 'face',
    what: 'Faces with average proportions are rated more attractive. The best-proven finding in face research.',
    points: ['Average means nothing far too big, small, wide or narrow. It does not mean plain.', 'Top-rated faces are near average, plus a few standout features.', 'So: bring outliers toward normal before chasing extremes.'] },
  { id: 'thirds', title: 'Facial thirds', cat: 'face', typical: 'Roughly equal, lower third a little longer in men', forum: '32.5% / 32.5% / 34%', how: 'Hairline to brow, brow to nose base, nose base to chin',
    what: 'The face split into three heights.',
    points: ['Tall top third: usually the hairline. See [[hair]].', 'Long middle third: reads as a long face. See [[midface-ratio]].', 'Short bottom third: usually a small chin. See [[chin]].'] },
  { id: 'fifths', title: 'Facial fifths', cat: 'face', typical: 'Rarely exact', forum: 'Five equal widths', how: 'Face width = 5 eye widths. Gap between eyes = 1 eye. Nose width = that gap',
    what: 'The face split into five widths, each one eye wide.',
    points: ['Good for spotting eyes set close or wide, and a wide or narrow nose.', 'Nose width varies by ancestry, so the rule fits some groups better.'] },
  { id: 'symmetry', title: 'Symmetry', cat: 'face', typical: 'Everyone is slightly uneven', forum: 'Perfect', how: 'Compare left and right on a straight front photo',
    what: 'How closely the two halves of the face match.',
    points: ['Real effect on ratings, but small.', 'You notice your own more because a photo flips what you see in the mirror.', 'Chin clearly off-centre plus a bad bite: see an orthodontist.'] },
  { id: 'dimorphism', title: 'Masculine and feminine', cat: 'face',
    what: 'How male or female a face reads.',
    rows: [['Male-typical', 'Brow ridge, wide jaw, thick low brows, longer lower face'], ['Female-typical', 'Full lips, large eyes, small nose and chin, smooth forehead']],
    points: ['Feminine faces are preferred in women very consistently.', 'For men, studies are split. More masculine is not always rated better.', 'Beard, brows and body fat all shift it.'] },
  { id: 'golden-ratio', title: 'Golden ratio', cat: 'face', forum: '1.618 (or 0.62)', how: 'Used for lips, mouth to nose, ramus to jaw',
    what: 'The claim that 1.618 is the proportion of beauty.',
    points: ['When attractive faces are measured, most ratios are not 1.618.', 'Any forum target ending in .62 comes from this. Treat it as tradition.'] },

  /* ---------------- eyes ---------------- */
  { id: 'canthal-tilt', title: 'Canthal tilt', cat: 'eyes', typical: '+2° to +8°', forum: '+4° to +6°', how: 'Line from inner to outer eye corner, against the line through both pupils',
    what: 'The slope of the eye. Positive means the outer corner sits higher.', img: 'eye',
    points: ['Drops with age, which is why upward reads as young.', 'Tilting your head changes the reading.', 'Flat or slightly negative is normal and common on attractive faces.', 'Only surgery changes it, and results are hard to undo.'] },
  { id: 'eye-spacing', title: 'Eye spacing', cat: 'eyes', typical: 'Pupils about 63 mm apart', forum: 'ESR 0.45 to 0.47', how: 'ESR = pupil distance ÷ cheekbone width',
    what: 'How far apart the eyes sit for the width of the face.',
    points: ['ESR is a forum invention. No study backs a target.', 'Cannot change. Glasses and brow shape change how it looks.'] },
  { id: 'eye-shape', title: 'Eye shape', cat: 'eyes', typical: 'About 30 mm long, 10 mm high', forum: 'Length ÷ height 3.0 to 3.5', how: 'Width of the eye opening ÷ its height',
    what: 'How long and narrow the eye opening is.',
    points: ['"Hunter eyes": deep-set, long, hooded. "Prey eyes": round and open. Forum slang.', 'For women, studies favour larger, open eyes.', 'A lid drooping over the pupil is ptosis and can be treated.'] },
  { id: 'eyelid-exposure', title: 'Eyelid and scleral show', cat: 'eyes', typical: 'Some lid shows. Lower lid touches the iris', forum: 'Little lid, no white under the iris', how: 'Look straight ahead. Check lid skin above the lashes and white below the iris',
    what: 'How much upper lid and how much white of the eye is visible.',
    points: ['White under the iris comes from little bone under the eye, a loose lower lid, or bad eyelid surgery.', 'New bulging or white showing can be thyroid eye disease. See a doctor.'] },
  { id: 'under-eye', title: 'Under-eye support', cat: 'eyes', skull: 'cheekbones', typical: 'Cheek level with or ahead of the eye', forum: 'Cheek clearly ahead', how: 'Side view: is the cheek in front of the eyeball or behind it',
    what: 'How much bone sits under the eye.',
    points: ['Less bone means hollows, bags and white showing earlier.', 'Helps: sleep, lower body fat (a little), filler or implants.', 'Forum methods for this area: [[forum-eyes]], [[bonesmashing]].'] },
  { id: 'eyebrows', title: 'Eyebrows', cat: 'eyes', skull: 'browridge',
    what: 'The cheapest feature to change.',
    rows: [['Male-typical', 'Low, straight, thick'], ['Female-typical', 'Higher, arched, thinner']],
    points: ['Tidy the edges, keep the thickness. Over-plucked brows often do not grow back.', 'Tint adds contrast to fair brows.', 'The bone under the brow only changes with surgery.'] },

  /* ---------------- midface ---------------- */
  { id: 'midface-ratio', title: 'Midface ratio', cat: 'mid', skull: 'maxilla', typical: 'About 0.95 to 1.05', forum: '1.0', how: 'Pupil distance ÷ height from pupils to top of upper lip',
    what: 'How long or compact the middle of the face is.',
    points: ['Above 1.0 is "compact", below 0.95 is "long". Forum-made measure.', 'Tilting the chin down fakes a better number.'] },
  { id: 'fwhr', title: 'FWHR', cat: 'mid', skull: 'cheekbones', typical: '1.7 to 1.9', forum: '1.8 to 2.0', how: 'Cheekbone width ÷ height from brow to upper lip',
    what: 'Facial width-to-height ratio: how wide and short the face is.',
    points: ['Wider faces look more dominant. That part holds up.', 'Not shown to be more attractive.', 'Body fat raises it, so it partly measures weight.'] },
  { id: 'cheekbones', title: 'Cheekbones', cat: 'mid', skull: 'cheekbones', typical: 'About 130 to 140 mm wide in men', forum: 'Widest part of the face, set high', how: 'Width between the widest points under the eyes',
    what: 'Width, height and forward projection of the cheekbones.', img: 'cranium',
    points: ['"High" means the peak sits close under the eye.', 'Fat hides them. Getting lean is the biggest change.', 'Filler or implants add projection.'] },
  { id: 'maxilla', title: 'Upper jaw (maxilla)', cat: 'mid', skull: 'maxilla', typical: 'SNA about 82° on X-ray', forum: '"Forward growth"', how: 'Orthodontist, side X-ray',
    what: 'How far forward the upper jaw sits.', img: 'ceph',
    points: ['Set back means flat midface, under-eye hollows, nose looks bigger.', 'Children: expanders and facemasks work while growing.', 'Adults: surgery moves it. Every forum method, with its evidence: [[forum-maxilla]].'] },

  /* ---------------- jaw and chin ---------------- */
  { id: 'gonial-angle', title: 'Gonial angle', cat: 'jaw', skull: 'angle', typical: '115° to 135°, average about 120° to 128°', forum: '115° to 130°', how: 'Side photo: back edge of the ramus against the lower jaw edge',
    what: 'The angle at the corner of the jaw.', img: 'jawbone',
    points: ['Lower is square. Higher is soft and sloped.', 'Forum threads give different "ideals" and contradict each other.', 'Bone does not change. Fat loss uncovers it, the chewing muscle changes how sharp it looks.'] },
  { id: 'ramus', title: 'Ramus', cat: 'jaw', skull: 'ramus', typical: 'About 5 to 6.5 cm tall', forum: '0.62 × jaw length', how: 'Jaw joint down to the jaw corner',
    what: 'The upright part of the lower jaw.', img: 'jawbone',
    points: ['Tall: low jaw corner, flat strong jawline.', 'Short: steep jawline, chin sits back.', 'Fixed once growth ends.'] },
  { id: 'jaw-width', title: 'Jaw width', cat: 'jaw', skull: 'angle', typical: 'Jaw about 70% to 80% of cheekbone width', forum: 'Cheekbones 1.35 × jaw', how: 'Front photo: width at jaw corners ÷ width at cheekbones',
    what: 'Width between the jaw corners, compared with the cheekbones.',
    points: ['Wider reads masculine. Narrower gives a V shape.', 'The chewing muscle adds millimetres. It grows with chewing and shrinks with botox.'] },
  { id: 'jawline', title: 'Jawline slope', cat: 'jaw', skull: 'jawline', typical: '25° ± 5', forum: 'As flat as possible', how: 'Lower jaw edge against the level line from ear hole to under-eye rim',
    what: 'How steeply the jaw runs from corner to chin.', img: 'ceph',
    points: ['Flat looks strong. Steep comes with a short ramus and set-back chin.', 'Fat under the chin blurs it more than bone does.'] },
  { id: 'chin', title: 'Chin', cat: 'jaw', skull: 'chin', typical: 'Reaches a vertical line from the nose root', forum: 'On or past that line', how: 'Side photo, head level: drop a vertical from the nose root',
    what: 'How far forward, tall and wide the chin is.',
    points: ['A set-back chin makes the nose look bigger. Check the chin first.', 'Small chin with a normal bite is a chin problem. With an overbite it is a jaw problem.', 'Fixes: genioplasty, implant, filler, or a beard.'] },
  { id: 'lower-third', title: 'Lower third', cat: 'jaw', skull: 'chin', typical: 'Nose to lips 1/3, lips to chin 2/3', forum: 'Chin ÷ philtrum 2.0 to 2.25', how: 'Measure nose base to lips, then lips to chin',
    what: 'How the height from nose to chin is shared out.',
    points: ['The upper lip (philtrum) gets longer with age.', 'A lip lift shortens it. Genioplasty changes chin height.'] },

  /* ---------------- profile ---------------- */
  { id: 'convexity', title: 'Profile convexity', cat: 'profile', skull: 'maxilla', typical: '165° to 175°', forum: 'About 173°', how: 'Brow point, nose base, chin point: the angle at the nose base',
    what: 'How straight the profile is.', img: 'ceph',
    points: ['Below 165°: lower jaw sits back (overbite).', 'Above 180°: lower jaw sits forward (underbite).', 'Straight to slightly curved is rated best.'] },
  { id: 'nose', title: 'Nose', cat: 'profile', skull: 'nose', typical: 'Nose-lip angle 90° to 110°. Projection 0.55 to 0.60', forum: 'Same ranges, 90° to 100° for men', how: 'Side photo: angle between underside of nose and upper lip. Projection = tip height ÷ nose length',
    what: 'The angles surgeons use for a nose in profile.',
    points: ['Men about 90° to 100°, women 100° to 110°.', 'Norms come from European patients and differ by ancestry.', 'Only rhinoplasty changes it. Clips and exercises do nothing.'] },
  { id: 'lips', title: 'Lips', cat: 'profile', typical: 'Upper to lower 1 : 1.6. Upper lip 4 mm, lower 2 mm behind the nose-to-chin line', forum: '1 : 1.62', how: 'Front: lip heights. Side: line from nose tip to chin',
    what: 'Lip size from the front, lip position from the side.',
    points: ['Fuller lips are preferred in women.', 'In many groups full lips normally sit on or past the line. That is not a flaw.', 'A small chin pushes lips past the line without the lips changing.'] },
  { id: 'neck', title: 'Jaw-neck angle', cat: 'profile', skull: 'jawline', typical: '105° to 120°', forum: '105° to 120°', how: 'Side photo: under-chin line against the front of the neck',
    what: 'The angle under the chin.',
    points: ['Above about 130° reads as a double chin.', 'Set by fat, chin length, and a small bone in the throat you cannot move.', 'Helps: fat loss, posture, liposuction. See [[neck-training]].'] },
  { id: 'ears', title: 'Ears', cat: 'profile', typical: 'About 65 mm tall, sticking out 15 to 20 mm', forum: 'Under 30° from the head', how: 'Back view: distance from ear rim to head',
    what: 'Size and how far the ears stand out.',
    points: ['Only noticed when they stick out.', 'Pinning (otoplasty) is a predictable operation. Hair covers the same ground.'] },

  /* ---------------- body ---------------- */
  { id: 'height', title: 'Height', cat: 'body', typical: 'Men about 171 cm worldwide, 175 to 180 cm in Europe and North America', forum: '183 cm (6 ft) or more', how: 'Barefoot, morning, against a wall',
    what: 'Taller men are rated more attractive on average. The effect is real and moderate.', img: 'hand',
    points: ['About 80% genetic.', 'Growth plates close around 14 to 16 in girls and 16 to 19 in boys. After that bones cannot lengthen.', 'You are 1 to 2 cm taller in the morning.', 'What can and cannot add height: [[grow-taller]].'] },
  { id: 'frame', title: 'Frame', cat: 'body', typical: 'Shoulders about 1.3 to 1.5 × waist', forum: 'Shoulders 1.6 × waist', how: 'Shoulder width ÷ waist width, front photo',
    what: 'Shoulder width against waist width.',
    points: ['A bigger shoulder-to-waist ratio is rated more attractive in men.', 'Collarbones are fixed. Shoulder muscle and waist size are not.', 'The most trainable thing in these docs. See [[muscle]].'] },
  { id: 'body-fat', title: 'Body fat', cat: 'body', typical: 'Men 18% to 25%, women 25% to 32%', forum: 'Men 10% to 13%', how: 'Mirror and waist size beat cheap scales',
    what: 'Fat covers the cheekbones, jaw and neck. Being lean shows the bones you already have.',
    points: ['Ratings peak in the healthy range and drop when a face looks too heavy or too thin.', 'You cannot lose fat from the face alone.', 'How: [[get-lean]]. Check where you stand: [[bmi]].'] },
  { id: 'bmi', title: 'BMI calculator', cat: 'body', tool: 'bmi',
    what: 'Weight against height. A rough guide to body fat.',
    points: ['BMI cannot tell muscle from fat. Muscular people often land in "overweight".'] },

  /* ---------------- improve ---------------- */
  { id: 'wins', title: 'Biggest wins first', cat: 'improve',
    what: 'What changes how you look the most, in order. All low risk.',
    works: [['1. Get lean', 'Uncovers jaw, cheekbones and neck. [[get-lean]]'], ['2. Skin', 'Even, clear skin lifts every rating. [[skin]]'], ['3. Hair', 'Haircut now, hair loss treated early. [[hair]]'],
            ['4. Muscle', 'Shoulders, back and neck change your frame. [[muscle]]'], ['5. Sleep', '7 to 9 hours. Tired faces rate lower. [[sleep]]'], ['6. Posture', 'Adds height and sharpens the jaw-neck angle. [[posture]]'],
            ['7. Teeth', 'Straight and clean. [[teeth]]'], ['8. Grooming', 'Brows, beard, clothes that fit. [[grooming]]']],
    points: ['Do these before thinking about surgery or drugs. They change what you think you need.'] },
  { id: 'get-lean', title: 'Get lean', cat: 'improve',
    what: 'The single biggest change for most faces.',
    works: [['Eat less than you burn', 'Lose 0.5% to 1% of bodyweight a week'], ['High protein and lifting', 'Keeps muscle while fat goes'], ['Walking', 'Burns fat without wrecking recovery'], ['Sleep', 'Short sleep raises hunger'], ['Weight-loss injections', 'Large effect, prescription only. [[glp1]]']],
    skip: ['Crash diets: you lose muscle and the face looks worse.', '"Debloating": less salt and alcohol reduces puffiness for a day. It is water, not fat.', 'Face exercises and massage do not remove fat.', 'Buccal fat removal is permanent, and faces thin with age anyway.'] },
  { id: 'muscle', title: 'Build muscle', cat: 'improve',
    what: 'Wider shoulders and back over a lean waist.',
    works: [['Lift 3 to 5 times a week', 'Add weight or reps over time. Beginners gain about 0.5 to 1 kg of muscle a month'], ['Protein', '1.6 to 2.2 g per kg of bodyweight a day'], ['Eat slightly more than you burn', 'Fuel to grow without getting fat'], ['Sleep 7 to 9 hours', 'Growth happens in recovery'], ['Creatine', 'About 1 to 2 kg more lean mass and more strength. Well studied and safe']],
    points: ['For looks, prioritise side shoulders, upper back, upper chest and neck.', 'The detail: [[training-basics]], [[train-frame]], [[train-rest]], [[train-waist]], [[recovery]], [[home-training]].'],
    skip: ['Steroids and SARMs: fast results, real damage. [[steroids]]', 'Bulking until fat: you hide the face you are trying to improve.'] },
  { id: 'neck-training', title: 'Neck and posture', cat: 'improve',
    what: 'A thicker neck and a head held over the shoulders.',
    works: [['Direct neck training', 'Neck curls and extensions. One study: about 13% more neck muscle in 12 weeks'], ['Chin tucks', 'Pulls the head back over the shoulders'], ['Upper-back work', 'Rows and face pulls open rounded shoulders']],
    points: ['Squats and deadlifts alone did not grow the neck in that study.', 'Start light. The neck is easy to strain.'] },
  { id: 'grow-taller', title: 'Grow taller', cat: 'improve',
    what: 'What adds height, sorted by whether you are still growing.', img: 'hand',
    works: [['Still growing: sleep', 'Growth hormone is released in deep sleep'], ['Still growing: enough food and protein', 'Under-eating stunts growth'], ['Still growing: see a doctor if far below your curve', 'Real treatment exists for diagnosed kids. [[hgh]]'],
            ['Adult: posture', '1 to 3 cm of apparent height'], ['Adult: shoe lifts', '2 to 5 cm, instantly'], ['Adult: limb lengthening', '5 to 8 cm. Bones are cut and stretched over months. Serious complications are common']],
    skip: ['Stretching and hanging: a few millimetres, gone by evening.', 'Height pills: nothing in them lengthens bone.', 'HGH after growth plates close: adds no height. [[hgh]]', 'Hormone blockers without a specialist. [[blockers]]', 'Growth-plate drugs such as TYRA-300: trials only, untested for normal height. [[growth-plate-drugs]]'] },
  { id: 'skin', title: 'Skin', cat: 'improve',
    what: 'Even tone and smooth texture. Strongly proven, fully changeable.',
    works: [['Sunscreen daily', 'Stops most uneven tone and early lines'], ['Retinoid at night', 'Tretinoin or adapalene. Proven for acne and ageing'], ['Benzoyl peroxide', 'Kills acne bacteria'], ['Isotretinoin', 'Clears severe acne in most people. Prescription, needs blood tests, causes birth defects'], ['Fruit and vegetables', 'Adds a warm skin tone that reads as healthy'], ['Sleep', 'A short night shows the next day']],
    points: ['By problem: [[acne]], [[ageing]], [[dark-circles]], [[scars]], [[tanning]].', 'What is in the products: [[in-skin]].'],
    skip: ['Strong home peels and needling too often: damage the skin barrier.', 'Picking: leaves scars.'] },
  { id: 'hair', title: 'Hair', cat: 'improve',
    what: 'Hair loss is far easier to stop than to reverse. Start early.',
    works: [['Finasteride', 'Stops loss in about 85% to 90% of men. Regrowth in about two thirds. Sexual side effects in about 2% to 4%'], ['Minoxidil', 'Regrows and thickens. Works as long as you keep using it'], ['Both together', 'Better than either alone'], ['Hair transplant', 'Moves hair to the hairline. Still needs the drugs to keep the rest'], ['A good haircut', 'Changes face shape more than most ratios here']],
    points: ['The drugs in detail: [[finasteride]], [[minoxidil]].', 'Care and styling: [[hair-care]]. Surgery: [[hair-transplant]].', 'A beard adds jaw and chin. See [[beard]].'],
    skip: ['Biotin, unless a blood test shows you are low.', 'Oils and scalp massage as a treatment for balding.'] },
  { id: 'fix-jaw', title: 'Jaw and chin', cat: 'improve',
    what: 'What actually changes the lower face.', img: 'jawbone',
    works: [['Get lean', 'Uncovers the jawline and corner'], ['Braces or aligners', 'Fix the bite, which moves where the jaw sits'], ['Jaw surgery', 'Moves the whole jaw. Weeks of recovery, lasting lip numbness in some'], ['Genioplasty or chin implant', 'More chin projection'], ['Jaw angle implants', 'Wider, sharper corner'], ['Filler', 'A few millimetres for about a year'], ['Beard', 'Adds jaw and chin at no risk'], ['Hard chewing gum', 'Grows the chewing muscle a little. Not the bone. Can hurt the jaw joint']],
    points: ['Every forum method for this area, with claim, evidence and risk: [[forum-jaw]], [[bonesmashing]].'] },
  { id: 'fix-face', title: 'Cheeks, eyes and nose', cat: 'improve',
    what: 'The midface, feature by feature.',
    works: [['Hollow cheeks: get lean', 'The only natural way'], ['Puffy face: sleep, less salt and alcohol', 'Works within a day, and wears off in a day'], ['Cheek filler or implants', 'Adds cheekbone projection'], ['Under-eyes: sleep, then filler', 'Filler here is high risk. Experienced clinician only'], ['Hooded or hollow upper lids', 'Fat grafting or filler by an eyelid surgeon'], ['Nose: rhinoplasty', 'The only thing that reshapes it'], ['Nose looks big: fix the chin', 'More chin makes the same nose look smaller']],
    points: ['Forum methods in full: [[forum-cheeks]], [[forum-eyes]], [[forum-nose]].'] },
  { id: 'teeth', title: 'Teeth', cat: 'improve',
    what: 'Straight, clean teeth. They also hold the lips and cheeks out.', img: 'teeth',
    works: [['Brush, floss, see a dentist', 'Healthy gums beat cosmetic work'], ['Braces or aligners', 'Straight teeth and a corrected bite'], ['Whitening from a dentist', 'Safe and visible']],
    skip: ['Filing your own teeth: enamel does not grow back.', 'Mail-order aligners with no dentist.', 'Veneers on healthy teeth: enamel is removed for good.'] },
  { id: 'grooming', title: 'Grooming and photos', cat: 'improve',
    what: 'Fast, cheap and reversible.',
    works: [['Haircut that suits your face', 'Height on top, width at the sides, fringe for a tall forehead'], ['Beard or stubble', 'Covers a soft jaw or small chin'], ['Brows', 'Tidy, keep them thick. [[eyebrows]]'], ['Clothes that fit', 'Fit matters more than brand'], ['Photos', 'Camera far away and zoomed, light from the front. [[measuring]]']] },
  { id: 'surgery', title: 'Surgery', cat: 'improve',
    what: 'What each operation changes, and its main cost.',
    works: [['[[jaw-surgery]]', 'Moves upper or lower jaw. Weeks of recovery, lasting lip numbness in some'], ['[[implants|Genioplasty and implants]]', 'Chin, jaw angle and cheek projection. Can shift or get infected'], ['[[rhinoplasty]]', 'Nose shape. Some need a second operation'], ['[[injectables|Filler and botox]]', 'Temporary. Filler rarely blocks a blood vessel: skin loss or blindness'], ['[[eye-surgery]]', 'Hard to reverse'], ['[[orthodontics]]', 'Teeth and bite. Low risk'], ['[[skin-procedures]]', 'Scars, texture and tone'], ['[[hair-transplant]]', 'New hairline. Still needs hair-loss drugs'], ['[[body-surgery|Limb lengthening and body]]', '5 to 8 cm of height. Months of recovery, common complications']],
    points: ['Wait until you finish growing, in your early twenties for jaws.', 'Do everything in [[wins]] first.', 'See more than one board-certified surgeon. [[choosing]]', 'If your looks occupy hours of every day, see a doctor about that first. Surgery rarely fixes it.'] },
  { id: 'myths', title: 'Disputed methods', cat: 'improve',
    what: 'Forum methods that the forums themselves argue about. Each line gives what is claimed and what has been measured.',
    head: ['Method', 'Claim, and what is known'],
    rows: [['Mewing', 'Claimed to move the jaws. No adult trial either way. Harmless when gentle. [[forum-maxilla]]'],
           ['Bone smashing', 'Claimed to thicken bone. What forms is scar tissue over the bone, which can add visible volume. Injuries are well documented. [[bonesmashing]]'],
           ['Hard chewing', 'Claimed to grow the jaw. Grows the chewing muscle. Bone change unmeasured in adults. [[forum-jaw]]'],
           ['Thumb pulling', 'Claimed to expand the palate. No study. Teeth and gums take the force. [[forum-maxilla]]'],
           ['Debloating, massage, gua sha', 'Claimed to sharpen the face. Shifts fluid for hours to a day. [[forum-cheeks]]'],
           ['Nose clips and taping', 'Claimed to reshape cartilage. Works in newborns only. [[forum-nose]]'],
           ['Eye-drop fat loss', 'Claimed to deepen the eyes. The fat loss is real and partly permanent. [[forum-eyes]]'],
           ['Hormones in puberty', 'Claimed to add height and jaw. Real effects, real costs. [[forum-puberty]]'],
           ['Do-it-yourself filler', 'Claimed as a cheap fix. The product works. Self-injection is where the danger is. [[forum-jaw]]']],
    points: ['These docs report claims and evidence. The decision is yours.', 'A method being disputed does not make it safe or unsafe. The Risks column does that.'] },

  /* ---------------- hormones and drugs ---------------- */
  { id: 'hgh', title: 'HGH', cat: 'drugs',
    what: 'Growth hormone. The most discussed drug on the forum. Here is what studies found.', img: 'hand',
    rows: [['Short children, treated for years by a doctor', 'About 4 to 6 cm more adult height'], ['Adults, growth plates closed', '0 cm. Bone can no longer lengthen'], ['Healthy adults, muscle', 'About 2 kg more lean mass, mostly water. No strength gain'], ['Healthy adults, fat', 'About 2 kg less'], ['Forum claim: adults gain 1 to 2.5 cm from the spine', 'No study shows this'], ['Forum claim: better facial bones', 'No study shows this. Long-term excess coarsens the face']],
    risks: ['Swelling, joint pain, carpal tunnel.', 'Raises blood sugar. Diabetes risk.', 'Long-term excess: jaw, brow, nose, hands and feet thicken, and the heart enlarges. This does not reverse.', 'Black-market vials are often fake or mis-dosed.', 'Forum "stacks" add insulin. A mistake with insulin can kill within hours.'],
    points: ['Prescription only, for diagnosed conditions.', 'Whether your plates are open is read from a hand X-ray by a doctor.'] },
  { id: 'peptides', title: 'MK-677 and peptides', cat: 'drugs',
    what: 'Sold online as "research chemicals". None are approved for looks.',
    rows: [['MK-677', 'Raises growth hormone. Trials in older adults: about 1 kg lean mass, more hunger, higher blood sugar. One trial stopped after heart failure cases'], ['BPC-157, TB-500', 'Animal studies only. No good human trials'], ['GHK-Cu (skin cream)', 'Small cosmetic studies, modest effect'], ['Melanotan II', 'Tans skin. Nausea, darkening moles, melanoma case reports']],
    risks: ['Unregulated: what is in the vial is unknown.', 'Injecting adds infection risk.', 'MK-677 raises blood sugar like HGH does.'] },
  { id: 'steroids', title: 'Testosterone and steroids', cat: 'drugs',
    what: 'They build muscle fast. The cost comes later.',
    rows: [['10 weeks, high dose plus lifting', 'About 6 kg lean mass'], ['10 weeks, lifting alone', 'About 2 kg'], ['SARMs', 'Unapproved. Suppress testosterone. Liver injury cases'], ['Prescribed testosterone', 'A real treatment for diagnosed low testosterone']],
    risks: ['Shuts down your own testosterone. Infertility and shrunken testicles.', 'Acne, faster hair loss, breast tissue growth.', 'Blood pressure, cholesterol, heart damage.', 'In teenagers: closes growth plates early, so you end up shorter.', 'Hard to stop. Many users stay on for life.'] },
  { id: 'blockers', title: 'Hormone blockers for height', cat: 'drugs',
    what: 'Aromatase inhibitors lower oestrogen, the hormone that closes growth plates. The forum calls this "pubertymaxxing".', img: 'hand',
    rows: [['Trials in short boys', 'Predicted adult height up about 5 cm'], ['Measured adult height', 'Gains smaller and uncertain'], ['Who prescribes it', 'Children\'s hormone specialists, in rare cases']],
    risks: ['Spine bone deformities were found in treated boys.', 'Weaker bones, worse cholesterol.', 'Mood and sex-drive changes.', 'Does nothing once plates have closed.'] },
  { id: 'glp1', title: 'Weight-loss injections', cat: 'drugs',
    what: 'Appetite drugs. The strongest fat-loss tools that exist.',
    rows: [['Semaglutide', 'About 15% of bodyweight lost in 16 months'], ['Tirzepatide', 'About 21% in 17 months'], ['Retatrutide', 'About 24% in 11 months, in a trial. Not approved when this was written']],
    risks: ['Nausea and stomach trouble are common.', 'A quarter to a third of the loss can be muscle. Lift and eat protein.', 'Weight returns after stopping.', 'Fast loss can leave the face looking gaunt.'],
    points: ['Prescription only, for obesity or diabetes.'] },

  { id: 'glossary', title: 'Glossary', cat: 'start',
    what: 'Forum words in plain terms.',
    rows: [['Looksmaxxing', 'Trying to look better'], ['Softmaxxing', 'Without surgery'], ['Hardmaxxing', 'With surgery'], ['Forward growth', 'Jaws that sit well forward'], ['Recessed', 'A jaw, chin or midface that sits back'], ['Compact midface', 'A short middle third'],
           ['Hunter eyes', 'Deep-set, narrow, hooded eyes'], ['PCT / NCT', 'Positive / negative canthal tilt'], ['UEE', 'Upper eyelid exposure'], ['IPD', 'Distance between the pupils'], ['ESR', 'Eye separation ratio'], ['Bizygo / bigonial', 'Cheekbone width / jaw width'],
           ['Halo / failo', 'A feature that lifts a face / drags it down'], ['Mog', 'To look clearly better than the person next to you'], ['Frame', 'Shoulder width and build'], ['Oldcel / youngcel', 'Growth plates closed / still open'], ['PSL', 'A forum rating scale. Raters do not agree with each other']] }
];

// all pages, in sidebar order, with any extra detail blocks attached
const order = Object.fromEntries(CATS.map(([cat], i) => [cat, i]));
export const PAGES = [...BASE_PAGES, ...EXTRA_PAGES, ...EXTRA_PAGES_2, ...METHOD_PAGES, ...FORUM_PAGES_2, ...FORUM_PAGES_3, ...COMPOUND_PAGES, ...DEEP_PAGES]
  .map(p => (p.safe || !SAFE[p.id] ? p : { ...p, safe: SAFE[p.id] }))
  .map(p => (p.id === 'forum-eyes' ? { ...p, rows: [...p.rows, ...EYE_ROWS] } : p))
  .map(p => (RECAT[p.id] ? { ...p, cat: RECAT[p.id] } : p))
  .map(p => (MORE[p.id] ? { ...p, more: [...(p.more || []), ...MORE[p.id]] } : p))
  .map(p => (XROWS[p.id] ? { ...p, rows: [...(p.rows || []), ...XROWS[p.id]] } : p))
  .map(p => (DEPTH[p.id] ? { ...p, more: [...(p.more || []), ...DEPTH[p.id]] } : p))
  .map(p => (XROWS2[p.id] ? { ...p, rows: [...(p.rows || []), ...XROWS2[p.id]] } : p))
  .map(p => (DEPTH2[p.id] ? { ...p, more: [...(p.more || []), ...DEPTH2[p.id]] } : p))
  .sort((a, b) => order[a.cat] - order[b.cat]);
export const PAGE = Object.fromEntries(PAGES.map(p => [p.id, p]));
// which docs pages to offer from each part of the skull
export const SKULL_LINKS = {
  forehead: ['forehead', 'thirds', 'hair'], browridge: ['eyebrows', 'dimorphism'], nose: ['nose', 'widths', 'rhinoplasty'],
  cheekbones: ['cheekbones', 'fwhr', 'under-eye', 'forum-cheeks'], maxilla: ['maxilla', 'midface-ratio', 'convexity', 'forum-maxilla'],
  ramus: ['ramus', 'jaw-surgery'], angle: ['gonial-angle', 'jaw-width', 'masseter'], jawline: ['jawline', 'neck', 'forum-jaw'], chin: ['chin', 'lower-third', 'implants']
};
