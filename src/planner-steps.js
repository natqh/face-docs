// Step-by-step instructions for the blocks in the daily plan.
// The block's own text says why it is there; these say exactly what to do, in order.
// Keyed by the block title in planner.js, so the two files must stay in step.

export const STEPS = {
  'Wake up': [
    'Alarm out of arm\'s reach, so standing up is the only way to stop it.',
    'Do not snooze. A second sleep cycle you cannot finish leaves you groggier than the first alarm did.',
    'Same time every day within 30 minutes, weekends included. The clock anchors to wake time, not bedtime.',
    'Feet on the floor, curtains open, then move. Standing raises blood pressure and heart rate and ends the grogginess faster than lying still.'
  ],
  'Weigh in': [
    'After the toilet, before food or drink, no clothes or the same clothes each time.',
    'Same scale, same spot on a hard floor. Carpet reads differently.',
    'Write it down daily. Ignore the single number.',
    'Compare this week\'s 7-day average against last week\'s. That difference is the only figure that means anything.',
    'Day-to-day swings of 1 to 2 kg are water, food in transit and glycogen, not fat.'
  ],
  Water: [
    'A glass on waking. You lose water through breathing all night.',
    'Spread the rest across the day rather than drinking it in two large hits.',
    'Check the colour: pale straw is right, clear means you are over-drinking, dark means behind.',
    'Stop the large drinks about 2 hours before bed so you are not up in the night.'
  ],
  'Daylight outside': [
    'Go outside. Through a window does not work: glass cuts the intensity by most of it.',
    'Clear sky: 10 minutes is enough. Overcast: 20 to 30. Before sunrise: wait until it is properly light, or use a 10,000 lux lamp at arm\'s length.',
    'No sunglasses for this. Prescription glasses and contacts are fine.',
    'Do not look at the sun. Ambient light is what the eye measures.',
    'Pair it with something you already do, like the walk to the bus or the first coffee outside.'
  ],
  'Light first, caffeine after': [
    'Get the daylight first, then make the coffee.',
    'Push the first caffeine to 60 to 90 minutes after waking if you crash mid-morning.',
    'Caffeine blocks the adenosine signal instead of clearing it, so taken too early it masks a clock that has not started.'
  ],
  'Morning skin': [
    'Rinse with lukewarm water, or a gentle non-foaming cleanser for 30 seconds if you are oily or wore sunscreen to bed.',
    'Pat dry, do not rub.',
    'Optional vitamin C serum on dry skin, then wait 60 seconds.',
    'Moisturiser while the skin is still slightly damp.',
    'Sunscreen last: SPF 30 or higher, a quarter teaspoon for face and neck, which is more than feels right.',
    'Two finger-lengths of product squeezed out is roughly the correct amount for face and neck.'
  ],
  'Vitamin C, then SPF': [
    'On completely dry skin, before anything else.',
    'L-ascorbic acid 10% to 20%, pH 3.5 or lower, in an opaque air-tight bottle.',
    '4 to 5 drops for the whole face, pressed in rather than rubbed.',
    'Wait 60 seconds, then moisturiser, then sunscreen.',
    'If it stings or turns your skin red, drop to 10% or use every other morning.',
    'Replace it when it goes dark yellow or brown: that is oxidised and inactive.'
  ],
  'Reapply sunscreen': [
    'Every 2 hours while you are outside, and after swimming or heavy sweating.',
    'A third to half a teaspoon for face and neck each time.',
    'Over makeup or at work: a powder or stick version, pressed in rather than wiped.',
    'Indoors away from windows all day, one morning application is enough.'
  ],
  'Shave or tidy': [
    'Shave after a warm shower, or hold a hot damp towel on the face for 2 minutes. Soft hair cuts with less pressure.',
    'Pre-shave oil, then a brush-worked cream or gel. Not a dry pass.',
    'Fresh or sharp blade. A dull blade is the main cause of irritation and ingrown hairs.',
    'Short strokes with the grain first, no pressure, let the blade weight do it. Rinse the blade every few strokes.',
    'Second pass across the grain only if you need it closer. Against the grain is how ingrown hairs start.',
    'Neckline: one to two fingers above the Adam\'s apple, following the natural curve, not a straight line.',
    'Cold rinse, then an alcohol-free balm.'
  ],
  Breakfast: [
    'Eating breakfast at all is optional and does not change fat loss on its own.',
    'If you eat it, lead with the protein: eggs, Greek yogurt, cottage cheese, milk, or a shake.',
    'Add fruit or vegetables for the fibre and the micronutrients.',
    'Skipping it means the same protein total has to fit into fewer meals later, which is the harder version.'
  ],
  'Pre-training food': [
    'Carbohydrate 1 to 3 hours before: rice, oats, bread, fruit. Closer than an hour, keep it small and low fibre.',
    'Caffeine 30 to 60 minutes before, 3 to 6 mg per kg of body weight, only if it is early enough not to touch tonight\'s sleep.',
    'Training fasted is not worse for muscle as long as the day\'s totals are hit, but most people lift less.',
    '400 to 600 ml of water in the hour before.'
  ],
  'Warm up': [
    '5 minutes of easy movement: bike, walk, rower. Enough to feel warm, not tired.',
    'First exercise of the session: an empty or very light set of 8 to 10.',
    'Then ramp: about 50% of your working weight for 5, 70% for 3, 85% for 1 or 2.',
    'Rest a minute, then start the first working set.',
    'No static stretching before lifting. Save it for after.',
    'Later exercises need one light set, not a full ramp.'
  ],
  'Post-training meal': [
    'Protein plus carbohydrate, within a couple of hours either side of the session.',
    'There is no 30-minute window. Total daily protein is what matters.',
    'If you trained fasted, eat sooner rather than later.',
    'Rehydrate: 500 ml or more, plus salt on the food if you sweated heavily.'
  ],
  'No lifting': [
    'Resist adding a session because you feel fine. Each muscle gets about 48 hours before it is trained again.',
    'Watch for doing too much: strength falling two weeks running, broken sleep, aching joints, no appetite, no motivation.',
    'If three of those are true, take a week at half the sets rather than a full week off.'
  ],
  'Longer walk or sport': [
    '45 to 60 minutes of something easy you actually enjoy.',
    'Keep it conversational. If you are breathing hard it is a session, not recovery.',
    'Light movement speeds recovery by moving blood through sore tissue, rather than slowing it.'
  ],
  Walk: [
    '20 to 30 minutes, outside if you can, for the light as well as the steps.',
    'Any pace. Steps are the cheapest part of a deficit, not a workout.',
    'Split it if that is easier: three 10-minute walks count the same.',
    'Non-exercise movement falls silently as you diet, which is why it has to be a number you check.'
  ],
  'Short walk': [
    '15 minutes, easy, right after lifting.',
    'Moves blood through what you just trained and brings the heart rate down.',
    'Do not turn it into cardio on a hard lower-body day.'
  ],
  'Step check': [
    'Look at the count now, not at bedtime. There is still time to fix it.',
    'Behind: add one 15-minute walk rather than trying to make it up in one go.',
    'Count steps from the phone or watch you always have on you, not from two different devices.'
  ],
  Lunch: [
    'Protein portion first, roughly a palm-sized piece or the equivalent.',
    'Half the plate vegetables or fruit.',
    'Carbohydrate to fill the rest, sized to how much you are training today.',
    'Colour on the plate becomes colour in the skin over about 6 weeks: carotenoids from orange, red and dark green plants.'
  ],
  'Last caffeine': [
    'Nothing caffeinated after this time.',
    'Half of it is still in your blood 5 to 6 hours later and a quarter after 10 to 12.',
    'Count the hidden sources: green tea, cola, dark chocolate, pre-workout, some painkillers.',
    'Sleeping through caffeine is not the same as sleeping well through it: it cuts deep sleep even when you do not notice.'
  ],
  'Posture reset': [
    'Chin tucks: head drawn straight back over the shoulders, not tipped up or down. Hold 3 seconds, 10 slow reps.',
    'Then 10 shoulder blade squeezes, 3 seconds each.',
    'Set the screen so the top line of text is at eye height, and bring the chair in so your back is against it.',
    'A forward head slackens the skin under the jaw and costs 1 to 3 cm of apparent height.',
    'Set a repeating reminder. Position for hours is an endurance task, not a strength one.'
  ],
  'Thoracic opener': [
    'Foam roller across the mid-back, hands behind the head, extend over it. 8 slow passes.',
    'Or doorway stretch: forearms on the frame, elbows at shoulder height, step through, 30 seconds, twice.',
    'Breathe out at the end of the range. Holding your breath blocks it.',
    'A stiff upper back makes an upright chest impossible to hold however strong you are.'
  ],
  'Second posture reset': [
    'Chin tucks, 10 slow reps.',
    'Wall slides: back and head against the wall, arms up and down 10 times keeping contact.',
    'Stop if anything pinches at the top. Smaller range, same effect.'
  ],
  'Neck work': [
    'Start with no added weight at all, for two weeks.',
    'Curls: lie face up on a bench, head off the end, chin to chest slowly, 3 seconds down.',
    'Extensions: lie face down, same tempo, stop at neutral rather than throwing the head back.',
    '15 to 20 reps, 2 to 3 sets, 2 to 3 times a week. Never to failure.',
    'Add load in the smallest increment available, a plate on a towel on the forehead.',
    'Any dizziness, tingling in the arms or headache: stop and leave it for the week.',
    'Compound lifting alone did not grow the neck in the study that checked, which is why it gets its own block.'
  ],
  'Tongue and jaw posture': [
    'Lips together, teeth apart by a millimetre or two, tongue resting flat against the palate.',
    'Breathe through the nose. If you cannot, that is the problem to fix first, with a doctor.',
    'It either becomes a habit or it does not. Setting a reminder is more useful than straining.',
    'In adults this changes soft tissue and habit, not bone. The childhood growth evidence does not transfer.',
    'Read the page before spending years on it.'
  ],
  'Chewing, if you do it': [
    'Start at 2 to 3 minutes a side, not more, for the first two weeks.',
    'Swap sides evenly. One-sided chewing builds one-sided masseter, which looks worse than neither.',
    'Softest option first: regular gum before mastic, mastic before anything harder.',
    'Stop at any clicking, locking or pain in the jaw joint, and do not resume.',
    'Hard gums have cracked teeth and fillings. A dental bill is the common outcome, not a wider jaw.',
    'Masseter size is genuinely trainable, so the ceiling here is soft tissue, not bone.'
  ],
  'No naps after this': [
    'Earlier than mid-afternoon, 20 to 30 minutes, alarm set.',
    'Longer than 30 minutes and you wake out of deep sleep feeling worse.',
    'A late nap drops sleep pressure exactly when you need it highest.',
    'If you need a daily nap to function, the night is too short or broken, and that is the thing to fix.'
  ],
  'Room ready': [
    'Thermostat or window set so the room lands at 16 to 19 °C by bedtime.',
    'Blackout curtains closed, standby lights covered or unplugged.',
    'Phone on the charger in another room, or across the room face down.',
    'Water by the bed so you do not go hunting for it later.',
    'Do it now so the wind-down is not a list of chores.'
  ],
  'Last alcohol, if any': [
    'Nothing after this point if you want the night intact.',
    'It gets you to sleep faster, then fragments the second half and cuts dream sleep.',
    'At most 14 units a week, spread out, with several days off.',
    'It also pulls fluid into the loose tissue under the eyes, which is tomorrow\'s puffy face.'
  ],
  'Last large meal': [
    'Finish the big meal 2 to 3 hours before lights out.',
    'A small protein snack closer to bed is fine and may help.',
    'Keep salt down tonight if you care how your face looks tomorrow morning.',
    'Reflux or a full stomach raises core temperature, and a falling core temperature is what starts sleep.'
  ],
  'Keep salt and alcohol early': [
    'Shift the salty meal to lunch rather than dinner.',
    'No alcohol within about 3 hours of bed, less if you can.',
    'Both pull fluid into the thin tissue under the eye overnight.',
    'This is the single biggest lever on how your face looks at 8am.'
  ],
  'Warm shower': [
    'About 10 minutes, water at 40 to 42 °C, 1 to 2 hours before bed.',
    'It works by sending blood to the skin so you cool faster afterwards, so do not wrap up warm after.',
    'A hot bath immediately before bed does the opposite: it leaves you too warm.',
    'Pooled studies had people falling asleep about 10 minutes faster.'
  ],
  'Night skin': [
    'Cleanse properly: sunscreen and oil need a gentle cleanser, 30 to 60 seconds, not a splash.',
    'Dry the face completely. Retinoids on damp skin irritate more.',
    'One pea of retinoid for the whole face. Dot forehead, each cheek, chin, then spread.',
    'Avoid the eyelids, the corners of the nose and the corners of the mouth.',
    'Moisturiser over the top, not under.',
    'Every third night for 2 weeks, then every other night, then nightly if the skin allows.'
  ],
  'Retinoid, properly': [
    'Completely dry skin, 20 minutes after cleansing.',
    'One pea for the entire face. More does not work faster, it only irritates.',
    'Dot and spread. Keep off eyelids, nose corners and mouth corners.',
    'Sandwich it if you are sensitive: moisturiser, wait, retinoid, moisturiser.',
    'Every third night for 2 weeks, then every other, then nightly.',
    'Expect it to look worse for about 6 weeks. Peeling and purging are the normal course, not a reaction.',
    'Sunscreen every morning while using it, without exception.',
    'Stop and see a doctor if there is swelling, weeping or pain rather than dryness.'
  ],
  'Barrier repair': [
    'Pause the retinoid and any acid until the tightness is gone.',
    'Lukewarm water only, gentle cleanser once a day, no scrubs.',
    'Moisturiser with ceramides, cholesterol and fatty acids, on slightly damp skin.',
    'Reapply any time it feels tight rather than on a schedule.',
    'Water loss through the skin peaks at night, so the night application does more than the same product in the morning.',
    'Restart the retinoid at every third night once the skin is comfortable.'
  ],
  'Gentle, and mineral SPF': [
    'Lukewarm water. Heat on the face flushes it for hours.',
    'No scrubs, no brushes, no alcohol-heavy toners, no fragrance.',
    'Zinc oxide sunscreen rather than a chemical filter, which stings less on reactive skin.',
    'Track triggers for two weeks: heat, spice, alcohol, stress, exercise. Most people have two or three.',
    'Persistent central-face redness with visible vessels is rosacea, and it has real prescription treatments. Worth a doctor rather than more products.'
  ],
  'Benzoyl peroxide or adapalene': [
    'One of the two at this time of day, not both at once.',
    'Thin layer over the whole affected area, not dotted on spots. You are preventing the next breakout, not treating today\'s.',
    'Benzoyl peroxide 2.5% works as well as 10% with less irritation. Leave it 2 to 5 minutes then rinse if you are starting out.',
    'It bleaches towels and pillowcases. Use white ones.',
    'Moisturiser after, always.',
    'Give it 12 weeks before deciding it failed. The spot you see today started as a plug about 8 weeks ago.',
    'Still bad at 12 weeks, or any scarring: that is a doctor, because the prescription options are a different tier.'
  ],
  'Wash after sweating, change the pillowcase': [
    'Rinse the face within about an hour of finishing training.',
    'Shower, not just a face wash, if the breakouts are on your back or chest.',
    'Pillowcase twice a week. Hats, helmet straps and headphones get wiped too.',
    'Do not pick. Picking is what turns a spot that lasts a week into a mark that lasts months.'
  ],
  'Scalp check': [
    'Once a month, same light, same angle, same phone.',
    'Four photos: hairline straight on, each temple, and the crown from above with a flash.',
    'Hair dry and in the same style each time. Wet hair exaggerates thinning.',
    'Compare against three months back, never against last week.',
    'Pattern loss is far easier to hold than to recover, so the useful move is noticing early.'
  ],
  'Wash and scalp care': [
    'Wash as often as your scalp needs it. Daily is fine for an oily scalp.',
    'Shampoo the scalp, not the hair ends. Fingertips, not nails.',
    'Flaking or itching: ketoconazole or zinc pyrithione shampoo twice a week, left on 3 to 5 minutes before rinsing.',
    'Conditioner on the ends only.',
    'Pat dry, do not rub. Wet hair stretches and breaks.',
    'Malassezia-driven inflammation makes shedding worse, which is why the medicated shampoo is about the scalp and not the hair.'
  ],
  'Shedding, first question': [
    'Work out where it is thinning before buying anything.',
    'Temples and crown, gradual, family history: that is pattern loss, and it is progressive.',
    'All over, two to three months after a diet, illness, surgery or a bad stretch: that is telogen effluvium, and it usually reverses.',
    'Pull test: take about 50 hairs, pull gently. More than 6 coming out suggests active shedding.',
    'For the second case, ask a doctor for ferritin, full blood count, thyroid and vitamin D. It is cheap and it answers the question.',
    'Both can be happening at once, which is why the blood test is worth it either way.'
  ],
  'Brush, 2 minutes': [
    'Fluoride toothpaste, 1450 ppm or more. Pea-sized amount.',
    'Two full minutes. Most people stop at 45 seconds and believe it was two.',
    'Soft bristles at 45 degrees to the gum, small circles, no scrubbing.',
    'Spit, do not rinse. Rinsing washes away the fluoride you just applied.',
    'Brush before breakfast, or wait 30 minutes after. Enamel is softened by acid and brushing it then wears it.'
  ],
  'Brush and floss': [
    'Floss first, then brush, once a day, at night.',
    'Curve the floss around each tooth into a C and go just under the gum, not straight down between.',
    'Bleeding for the first week is normal and should stop. Still bleeding at two weeks is a dentist visit.',
    'Brush 2 minutes, spit, do not rinse.',
    'Gum health shows in the smile line long before the teeth themselves do.'
  ],
  'Cold, 2 minutes': [
    'Cold damp cloth or chilled spoon backs under the eye, 2 minutes.',
    'Light pressure. The skin there is the thinnest on the body.',
    'Then work out which kind you have: stretch the skin gently. Pigment stays, vascular shadow fades.',
    'Still dark at 4pm after a full night: that is pigment or bone structure, not sleep, and cold will never fix it.'
  ],
  'Drain it': [
    'Light strokes with two fingers, from the inner corner of the eye outward to the ear.',
    'Then down the side of the neck. Pressure light enough that the skin does not drag.',
    '60 to 90 seconds a side. Harder is not better.',
    'It clears by itself in 30 to 90 minutes of being upright anyway.',
    'Prevention was last night: less salt, no late alcohol, head slightly raised.'
  ],
  'Screens down, lights dim': [
    'Overhead lights off, one or two warm lamps on, below eye level.',
    'Under about 50 lux, which is dimmer than most people think comfortable.',
    'Phone and laptop down. Night mode helps less than putting it away does.',
    'If you must use a screen, dim it fully and hold it further away.',
    'Bright evening light delays the sleep hormone, and that pushes the whole night later.'
  ],
  'Wind-down': [
    'The same sequence every night. Repetition is what makes it a cue.',
    'Read on paper, stretch, shower, or write tomorrow\'s list. Not work, not an argument, not the news.',
    'Last large drink about 2 hours before bed.',
    'Lay out tomorrow\'s clothes and bag. It stops the lying-awake planning.',
    'Not sleepy at bedtime: stay up, dimly lit, until you are. Lying awake trains the bed as a place for being awake.'
  ],
  'Lights out': [
    'Room 16 to 19 °C, humidity 40 to 60%.',
    'Dark enough that you cannot see your hand in front of your face. Mask if the room will not go dark.',
    'Under about 30 dB, or earplugs or steady white noise if not.',
    'Phone out of reach, face down, alarm already set.',
    'Most of the day\'s growth hormone is released in deep sleep, early in the night, which is why the first half matters more than the total.'
  ],
  Position: [
    'On your back if you can manage it: nothing presses on the face.',
    'Pillow height that keeps the neck in line with the spine, not propped or dropped.',
    'Side or stomach sleeping flattens one side of the face for hours and adds sleep lines over years. A silk case reduces the drag, not the pressure.',
    'Waking sweating means the room or the bedding is too warm, not that you need less sleep.'
  ],
  'Side, and check the nose': [
    'Sleep on your side. A body pillow behind you stops the roll onto your back.',
    'Blocked nose: saline rinse before bed, and see a doctor about the cause rather than taping the mouth.',
    'Snoring with witnessed pauses in breathing, plus waking unrefreshed after a full night, is a sleep study, not a habit fix.',
    'Untreated sleep apnoea raises cardiovascular risk regardless of how it affects your face. Get it looked at.'
  ],
  'If you wake in the night': [
    'Once or twice is normal. Do not check the time.',
    'Awake more than about 20 minutes: get out of bed.',
    'Keep the lights very low, do something dull, no screens.',
    'Back to bed when you feel sleepy, not when you feel it has been long enough.',
    'Get up at your normal time anyway. Sleeping in to catch up moves the whole clock later.'
  ]
};

// Form cues for the lifts. Matched by the first key the exercise name contains,
// so the longer keys sit above the shorter ones they would otherwise swallow.
export const FORM = [
  ['split squat', [
    'Back foot on a bench or step, front foot far enough forward that the front shin stays near vertical.',
    'Down until the back knee is just off the floor, weight through the front heel and mid-foot.',
    'Front knee travels over the foot, not inward.',
    'Hold dumbbells at your sides, or nothing at all until the balance is there.'
  ]],
  ['leg press', [
    'Feet shoulder width, whole foot on the platform.',
    'Lower until the thigh is near the torso, without the lower back rounding off the pad.',
    'Stop just short of locking the knees at the top.',
    'Do not let the knees fall inward under load.'
  ]],
  ['squat', [
    'Bar on the upper back, hands even, elbows down.',
    'Feet shoulder width, toes slightly out, whole foot planted.',
    'Breathe in, brace the stomach, sit down and back. Knees track over the toes.',
    'Hips to at least knee level if your hips and ankles allow it, without the lower back tucking under.',
    'Drive up through the middle of the foot, chest stays where it is.',
    'Stop 0 to 3 reps short of failure. Last-rep squats are where people get hurt.'
  ]],
  ['romanian', [
    'Bar at the hips, knees softly bent and held there.',
    'Push the hips back, bar sliding down the thighs, back flat.',
    'Stop where the hamstrings stop stretching, usually mid-shin. The back rounding is the end of the range.',
    'Drive the hips forward to stand. Do not lean back at the top.'
  ]],
  ['hip thrust', [
    'Upper back on a bench, feet flat, shins vertical at the top.',
    'Tuck the ribs down and squeeze the glutes to lift, do not arch the lower back.',
    'Pause a second at the top, hips level with the shoulders and knees.',
    'Lower under control rather than dropping.'
  ]],
  ['incline press', [
    'Bench at about 30 degrees. Steeper turns it into a shoulder press.',
    'Shoulder blades pulled back and down, feet planted.',
    'Lower to the upper chest with the elbows at about 45 degrees from the body, not flared to the sides.',
    'Press up and slightly back, stopping short of a full lockout.',
    'Full stretch at the bottom matters more than the weight.'
  ]],
  ['overhead press', [
    'Bar at the collarbone, hands just outside the shoulders, elbows slightly in front.',
    'Brace the stomach and squeeze the glutes so the lower back does not arch.',
    'Press straight up, moving the head back out of the way, not the bar forward.',
    'Finish with the bar over the mid-foot, arms by the ears.',
    'If the lower back arches to finish the rep, the weight is too heavy.'
  ]],
  ['pike push-up', [
    'Hands shoulder width, hips high, body in a V, head between the hands.',
    'Lower the crown of the head toward the floor, elbows at about 45 degrees.',
    'Feet on a step makes it harder, hands on a step easier.',
    'Stop if the wrists or shoulders pinch, and raise the hands.'
  ]],
  ['push-up', [
    'Hands slightly wider than the shoulders, body in one line from head to heels.',
    'Elbows at about 45 degrees from the body, not out to the sides.',
    'Chest to just above the floor, 2 seconds down.',
    'Feet on a chair or bench shifts the load onto the upper chest and shoulders, which is the point of the raised version.',
    'Hips sagging or riding up means the set is over.'
  ]],
  ['inverted row', [
    'Under a sturdy table or a bar at hip height, heels on the floor, body straight.',
    'Pull the chest to the edge, shoulder blades back and down first.',
    'Pause a second at the top, 2 seconds down.',
    'Walk the feet further out to make it harder, bend the knees to make it easier.'
  ]],
  ['pull-up', [
    'Hands just outside shoulder width, full hang at the bottom, shoulders active not loose.',
    'Pull the elbows down to the ribs rather than thinking about the hands.',
    'Chin over the bar or chest to the bar, no kicking.',
    'Lower all the way down, 2 to 3 seconds, every rep.',
    'Cannot do 5: use a band or the pulldown machine and build up. Jumping reps teach nothing.'
  ]],
  ['pulldown', [
    'Thighs locked under the pad, slight lean back and hold it there.',
    'Pull the bar to the collarbone, elbows down and in.',
    'Let the shoulder blades rise at the top for the full stretch.',
    'Control it back up rather than letting it pull you.'
  ]],
  ['face pull', [
    'Rope at face height, elbows high, pull to the forehead.',
    'Finish with the hands beside the ears and the thumbs pointing back.',
    'Light weight, 15 to 20 reps. This is for position, not for load.'
  ]],
  ['lateral raise', [
    'Slight forward lean, elbows a little bent and fixed.',
    'Lead with the elbows out to the sides, up to shoulder height, no higher.',
    '3 seconds down. The lowering is where this one works.',
    'If the traps take over or you are swinging, halve the weight.'
  ]],
  ['row', [
    'Hinge to about 45 degrees, back flat, knees soft.',
    'Pull to the lower ribs, elbows close, shoulder blades back first.',
    'Pause a second, then 2 seconds down to a full stretch.',
    'The torso angle does not change during the set.'
  ]],
  ['neck curl', [
    'No added weight for the first two weeks.',
    'Face up with the head off the end of a bench, chin to chest over 2 seconds, 3 seconds back.',
    '15 to 20 reps, never near failure.',
    'Stop at any dizziness, headache or tingling in the arms.'
  ]],
  ['neck', [
    'No added weight for the first two weeks.',
    'Curls face up, extensions face down, chin moving through a slow controlled arc.',
    'Stop at neutral on the extension rather than throwing the head back.',
    '15 to 20 reps, 2 to 3 sets, never near failure.',
    'Stop at any dizziness, headache or tingling in the arms.'
  ]],
  ['triceps', [
    'Elbows pinned at the sides, only the forearm moves.',
    'Full stretch at the top of the overhead version: that is the part that matters for this muscle.',
    'Stop just short of locking out, 2 seconds down.'
  ]],
  ['curl', [
    'Elbows at the sides, no swinging at the hips.',
    'All the way down each rep, 2 seconds on the way.',
    'Turning the palm up as you lift adds the part most people miss.'
  ]],
  ['calf raise', [
    'Full stretch at the bottom, heel below the step, 2 second pause there.',
    'All the way up onto the toes, 1 second pause.',
    'Slow. Bouncing uses the tendon instead of the muscle.',
    '15 to 20 reps. Calves need the higher range.'
  ]],
  ['abs', [
    'Pick one: hanging leg raise, cable crunch or weighted plank.',
    'Round the spine deliberately on crunches. A straight-back crunch trains the hip flexors.',
    '8 to 15 reps with added weight beats 50 bodyweight reps.',
    'Visible abs come from the calorie target, not from this block.'
  ]],
  ['walk', [
    'Conversational pace, 45 to 60 minutes.',
    'Outside, for the light as much as the movement.',
    'Any sport counts if it does not leave you more tired than the lifting does.'
  ]]
];

export const formFor = name => {
  const n = name.toLowerCase();
  const hit = FORM.find(([k]) => n.includes(k));
  return hit ? hit[1] : null;
};

// The blocks worth an actual phone alarm. Everything else is a thing you do when you
// get to it, and 40 daily alarms is the fastest way to ignore all of them.
export const ALARMS = new Set([
  'Wake up', 'Daylight outside', 'Weigh in', 'Morning skin', 'Breakfast',
  'Pre-training food', 'Warm up', 'Post-training meal', 'Walk', 'Lunch',
  'Last caffeine', 'Posture reset', 'Step check', 'Last large meal',
  'Warm shower', 'Night skin', 'Retinoid, properly', 'Screens down, lights dim',
  'Wind-down', 'Lights out', 'Brush and floss', 'Room ready'
]);

// What each lift actually is, in plain words. The form cues above assume you already
// know what the movement looks like and which machine it happens on; most people do
// not, and "Row 4 x 8-12" is not an instruction to anyone who has never seen one.
// Same longest-key-first matching as FORM.
export const WHAT = [
  ['split squat', {
    is: 'A lunge that stays in one place. One foot forward, the other behind you on a bench or step, and you go straight down and back up on the front leg. The front leg does nearly all the work, which is why one leg at a time beats two for most people.',
    kit: 'Nothing, or a dumbbell in each hand. A bench, chair or low step for the back foot.',
    swap: 'Both feet on the floor in a long stride if the balance is not there yet, or rest one hand on a wall.',
    start: 'Bodyweight only for the first two sessions. Add dumbbells once 12 clean reps a side is easy.'
  }],
  ['leg press', {
    is: 'A machine you sit in with both feet on a large angled plate. You push the plate away by straightening your legs, then let it back down. The same job as a squat with your back supported, so the weight goes on the legs and not on learning to balance a bar.',
    kit: 'The leg press machine: usually the biggest thing in the gym, either a 45 degree sled you load with plates or a seated one with a weight stack.',
    swap: 'A goblet squat: hold a single dumbbell against your chest and squat.',
    start: 'The sled itself weighs something before you add anything. One plate a side is a normal first session.'
  }],
  ['squat', {
    is: 'A barbell resting across your upper back. You bend at the knees and hips until your hips are roughly level with your knees, then stand back up. Trains the whole lower body at once.',
    kit: 'A squat rack or power rack, the tall frame with hooks you lift the bar out of. Set the hooks at about upper chest height.',
    swap: 'A goblet squat with one dumbbell at your chest, or the leg press, until the barbell version feels under control.',
    start: 'The empty bar is 20 kg. Spend a session or two on it alone before adding plates.'
  }],
  ['romanian', {
    is: 'Standing with a bar at your hips, you push your hips backwards and let the bar slide down the front of your thighs until you feel a stretch down the back of your legs, then stand up again. The knees stay slightly bent throughout. Not the same as a deadlift, which starts on the floor.',
    kit: 'A barbell, or a dumbbell in each hand.',
    swap: 'A seated or lying hamstring curl machine.',
    start: 'Light. This is felt as a stretch, not as a heavy lift. The empty bar is enough to begin with.'
  }],
  ['hip thrust', {
    is: 'Shoulders resting on the edge of a bench, feet flat on the floor, a weight across your hips. You drive your hips up until your body is flat from shoulders to knees, then lower. The main glute exercise.',
    kit: 'A flat bench, plus a barbell with a pad on it, a dumbbell, or the dedicated hip thrust machine if the gym has one.',
    swap: 'The same movement with no weight at all, or one leg at a time, which is hard enough on its own.',
    start: 'Bodyweight for a session, then a single dumbbell held across the hips.'
  }],
  ['incline press', {
    is: 'A bench press on a bench tilted up to about 30 degrees, so the weight travels up and slightly back over the upper chest. The incline is the point: flat pressing builds the lower chest, which does far less for how the torso reads.',
    kit: 'An adjustable bench and either a barbell or two dumbbells. An incline press machine does the same job.',
    swap: 'Push-ups with your feet on a chair hit nearly the same muscles.',
    start: 'Dumbbells are easier to learn and safer on your own. Around 10 kg each is a normal start.'
  }],
  ['overhead press', {
    is: 'Standing with the bar or dumbbells at shoulder height, you press them straight up until your arms are locked out above your head. Builds the front and side of the shoulder.',
    kit: 'A barbell, or a dumbbell in each hand. Standing rather than seated unless your lower back objects.',
    swap: 'Seated dumbbell press, or the shoulder press machine.',
    start: 'The empty 20 kg bar is heavy overhead for most beginners. Dumbbells of 8 to 10 kg each is a realistic first weight.'
  }],
  ['pike push-up', {
    is: 'A push-up with your hips pushed high so your body makes an upside-down V and your head points at the floor. Because you are nearly vertical it trains the shoulders instead of the chest.',
    kit: 'The floor. A step or chair under the feet makes it harder.',
    swap: 'Press against a wall at a steep angle while the strength builds.',
    start: 'Feet on the floor first. Raise them only once 12 reps is easy.'
  }],
  ['push-up', {
    is: 'Face down, hands under your chest, body in one straight line from head to heels. You lower your chest to just above the floor and press back up. Feet raised means the feet go on a chair or bench, which tips more of the load onto the upper chest and shoulders.',
    kit: 'The floor, and something knee to hip height for the feet.',
    swap: 'Hands on a table or against a wall is much easier. Use that until 10 clean floor reps are there.',
    start: 'Pick the hand height that lets you do 8 good reps, and lower it over the weeks.'
  }],
  ['inverted row', {
    is: 'The opposite of a push-up. You lie underneath a bar or a sturdy table, grab it, keep your body straight, and pull your chest up to it. A door-bar pull-up is the harder version: hang from a bar in a doorway and pull your chin over it.',
    kit: 'A bar at roughly hip height, a solid table, or a doorway pull-up bar.',
    swap: 'The more upright you are, the easier it is. Start nearly standing and walk the feet out over the weeks.',
    start: 'Feet directly under the bar to begin with.'
  }],
  ['pull-up', {
    is: 'Hanging from a bar overhead with straight arms, you pull yourself up until your chin passes the bar. Trains the broad muscles down the sides of the back, which are what make shoulders look wide from the front.',
    kit: 'A fixed bar overhead: part of the rack in most gyms, a doorway bar at home.',
    swap: 'The lat pulldown machine is the same movement sitting down with a weight you can set. Use it until you can do 5 pull-ups. A band looped under the feet also takes some of your weight.',
    start: 'If you cannot do one, do the lowering half only: jump or step to the top, then take 5 seconds coming down. Five of those is a set.'
  }],
  ['pulldown', {
    is: 'A seated station with a wide bar hanging from a cable above your head. Thighs go under the pads, you pull the bar down to your collarbone and let it rise back up. A pull-up you can make as light as you need.',
    kit: 'The lat pulldown machine: a seat under a high pulley with a long bar on it.',
    swap: 'A resistance band anchored over the top of a door.',
    start: 'About a third of your bodyweight is a normal first setting. Adjust until 10 reps is hard but still clean.'
  }],
  ['face pull', {
    is: 'A rope on a cable set at head height. You pull it towards your face with your elbows high, finishing with your hands beside your ears. It trains the small muscles at the back of the shoulder that hold the shoulders back, which is why it reads as posture rather than size.',
    kit: 'The cable machine with the rope attachment, pin set at about head height.',
    swap: 'A resistance band over a door or around a pole at head height.',
    start: 'Very light, 15 to 20 reps. If you are leaning back to move it, it is too heavy.'
  }],
  ['lateral raise', {
    is: 'Standing with a dumbbell in each hand at your sides, you lift them out sideways to shoulder height with the arms almost straight. This is the exercise that adds width across the shoulders, which is the single biggest change to a male silhouette.',
    kit: 'Two light dumbbells, a cable, a band, or two filled water bottles.',
    swap: 'A band under both feet, or bottles. Load matters less here than control does.',
    start: '4 to 6 kg is a realistic start. Plenty of people who bench a lot still use 8 kg on this one.'
  }],
  ['row', {
    is: 'Bent forward at the hips with a weight hanging below you, you pull it to your lower ribs and lower it again. Builds the thickness of the middle of the back, which is what holds the shoulders back and fills the outline from behind.',
    kit: 'A barbell, a single dumbbell with your other hand on a bench, or a seated cable row, which is the same pull sitting upright.',
    swap: 'The seated cable row or a chest-supported machine row if bending over bothers your back.',
    start: 'Lighter than you think, because the hips can cheat the whole movement. 20 to 30 kg on the bar is a normal start.'
  }],
  ['neck curl', {
    is: 'Lying face up with your head off the end of a bench, you nod your chin down towards your chest and back, slowly. Face down is the extension half. Neck thickness changes the jaw from the side more than almost anything else you can train.',
    kit: 'A bench. Later a neck harness, or a light plate on the forehead over a folded towel.',
    swap: 'Lying on a bed with the head just off the edge, no weight at all.',
    start: 'No added weight for two weeks. Then the smallest plate in the building.'
  }],
  ['neck', {
    is: 'Slow nodding against resistance: chin to chest lying face up, then the reverse lying face down. Neck thickness changes the jaw from the side more than almost anything else you can train.',
    kit: 'A bench. Later a neck harness, or a light plate on the forehead over a folded towel.',
    swap: 'Lying on a bed with the head just off the edge, no weight at all.',
    start: 'No added weight for two weeks. Then the smallest plate in the building.'
  }],
  ['triceps', {
    is: 'Pushdown: a rope or short bar on a high cable, pushed down by straightening the elbows only. Overhead extension: the same straightening with the weight behind your head, which stretches the muscle first. The triceps is most of the size of the upper arm.',
    kit: 'The cable machine, or one dumbbell held in both hands for the overhead version.',
    swap: 'Push-ups with the hands close together, or dips between two benches.',
    start: 'Light enough that only the forearm moves and the elbows stay pinned at your sides.'
  }],
  ['curl', {
    is: 'A dumbbell or bar held with the palms up, elbows at your sides, lifted by bending the elbows only. Trains the biceps, the front of the upper arm.',
    kit: 'Dumbbells, a barbell, an EZ bar (the wavy one, kinder on the wrists), or a cable.',
    swap: 'Anything you can hold: a loaded rucksack, a band under your feet.',
    start: '8 to 10 kg dumbbells for most people. If the hips are swinging, go lighter.'
  }],
  ['calf raise', {
    is: 'Standing with the balls of your feet on the edge of a step, you let the heels drop below the step and then press up onto your toes.',
    kit: 'A step, or a calf raise machine. Hold something for balance.',
    swap: 'A stair at home, one leg at a time for more load.',
    start: 'Bodyweight, both legs, 15 to 20 reps. Add weight when that is easy.'
  }],
  ['abs', {
    is: 'Core work, pick one. Hanging leg raise: hang from a bar and lift your knees or feet. Cable crunch: kneel at a cable and curl your spine down. Weighted plank: a plank with a plate on your back.',
    kit: 'A pull-up bar, a cable machine, or the floor.',
    swap: 'Lying leg raises on the floor, or a plank.',
    start: 'The version you can do 8 to 15 slow reps of. Visible abs come from the calorie target, not from this block.'
  }],
  ['walk', {
    is: 'A walk at a pace where you could still hold a conversation. Not training. It is the part of your daily burn that quietly falls when you diet, which is why it gets a number.',
    kit: 'Shoes, and daylight if you can.',
    swap: 'Any sport that does not leave you more tired than the lifting does.',
    start: 'Whatever you already do, plus 15 minutes.'
  }]
];

export const whatIs = name => {
  const n = name.toLowerCase();
  const hit = WHAT.find(([k]) => n.includes(k));
  return hit ? hit[1] : null;
};
