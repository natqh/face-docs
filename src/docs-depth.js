// Depth pass over the habit pages: mechanism, cells and hormones, and what the
// evidence actually shows, in the same style as the compound pages.
// DEPTH is appended to each page's `more`; XROWS is appended to `rows`.

export const DEPTH = {

  /* ---------------------------------------------------------------- sleep */

  sleep: [
    ['What is actually happening while you sleep',
      'Sleep is not one state. A night runs through four or five cycles of about 90 minutes, and each cycle holds a different mix of deep sleep (slow-wave sleep, stages 3 and 4) and dreaming sleep (REM). Deep sleep is front-loaded: the first two cycles hold most of the night\'s total, and by the last two cycles there is almost none left. REM is back-loaded, so most of it sits in the last third of the night. This is why cutting the night short at either end costs you something different. Going to bed late cuts deep sleep. Waking early cuts REM. See [[sleep-timing]].'],
    ['Growth hormone, and why the first half of the night matters',
      'Growth hormone is released in pulses from somatotroph cells in the anterior pituitary, driven by growth hormone releasing hormone from the hypothalamus and held back by somatostatin. In men, roughly 60% to 70% of the day\'s total release happens in early sleep, and the largest single pulse comes soon after you fall asleep, alongside the first phase of slow-wave sleep. In women the sleep-linked share is smaller and more variable, because more of their release is spread across the day. The link to deep sleep is strong but not settled: one study that suppressed slow-wave sleep without waking people found nocturnal growth hormone was not significantly changed, which suggests the pulse may be tied to sleep onset itself rather than to the deep stage it usually coincides with. Either way, the practical reading is the same. The pulse is tied to the start of the night, so a late bedtime moves it, and alcohol or a very late large meal blunts it.'],
    ['Why a short night shows on your face by morning',
      'Three separate things stack up. Fluid: lying flat lets fluid pool in the loose tissue under the lower lid, and a short night plus late salt and alcohol makes that worse, which is most of what people call eye bags on a given morning. Blood flow and colour: tired skin gets less blood flow, which reads as pale skin against the dark, thin, blood-rich tissue under the eye, so the circle looks darker without any pigment having changed. Muscle tone: the levator and the small muscles around the eye hold the lid less well when you are tired, so the lid sits lower and the eye looks smaller. In the trial that photographed the same people after a normal night and after a short one, strangers rated the short-night photos as less healthy, less attractive and more tired, from exactly these cues. None of it is permanent. One good night reverses it. See [[sleep-face]].'],
    ['The hunger hormones, in order',
      'Ghrelin is made by cells in the stomach lining and rises before meals; it acts on the arcuate nucleus of the hypothalamus to make you hungry. Leptin is made by fat cells and reports how much stored energy you have; it acts on the same region to turn hunger down. Short sleep raises ghrelin and lowers leptin, so you get the hunger signal of someone who has eaten less and the fullness signal of someone with less body fat, at the same time. On top of that, insulin sensitivity drops measurably after even a few short nights. The effect size in the diet trials is large enough to matter: people on the same calorie deficit lost a different mix of tissue depending on sleep, with the short-sleep group losing more lean mass and less fat. See [[get-lean]].'],
    ['What sleep will not do',
      'It will not change your bone structure as an adult, and it will not add height once your growth plates have closed. In adolescence the case is stronger, because growth hormone drives the growth plate and most of it is released at night, but that is an argument for not chronically short-sleeping through puberty, not a lever you can pull for extra centimetres. Forum posts that promise jaw or cheekbone changes from sleep position or sleep length are describing fluid and skin, which do change, not bone.']
  ],

  'sleep-timing': [
    ['Two systems set when you get sleepy',
      'Process S is sleep pressure. Adenosine builds in the brain across the waking day as a by-product of energy use, binds A1 and A2A receptors and makes you sleepy; sleep clears it. Caffeine works by blocking those same receptors, so it hides the pressure without removing it, and when it wears off the pressure is still there. Process C is the body clock, run by about 20,000 neurons in the suprachiasmatic nucleus of the hypothalamus. It runs slightly longer than 24 hours in most people and is reset each day, mostly by light. Sleepiness is the gap between the two. This is why a nap too late in the day wrecks your night even if you are tired: it drops sleep pressure right when you need it highest.'],
    ['Regularity beats total hours, and the data says so',
      'In the large cohort studies, how consistent your sleep timing is predicts health outcomes at least as strongly as how long you sleep, and in several analyses more strongly. A consistent schedule means the body clock has a stable target, so melatonin starts rising at the same time each evening and core temperature bottoms out at the same time each night. An irregular one means you are mildly jet-lagged most days. For looks the mechanism is indirect but real: irregular timing means less deep sleep for the same hours in bed, and deep sleep is where the growth hormone pulse and most of the skin repair sit.'],
    ['Chronotype is partly fixed, and it is not an excuse',
      'Whether you are naturally early or late is substantially genetic, with common variants in clock genes such as PER2, PER3 and CRY1 shifting people by an hour or more. A true late chronotype cannot simply decide to be a morning person. What can be moved is the amount you drift beyond that: morning light pulls the clock earlier, evening light pushes it later, and the size of the shift depends on when the light lands relative to your temperature minimum, which sits roughly two hours before your natural wake time. Light in the hours before that minimum delays you. Light after it advances you. See [[light]].']
  ],

  'sleep-room': [
    ['Why temperature is the single biggest room variable',
      'Falling asleep requires your core temperature to drop by about 1 to 2 degrees Celsius, and your body does it by opening the blood vessels in your hands and feet to dump heat. A warm room blocks that, which is why you lie awake sweating rather than drifting off. Once asleep, heat specifically costs you deep sleep and REM, the two stages you most want. The commonly cited 16 to 19 degrees Celsius range is where most people lose the least of either. Warm feet help rather than hurt, because warming the extremities speeds the heat dump from the core, which is why a hot bath an hour before bed shortens the time it takes to fall asleep.'],
    ['Light at night, through the eye and not the skin',
      'Intrinsically photosensitive retinal ganglion cells in the retina contain melanopsin, which peaks in sensitivity around 480 nm, in the blue part of the spectrum. They project to the suprachiasmatic nucleus, which controls the pineal gland\'s melatonin output. Light through closed eyelids still reaches them. This is why a dark room and a closed door matter more than people expect, and why light on your skin does essentially nothing to the clock. Even modest light levels suppress melatonin in sensitive people, and the threshold varies several-fold between individuals, so if you suspect you are sensitive, a sleep mask is a cheap test.'],
    ['Noise you sleep through still costs you',
      'The brain registers sound in sleep even when you do not wake. Traffic and intermittent noise produce brief arousals, measurable on EEG, that fragment deep sleep without producing a memory of waking. Steady broadband sound masks the intermittent kind, which is why a fan or a white-noise source often works better than trying to make the room silent.']
  ],

  'sleep-evening': [
    ['The wind-down is a clock signal, not a mood',
      'Melatonin release starts about two hours before your habitual sleep time, a point sleep researchers call dim light melatonin onset. It is suppressed by light and is the hormone that tells every other system the night has started. What the evening routine is actually doing is protecting that window: dropping light, dropping core temperature, dropping stimulation. The reason a routine works better than willpower is that the sequence itself becomes a conditioned cue. Do the same four things in the same order and the body starts the drop before you reach the bed.'],
    ['What late screens do and do not do',
      'The honest reading of the evidence is that the light itself has a real but modest effect in the ranges most phones produce, and the content has a larger one. Blue-blocking glasses show small benefits in trials, and night-shift style colour shifts show smaller ones still. A bright overhead room light at 11pm is usually a larger dose of melanopic light than the phone you are holding. The bigger problem is that the phone is arousing: it holds attention, delays the decision to sleep, and keeps you responsive. Dim everything, including the room, and cut the stimulating content an hour out.']
  ],

  'sleep-morning': [
    ['The cortisol awakening response',
      'Cortisol rises sharply in the first 30 to 45 minutes after waking, typically 50% to 75% above the waking level, then falls through the day. This is normal and useful: it mobilises glucose and sets the alertness curve. Light in that window strengthens it, which is part of why morning daylight makes the whole day\'s rhythm sharper rather than just making you feel more awake. Snoozing works against it by pushing you back into light sleep during the rise, so you wake the second time mid-cycle and mid-cortisol, which is where the groggy feeling comes from.'],
    ['How much morning light, and why outdoors',
      'Indoor lighting runs 100 to 500 lux. An overcast morning outdoors is 1,000 to 10,000 lux and a clear one is 10,000 to 100,000. The melanopsin system responds roughly to the logarithm of intensity, so stepping outside is worth far more than turning on more lamps, and a window is worth far less than open sky because glass and the angle cut the dose. Ten to twenty minutes outdoors on a clear morning, 20 to 30 on an overcast one, is the usual working dose. The effect you are buying is tonight\'s sleep, not this morning\'s alertness. See [[light]].']
  ],

  'sleep-face': [
    ['Skin repairs on a schedule',
      'Skin cell division in the basal layer peaks at night, roughly opposite to the cortisol curve, and so does the repair of DNA damage picked up during the day. Transepidermal water loss, the rate at which water escapes through the skin, is also highest at night, which is why barrier-supporting moisturiser at night does more than the same product in the morning. Blood flow to the skin rises in the evening as the body dumps heat. Taken together, the night is when most of what you see as skin quality is actually built, and a short night cuts the building time. See [[skin-routine]].'],
    ['Sleep lines are not wrinkles, until they are',
      'Pressing one side of the face into a pillow for hours folds the skin in the same place every night. In young skin the fold springs back within an hour of waking. As dermal collagen and elastin decline with age, the same fold takes longer to recover, and eventually some of it stops recovering: these are sleep lines, and they run in different directions to expression lines, usually vertically on the cheek and across the forehead. Back sleeping avoids them entirely. Side sleeping on a smoother surface such as silk reduces the drag but not the compression. This is a slow, decades-long effect, not something that shows up in a year.'],
    ['Morning puffiness, honestly',
      'Overnight, lying flat moves fluid toward the face, and the loose periorbital tissue holds it most visibly. Salt, alcohol and crying the night before all increase it. It drains within 30 to 90 minutes of standing up, faster with cold and light massage along the lymph drainage path toward the ear and down the neck. What it will not do is change the structure of the orbital rim or the fat pads beneath the eye, which is what people with true under-eye hollowing are looking at. If your circles are there at 4pm as well as at 7am, they are not fluid. See [[forum-eyes]].']
  ],

  'sleep-aids': [
    ['Melatonin is a timing signal, not a sedative',
      'Melatonin does not knock you out. It tells the clock that night has started, so its main use is shifting a late body clock earlier, and for that the timing of the dose matters far more than the size. Taken a few hours before your natural melatonin onset, a small dose advances the clock. Taken at bedtime, it does very little for someone whose clock is already correct. Trial doses that shift the clock are typically much smaller than what is sold over the counter, and larger doses do not shift it further; they just raise the chance of grogginess the next morning. In several countries it is prescription-only for this reason. If you are using it, use the smallest amount, at the same time each evening, and treat it as a scheduling tool rather than a sleeping pill.'],
    ['Why sedating yourself is not the same as sleeping',
      'Alcohol, antihistamines and most over-the-counter sleep products shorten the time it takes to fall asleep and then degrade the night. Alcohol is the clearest case: it suppresses REM in the first half of the night, and as it is metabolised the rebound fragments the second half, so you wake early and unrefreshed. Sedating antihistamines such as diphenhydramine build tolerance within days and carry next-day cognitive effects. The measurable outcome you care about, deep sleep and REM, usually goes down even when time asleep goes up. See [[caffeine-alcohol]].'],
    ['What the trials actually support',
      'Cognitive behavioural therapy for insomnia outperforms sleeping medication in head-to-head trials and keeps working after it stops, which no drug does. Its core is unglamorous: a fixed wake time, getting out of bed when you cannot sleep, and cutting time in bed down to roughly the time you actually sleep before expanding it again. Among supplements, the evidence is thin across the board; magnesium and glycine have small trials with modest effects, mostly in people who were deficient or elderly, and the better-marketed ones have less than that. Nothing here needs a prescription, and nothing here is a substitute for checking whether the problem is apnoea. See [[sleep-problems]].']
  ],

  'sleep-problems': [
    ['Sleep apnoea changes the face, and the face causes the apnoea',
      'Obstructive sleep apnoea is the airway closing repeatedly in sleep. Each event drops blood oxygen and produces a brief arousal, so you can spend eight hours in bed and get almost no deep sleep. The risk factors overlap heavily with facial structure: a recessed mandible, a narrow maxilla and high palate, a large tongue relative to the airway, and neck circumference above roughly 43 cm in men. This is the one place where the forum interest in jaw position and the medical literature genuinely meet, because maxillomandibular advancement surgery is an established apnoea treatment, and it moves the face forward as a side effect of enlarging the airway. The signs worth acting on are loud snoring with witnessed pauses, waking unrefreshed after a full night, and daytime sleepiness. It is diagnosed with a sleep study, not a forum thread, and untreated it raises cardiovascular risk independent of how you look. See [[forum-maxilla]].'],
    ['Mouth breathing: what is established and what is not',
      'Established: chronic nasal obstruction makes people breathe through the mouth, mouth breathing dries the oral mucosa and worsens gum disease and dental decay, and in children severe obstruction is associated with altered craniofacial growth, because the growing face responds to the postural position of the tongue and jaw. Not established: that an adult can change their bone structure by changing how they breathe or where they rest their tongue. The childhood association is real and comes from growth; the adult claim extends it past what the data supports. Treating the obstruction itself, whether that is allergic rhinitis, a deviated septum or enlarged adenoids, is worth doing on its own merits, because it improves sleep quality directly. See [[forum-maxilla]].']
  ],

  /* ------------------------------------------------------------ nutrition */

  calories: [
    ['Where the equation comes from, and how wrong it is',
      'The Mifflin-St Jeor equation estimates resting metabolic rate from height, weight, age and sex. It was fitted on several hundred people and predicts a given individual\'s true resting rate within about 10% most of the time, which on a 1,800 kcal resting rate is a 180 kcal spread. The activity multiplier on top is cruder still, because non-exercise movement varies enormously between people and falls as you diet. So the number the calculator gives you is a starting point with real error bars on it, not a measurement. The part that is not an estimate is the scale. Set the target, hold it for two weeks, compare weekly averages, and adjust from what actually happened. The equation gets you to a sensible starting point faster than guessing; the weigh-in is what makes it correct. See [[planner]].'],
    ['Your metabolism falls as you diet, and some of it is not what you think',
      'Three things drop. You weigh less, so moving costs less. You have less tissue, so resting burn drops. And non-exercise activity falls, often substantially and usually without you noticing, as you fidget less and move less between sets. That last component is the largest source of the plateau people blame on metabolic damage. Some adaptive drop beyond what body mass predicts is real and measurable, but it is modest, in the low hundreds of kcal in most controlled work, and it reverses on refeeding. The practical answer is not a crash, it is to keep step count fixed as a number rather than as an intention, and to recalculate the target as weight falls.'],
    ['How fast is too fast',
      'Roughly 0.5% to 1% of body weight per week is the usual working range for keeping muscle while losing fat. Faster than that, and the share of the loss coming from lean tissue rises, especially if protein or training volume is low. Where it actually gets risky is sustained very low energy availability: in men, hormonal effects start showing up well below the 30 kcal per kg of fat-free mass threshold originally derived in women, with the problems clustering in the range of roughly 10 to 25 kcal per kg of fat-free mass per day, and testosterone falling at the bottom of that. The evidence in men is small and heterogeneous, so treat those numbers as provisional, but the direction is clear: a sharp deficit held too long costs testosterone, bone and training quality. See [[get-lean]].']
  ],

  protein: [
    ['Which part of protein triggers growth',
      'Dietary protein is broken to amino acids, and one of them does most of the signalling. Leucine activates mTORC1 in the muscle fibre, which switches on the machinery that builds new contractile protein. Below roughly 2 to 3 g of leucine in a sitting the signal is weak; above it, more leucine does not push harder. That threshold is the real reason for the per-meal protein advice, because it takes roughly 20 to 40 g of a complete protein to clear it, depending on the source. Whey and other animal proteins clear it at the low end because they are leucine-rich and digest fast. Most plant proteins need more, and benefit from being combined, because they are individually short on one or another essential amino acid.'],
    ['The per-meal ceiling is less of a wall than it was',
      'The old rule was that about 20 to 25 g per meal maxes out muscle protein synthesis and the rest is burned for energy. A 2023 trial fed trained men 0, 25 or 100 g of protein after lifting and followed them for 12 hours, and found the 100 g dose produced a larger and much longer-lasting response, with no ceiling visible in either magnitude or duration. The critique is worth knowing too: the dose was a slow-digesting protein, so what the study really distributed was absorption, not intake, and the proportion of the dose actually ending up in muscle was lower for the big dose (about 13% of 100 g, against 18% of 25 g). The practical reading: hitting your daily total matters most, three to five feedings each over about 20 to 30 g remains a sensible default, and one big protein meal is not wasted the way the old rule implied.'],
    ['How much, and when more stops helping',
      'For building or keeping muscle, the meta-analytic evidence converges on about 1.6 g per kg of body weight per day, with the confidence interval reaching up to about 2.2, and no further benefit above that in people who are eating enough overall. In a deficit the number should go up, not down, toward 2.0 to 2.4 g per kg, because protein is both the most filling macronutrient and the one protecting lean tissue while energy is short. High protein does not damage healthy kidneys; that concern comes from people who already have kidney disease, where protein restriction is a treatment. See [[get-lean]].'],
    ['Collagen, specifically',
      'Collagen protein is a poor muscle-building protein because it is low in leucine and missing tryptophan, so it should not count toward your protein target for training purposes. Whether it does anything for skin is a separate question with a separate mechanism: collagen peptides are digested to di- and tripeptides, some of which reach the blood intact, and the hypothesis is that these fragments signal fibroblasts in the dermis to make more collagen rather than being used as building material. The skin trials are mostly short, manufacturer-funded and measure elasticity and hydration rather than anything visible, and the effects they report are small. It is cheap and harmless; the evidence for it is weaker than the marketing. See [[food-skin-hair]].']
  ],

  eating: [
    ['What a high-protein, high-fibre, whole-food pattern is actually doing',
      'Three separate mechanisms, all of which happen to point the same way. Satiety: protein triggers the gut hormones GLP-1, PYY and CCK more strongly per calorie than fat or carbohydrate, and fibre adds bulk and slows gastric emptying, so the same calories leave you less hungry. Thermic effect: digesting protein costs 20% to 30% of its own calories, against 5% to 10% for carbohydrate and 0% to 3% for fat, which quietly widens the deficit. Food volume: whole foods carry fewer calories per unit of weight, and humans regulate intake partly by weight of food eaten, not only by energy. None of this is a trick that beats energy balance; it is what makes energy balance easier to hold.'],
    ['Blood sugar, skin and the glycaemic argument',
      'The proposed chain is that a high glycaemic load raises insulin and IGF-1, which raises androgen availability and sebaceous gland activity, which feeds acne. The trial evidence for low-glycaemic diets improving acne is positive but modest and the studies are small. Dairy, particularly skim milk, shows a consistent but small association with acne in observational data, with the proposed mechanism being milk\'s IGF-1 content and its insulin response, which is higher than its sugar content predicts. Neither is established enough to promise anyone clear skin, and both are worth a personal four-to-eight-week test if acne is your main complaint. See [[food-skin-hair]].'],
    ['Advanced glycation end products',
      'When sugars bind to proteins without an enzyme involved, the result is an advanced glycation end product. In skin, this cross-links collagen and elastin, which makes the dermis stiffer and less able to recover. It is a real and measurable process, it is one of the mechanisms behind skin ageing in diabetes, and it is accelerated by high blood sugar and by foods cooked hot and dry: grilled, fried, roasted and browned. What is not established is that changing how you cook produces a visible difference in a face over a few years. The effect is slow and cumulative. Keeping blood sugar in a normal range is the part with real evidence behind it.']
  ],

  'get-lean': [
    ['Why body fat changes a face so much',
      'Subcutaneous fat sits in defined pads, not an even layer. The buccal pad in the cheek, the submental pad under the chin, the jowl region along the mandible and the malar pads over the cheekbones all hold fat, and they do not empty at the same rate or in the same order. Losing fat lets the underlying structure read: the inferior border of the mandible becomes a visible line, the zygomatic arch casts a shadow, and the submental region flattens so the cervicomental angle sharpens. Nothing about the bone has changed. You removed the layer that was hiding it. This is also why the last part of the face to lean out is usually the one you most want to, and why the order is genetic and not trainable.'],
    ['Where the face leans out, and the limits',
      'Faces generally show change from roughly the mid-teens in body fat percentage downward in men, with the submental region and jawline improving first and the cheek hollowing later. Below about 10% to 12% most men have taken most of what is available, and past that the returns go negative: the cheeks hollow in a way that reads gaunt rather than lean, the under-eye looks more sunken, and the skin loses the fill that keeps it smooth. There is a genuine individual optimum, usually higher than the forum number, and it depends on how much buccal fat you started with. Photograph yourself at intervals in the same light rather than chasing a percentage.'],
    ['The part nobody wants to hear',
      'A deficit held too hard costs the things that also show on your face. Testosterone falls at low energy availability, deep sleep gets worse when you are hungry, training performance drops, hair shedding can follow a sharp loss by two to three months, and skin loses its glow when micronutrients are short. All of that is avoidable at a moderate deficit with high protein and enough sleep, and all of it is close to guaranteed on a crash. The rate that keeps the face improving while the rest holds together is roughly 0.5% to 1% of body weight per week. See [[calories]].']
  ],

  'meal-timing': [
    ['The anabolic window, as the evidence now stands',
      'The original claim was a 30 to 60 minute post-training window where protein had to land. The controlled work has largely dismantled it. What matters is the total for the day and whether you had eaten anything in the hours before training, because a pre-training meal is still being absorbed during and after the session. The window, if you want to call it one, is several hours wide on either side. The exception is training genuinely fasted first thing in the morning, where eating reasonably soon afterwards does appear to matter more, because there is nothing in circulation.'],
    ['Intermittent fasting, matched for calories',
      'In trials where total calories and protein are matched, time-restricted eating produces about the same fat loss as spreading the same food across the day. Where it helps is adherence: some people simply eat less when the window is shorter, and for them the effect is real but it comes through intake, not through a metabolic advantage. Where it hurts is protein distribution and training, because a short window makes it harder to get three or four leucine-clearing feedings in, and training deep into a fast tends to be worse. Pick it if it fits how you eat, not because of a mechanism. See [[protein]].'],
    ['Late eating: clock effects are real, size effects are small',
      'Eating late does interact with the body clock. Insulin sensitivity is lower in the evening, melatonin and insulin secretion interact, and controlled work shows a late meal is handled slightly worse than the same meal earlier. The honest size of this effect for fat loss is small next to the daily total. The larger practical reason to stop eating a couple of hours before bed is sleep quality: a large late meal, and especially one with alcohol, raises core temperature and reflux risk and costs deep sleep. See [[sleep-evening]].']
  ],

  micronutrients: [
    ['The four that actually show up in a face',
      'Iron: feeds the hair follicle, which is one of the most metabolically demanding tissues in the body and among the first to shut down when iron is short. Low ferritin is associated with telogen effluvium, though the threshold is contested. The studies supporting a cutoff cluster around 20 to 30 ng/mL, not the 70 ng/mL figure that circulates on forums, and at least one study found no significant difference at all. Ferritin also rises with inflammation independently of iron stores, which makes it a noisy marker. Zinc: a cofactor for over 300 enzymes, needed for wound healing, skin barrier integrity and testosterone synthesis; deficiency produces a characteristic rash and hair loss, and correcting it helps, but supplementing above normal in someone who is not deficient does not raise testosterone. Vitamin D: a prohormone made in skin from UVB, with receptors in the hair follicle and in immune cells. Vitamin A, as retinoids: the single most evidenced family of molecules for skin texture, discussed in its own right. See [[c-tretinoin]].'],
    ['Why most supplements do nothing for you',
      'Micronutrients work like a floor, not a dial. Being deficient causes a measurable problem; correcting the deficiency fixes it; going above normal mostly does nothing, and for a few it does harm. Zinc above about 40 mg a day long-term interferes with copper absorption. Vitamin A as retinol is fat-soluble and genuinely toxic in excess, including hair loss and liver damage, and high intake in pregnancy causes birth defects. Selenium has a narrow window between adequate and toxic, and selenium toxicity causes hair loss. Biotin is the clearest case of a supplement sold for a problem it does not solve: it helps hair only in true biotin deficiency, which is rare, and it interferes with lab assays, including troponin and thyroid tests, which has caused real misdiagnoses.'],
    ['Test before you treat',
      'If hair shedding or skin quality is the complaint, the useful move is a blood panel rather than a stack: ferritin with a marker of inflammation alongside it, vitamin D, thyroid function, and zinc if there is a reason to suspect it. Correct what is actually low. Everything else in the bottle is expensive urine, and a few items in it carry real downside at the doses sold.']
  ],

  hydration: [
    ['What water does and does not do for skin',
      'Skin hydration is mostly controlled at the barrier, not by intake. The stratum corneum holds water using natural moisturising factor inside the corneocytes and a lipid matrix of ceramides, cholesterol and fatty acids between them, and how much it holds depends on how intact that matrix is. Drinking more water when you are already hydrated does not push more water into it; the kidney simply handles the surplus. The trials that do show a skin effect from water intake are in people who were drinking very little to begin with. The lever that works is the barrier: moisturiser, not volume. See [[skin-routine]].'],
    ['Where fluid genuinely matters for how you look',
      'Dehydration shows up as looser skin turgor, duller colour from reduced blood flow, and worse training performance, which costs you indirectly. Sodium matters too, and usually in the opposite direction to what people assume: a sudden high-sodium load pulls water into the interstitial space and shows as facial and periorbital puffiness the next morning, while chronically low sodium with high training volume causes cramping and poor performance. The visible puffiness is transient and resolves in a day or two. It is not fat, and cutting salt to nothing is not the answer.'],
    ['How much, practically',
      'Roughly 30 to 35 ml per kg of body weight per day is a reasonable baseline, plus about 500 ml per hour of hard training, and more in heat. The check that needs no arithmetic is urine colour: pale yellow through the day. Clear all day means you are drinking more than you need, which is harmless but pointless, and in extreme cases of very high intake with low sodium, dangerous.']
  ],

  'caffeine-alcohol': [
    ['Caffeine, half-lives and the arithmetic of a cut-off',
      'Caffeine is cleared mostly by the liver enzyme CYP1A2, and its half-life in a healthy adult is about five to six hours. That means a coffee at 4pm still has a quarter of its caffeine in you at 2am. Clearance varies several-fold between people on CYP1A2 genotype alone, and is slowed by oral contraceptives and by pregnancy, and sped up by smoking. The mechanism is adenosine blockade, so caffeine does not remove sleep pressure, it hides it; the pressure is still there when the block lifts. In the controlled work, caffeine taken even six hours before bed measurably cut total sleep time in people who reported no effect on their own sleep. Self-report is unreliable here, which is the main argument for a fixed cut-off rather than judging by feel. Nine hours before lights out is a conservative default.'],
    ['Alcohol, in the order the night falls apart',
      'Alcohol increases GABA activity, which is why it sedates, and it suppresses REM in the first half of the night. As it is metabolised, there is a rebound: sympathetic activity rises, heart rate goes up, and the second half of the night fragments. Net effect, the night is shorter in both deep sleep and REM even if time in bed is unchanged. On top of that it is a diuretic through vasopressin suppression, it dilates facial blood vessels, which shows as flushing and over years can contribute to persistent redness, and it is roughly 7 kcal per gram with no satiety value. The facial puffiness the next morning is fluid shift plus poor sleep together.']
  ],

  'food-skin-hair': [
    ['Which nutrients the skin and the follicle actually need',
      'Vitamin C is a required cofactor for prolyl and lysyl hydroxylase, the enzymes that stabilise the collagen triple helix. Without it collagen cannot cross-link properly, which is what scurvy is. Protein supplies the amino acids for keratin, which is what hair is made of, and for collagen, which is roughly 70% of the dry weight of the dermis. Omega-3 fatty acids are incorporated into cell membranes and into the skin\'s lipid barrier and have anti-inflammatory effects relevant to acne and eczema, with modest trial support. Iron and zinc feed the follicle. The pattern here is the same one as everywhere else in nutrition: being short of any of these causes a visible problem, and loading up beyond adequacy does not produce an extra benefit.'],
    ['Diet claims about acne, sorted',
      'Reasonable evidence: high glycaemic load diets are associated with acne, and low-glycaemic interventions improved it in small randomised trials. Consistent but small: skim milk in particular shows a repeated association in observational data, with whole milk weaker, and the proposed mechanism being IGF-1 and insulin rather than fat. Weak or absent: chocolate specifically, greasy food causing greasy skin, and most of the elimination diets sold online. Acne is driven mostly by androgen-driven sebum, follicular hyperkeratinisation, Cutibacterium acnes and inflammation, and diet modulates the first of those at the edges. If acne is the main complaint, treatment beats diet. See [[skin-routine]].'],
    ['What diet cannot do for hair',
      'Androgenetic hair loss is driven by DHT acting on genetically susceptible follicles, progressively shortening the growth phase until the follicle miniaturises. No food changes that. What diet can do is cause or fix diffuse shedding: a sharp calorie drop, a crash diet, low iron or an illness pushes a large share of follicles into the resting phase at once, and the shedding shows up two to three months later. That kind is reversible when the cause is fixed, and distinguishing it from pattern loss by where the hair is thinning matters more than any supplement. See [[forum-hair]].']
  ],

  /* ------------------------------------------------------------- training */

  'training-basics': [
    ['The three mechanisms, and which one you actually control',
      'Muscle grows mainly from mechanical tension sensed by the fibre and transduced into a signal to build more contractile protein. Metabolic stress and muscle damage were long treated as co-equal drivers; current reading is that damage is mostly a side effect rather than a cause, and metabolic stress works largely by increasing motor unit recruitment at the end of a hard set. The thing you control is tension across a full range, close enough to failure that the high-threshold motor units are recruited and the final reps are slow. This is why the last few reps of a set do most of the work, and why a set stopped five reps short does very little.'],
    ['Volume, load and proximity to failure, with the numbers',
      'Volume: the meta-regressions show a graded dose-response, more weekly sets producing more growth, with the commonly cited working range being 12 to 20 hard sets per muscle per week. The reviews behind that range are small and mostly in young trained men, and at least one analysis argues the curve turns over rather than rising indefinitely. Load: anywhere from about 30% to 85% of your one-rep max grows muscle similarly provided the set is taken close to failure, so the rep range is far less important than people think. What load changes is strength, which is specific, and fatigue, which is higher at both extremes. Proximity to failure: zero to three reps in reserve is the productive band. Further than that and the set is mostly warm-up; consistently to failure and fatigue cost you more sets later in the week than the extra rep bought.'],
    ['Range of motion, and the lengthened-position question',
      'Training through a full range beats a short partial range for growth in almost every comparison. The newer and more interesting claim is that partials performed in the stretched position may beat full range, and the evidence is genuinely split: a 2025 review of longer versus shorter muscle length training found larger size and fascicle length increases at long muscle lengths, and one meta-analysis of 23 studies found long-length partials generally outperformed full range, while another summary of 23 trials found partial and full range similarly effective with the long-length advantage not statistically significant. The proposed mechanisms, including IGF-1 signalling, are not well supported. The defensible position: train through a full range, bias your exercise selection toward ones that load the muscle in a stretched position, and treat lengthened partials as a reasonable extra rather than a replacement.'],
    ['Progressive overload is a measurement problem',
      'The signal to grow comes from doing more than the muscle is adapted to. Over a career that means adding weight, but week to week it usually means adding a rep at the same weight, adding a set, or improving control at the same numbers. The practical failure mode is not knowing which of those happened, because nobody remembers last week accurately. Write the sets down. A training log is the single highest-return habit in this section and it costs nothing.']
  ],

  muscle: [
    ['Which muscles change how you look, and why',
      'The visual effect of muscle on a male frame comes almost entirely from silhouette width at the shoulders against width at the waist, plus the thickness of the neck relative to the head. The lateral deltoid is the single highest-return muscle, because it sits at the widest point of the outline and its size is almost entirely trainable. Upper back thickness, the trapezius and rhomboids, fills the outline from behind and holds the posture that makes everything else read. The upper chest builds the shelf that makes the torso look full from the front. The neck, discussed separately, frames the jaw. Arms and legs matter far less to the clothed silhouette than the time most people spend on them implies. See [[train-frame]].'],
    ['How fast muscle is actually built',
      'A well-trained beginner male can expect roughly 0.9 to 1.1 kg of muscle per month in the first year, around half that in the second, and progressively less after. Women gain at roughly half those rates in absolute terms, similar rates relative to starting mass. Those are the upper end, assuming a calorie surplus, adequate protein and consistent training, and nobody holds them in a deficit. The implication for how you look is that the frame is a multi-year project and the fat loss on top of it is a multi-month one, which is why getting lean usually changes a face first and the frame catches up after. See [[get-lean]].'],
    ['Creatine, since it is the one supplement that works',
      'Creatine monohydrate increases phosphocreatine stores in muscle, which regenerates ATP during short intense efforts. The downstream effect is being able to do a couple more hard reps, which over months is more total volume and therefore more growth. It is among the most studied supplements in existence, with a consistent small-to-moderate effect on strength and lean mass and a long safety record in healthy people. The weight gained in the first weeks is intramuscular water, not fat, and it does not cause hair loss despite one small study that found a DHT increase and has not been replicated. Monohydrate is the researched form; the expensive variants have no advantage.']
  ],

  'neck-training': [
    ['Why the neck changes a jawline',
      'The sternocleidomastoid runs from behind the ear to the collarbone and defines the side of the neck. The upper trapezius fills behind it. Together they set neck circumference, and neck circumference relative to head width is part of what makes a jaw read as wide, because the jawline is seen against the neck behind it. A thin neck leaves the mandible floating with nothing to contrast against; a thick one gives the jaw a base. This is a real and trainable effect and it is one of the few places where the forum emphasis matches the anatomy. What it is not is a change in bone: the mandible itself does not widen.'],
    ['What the evidence supports, carefully',
      'Direct neck training with progressive resistance does increase neck size and strength. The cleanest finding in the literature is that compound lifting alone did not produce the same effect, so the neck does need to be trained directly to grow. Neck strength training is also used in contact sports, where the rationale is reducing head acceleration on impact. The reason this section is more cautious than the rest is the structure involved: the cervical spine carries the spinal cord, and the neck musculature is small and easy to strain. Progress here should be slower than anywhere else in your training.'],
    ['Posture is half of it',
      'Forward head posture moves the skull in front of the shoulders. Because the head weighs 4 to 5 kg, every centimetre forward multiplies the load on the cervical extensors and the muscles at the front of the neck shorten. Visually, it collapses the angle between the jaw and the neck, which is the angle that reads as a jawline, and it makes a submental region look fuller than it is. Correcting it does not require a programme: it requires the upper back strength to hold the position and enough awareness to stop collapsing into a screen. The visual change from standing properly is immediate and is often larger than months of training. See [[posture]].']
  ],

  posture: [
    ['What posture is, mechanically',
      'The common pattern is a forward head over rounded shoulders with an anteriorly tilted pelvis. The usual explanation, that specific muscles are tight and others weak in a fixed pattern, is a simplification that has not held up well. What is better supported is that posture is largely a matter of position habit and of having enough strength and endurance in the positions you want to hold. Thoracic mobility matters because a stiff upper back makes an upright chest position impossible to hold regardless of strength. Upper back endurance matters because holding the position for hours is an endurance task, not a strength one.'],
    ['Why it changes your face and not just your frame',
      'Head position sets the cervicomental angle, the angle between the underside of the jaw and the front of the neck, which is one of the strongest determinants of whether a jawline reads as defined. It also changes how the chin projects in profile and how much submental tissue is visible. In photographs the effect is large enough that the same person, same body fat, looks substantially different in two postures. This is also why profile photos are easy to manipulate and why comparing your own progress photos requires fixing head position and camera height. See [[convexity]].']
  ],

  cardio: [
    ['The interference effect, with the actual numbers',
      'The worry is that endurance work blunts the muscle-building signal, through AMPK activation opposing mTOR. In the meta-analyses, hypertrophy is the outcome least affected: a 2021 review of 43 studies concluded concurrent training does not compromise hypertrophy or maximal strength, and found no difference between cycling and running. Where interference does show is explosive power, which is consistently attenuated, and lower-body strength in men, where a 2023 review of 59 studies found a small effect. Practically: walking is free, two or three moderate sessions a week cost nothing visible, and the way to reduce what interference exists is to separate the sessions, do the lifting first if they are in the same session, and not to do large volumes of running on leg days.'],
    ['Why walking is the one everybody underrates',
      'Low-intensity walking burns fat without producing meaningful fatigue, so it adds to the deficit without taking anything out of your training. It also does not drive compensatory hunger the way hard cardio does. Its contribution runs through non-exercise activity, which is also the component that falls silently when you diet, so setting a step count as an explicit daily number defends the part of your burn that otherwise erodes. Ten thousand steps is not a magic figure, it came from a pedometer marketing campaign, but a fixed target in the 8,000 to 12,000 range is a sensible and well-supported one.'],
    ['Blood flow and skin',
      'Aerobic exercise improves endothelial function and microvascular density, including in skin. The visible effect is colour and the flush after training, and there is reasonable evidence that regular aerobic exercise improves the skin\'s capacity to deliver blood and clear heat. The claims that go further, that cardio detoxifies the skin or clears acne through sweating, have no mechanism behind them; sweat is not an excretory route for anything that matters, and sweat left on the skin under friction can make acne mechanica worse. Wash after training.']
  ],

  recovery: [
    ['What recovery actually is',
      'Muscle protein synthesis is elevated for roughly 24 to 48 hours after a hard session in trained people, longer in beginners. That window is why training a muscle twice a week generally beats once: you restart the signal before it has fully decayed. Soreness is a poor guide to any of it. Delayed onset muscle soreness peaks 24 to 72 hours after unfamiliar work, is driven by eccentric loading and inflammation, and fades as you repeat the movement, so a muscle that stops getting sore is adapting, not being undertrained.'],
    ['How to know you are under-recovered',
      'The useful signals are performance and sleep, not feel. Strength dropping across two consecutive sessions on exercises you are not deliberately pushing, resting heart rate drifting up over a week, sleep getting worse rather than better, and motivation falling off a cliff, together mean the volume is ahead of the recovery. Any one of them alone usually means you slept badly. The fix is almost never a complete stop; it is a week at roughly half the usual volume, keeping the loads, which preserves the adaptation while the fatigue clears.'],
    ['What helps and what is theatre',
      'Helps: sleep, enough calories, enough protein, and a week of reduced volume when you need one. Modest at best: massage and foam rolling, which reduce the sensation of soreness without changing the recovery of force output. Theatre or worse: ice baths immediately after lifting, which appear to blunt the hypertrophy signal by damping the inflammatory response you are trying to produce. If you want cold for sleep or for feel, put it away from training sessions. See [[sleep]].']
  ],

  'train-waist': [
    ['Why spot reduction does not work',
      'Fat is mobilised hormonally, through adrenaline and noradrenaline acting on adrenergic receptors on the fat cell, and the free fatty acids are then transported in the blood to wherever they are used. The muscle you just trained does not have first call on the fat sitting above it. The studies that trained one limb and measured both found no meaningful local difference. Where your fat comes off is set by receptor density and blood flow in each depot, which is genetic. Ab training builds the abdominal muscles, which is worth doing; it does not thin the layer in front of them.'],
    ['What actually makes a waist look smaller',
      'Three things, in order of size. Body fat, which thins the layer over the abdomen and particularly the flanks. Shoulder and upper back width, which changes the ratio without changing the waist at all, and is the lever most people underuse. Posture and bracing, which stops the ribcage collapsing and the belly pushing forward. A fourth, smaller one: avoiding heavy loaded side bends and weighted twists, which build the obliques in a way that can thicken the waist outline, though the effect is much smaller than forum posts suggest and takes years of dedicated loading to appear.']
  ],

  'home-training': [
    ['Why bodyweight training works until it does not',
      'The mechanism that drives growth is tension close to failure, and bodyweight exercise supplies that perfectly well as long as the exercise is hard enough that you fail in a reasonable rep range. The limit arrives when it is not: once you can do 25 push-ups, the set is an endurance task and the growth signal has mostly gone. The answers are the same ones used in a gym, applied differently. Make the lever longer, elevate the feet, slow the eccentric, reduce the base of support, move to a one-limb version, or add load with a bag. Progression is the thing to keep, not the equipment.'],
    ['The cheapest useful equipment, ranked',
      'Resistance bands, because they add load to pulling movements, which are the hardest to load with bodyweight alone and the most important for the frame. A pull-up bar, because vertical pulling is the single best upper-back exercise and there is no good bodyweight substitute. Adjustable dumbbells last, because they do everything but cost the most per unit of progress. A bag with books in it covers much of what the dumbbells do for nothing.']
  ],

  /* ------------------------------------------------------------------ sun */

  sun: [
    ['UVA and UVB do different damage',
      'UVB is shorter wavelength, is absorbed in the epidermis, causes sunburn, and is what makes vitamin D in the skin. It is also the main driver of direct DNA damage, forming cyclobutane pyrimidine dimers, which is the mutation route to most skin cancer. UVA is longer, penetrates to the dermis, generates reactive oxygen species and degrades collagen and elastin, and passes through window glass, which UVB largely does not. So UVB burns you and UVA ages you, and an SPF number only tells you about the first of those. This is why broad-spectrum matters and why a high SPF with poor UVA protection is worse than it looks. See [[sunscreen]].'],
    ['Photoageing, with the proportions',
      'Studies comparing sun-exposed and sun-protected skin on the same person attribute the large majority of visible facial ageing to UV rather than to chronological ageing, with the commonly quoted figure being around 80%. The mechanism is matrix metalloproteinases, enzymes that UV exposure upregulates in fibroblasts and keratinocytes, which cut collagen and elastin faster than they are replaced. Over decades, the dermis loses structure, elastic fibres clump, and the skin develops the thickening, yellowing, deep wrinkling and uneven pigment that reads as an aged face. The clearest demonstrations of this are the published photographs of people with decades of one-sided occupational sun exposure, where the two halves of a face differ by what looks like twenty years.'],
    ['Tanning is damage that happens to look good',
      'A tan is melanin produced by melanocytes in response to UV-induced DNA damage and distributed to surrounding keratinocytes, where it sits over the nucleus as a physical shield. It is the skin\'s record of injury. A tan provides roughly SPF 3 to 4 of additional protection, which is not meaningful protection but is sometimes quoted as though it were. The appearance benefit is real and worth being honest about: in rating studies, moderate tan and particularly the carotenoid-driven golden tone both read as healthier. The cost is cumulative and not reversible. See [[tanning]].']
  ],

  'vitamin-d': [
    ['The pathway, step by step',
      'UVB at 290 to 315 nm converts 7-dehydrocholesterol in the epidermis to previtamin D3, which isomerises thermally to vitamin D3. The liver hydroxylates it to 25-hydroxyvitamin D, which is the form measured in a blood test, and the kidney converts that to the active hormone calcitriol. Three practical consequences fall out of the chemistry. First, glass blocks UVB, so sun through a window makes no vitamin D. Second, the sun must be high enough: below roughly 45 degrees of solar elevation the atmosphere absorbs almost all the UVB, which is why winter at high latitude makes none regardless of how long you sit out. Third, melanin competes for the same photons, so darker skin needs substantially longer exposure for the same synthesis.'],
    ['How much sun, and why supplementing is usually better',
      'The exposure needed is short: for light skin in summer midday sun, in the range of 10 to 20 minutes on arms and legs, well short of burning, a few times a week. The problem is that this is the same exposure that drives photoageing and skin cancer risk, and the face is both the most exposed and the part you care about most. Supplementing separates the two. It is cheap, it carries essentially no cosmetic cost, and the dose can be set from a blood test rather than guessed from latitude and cloud cover. Keep the sun for the light signal to your body clock, which needs no UV at all and works fine through a hat and sunscreen. See [[light]].']
  ],

  sunscreen: [
    ['How the two kinds work',
      'Organic (so-called chemical) filters absorb UV photons and release the energy as heat. Which wavelengths a product covers depends entirely on which filters are in it: avobenzone covers UVA but degrades in light unless stabilised, and the newer filters available outside the United States, such as bemotrizinol, bisoctrizole and Tinosorb, cover the UVA range more thoroughly and are more photostable. Inorganic (mineral) filters, zinc oxide and titanium dioxide, mostly scatter and reflect, and zinc oxide alone gives genuinely broad coverage. The practical point is that SPF measures UVB protection only. For UVA you need the separate marker: the PA rating in Asia, the UVA-in-a-circle logo in Europe, or broad-spectrum labelling.'],
    ['The amount is where almost everyone fails',
      'SPF is measured at 2 mg per square centimetre of skin. In real use people apply roughly a quarter to half of that, and protection falls faster than linearly, so an SPF 50 applied thinly can behave like an SPF 10 to 15. For a face and neck, the quantity that reaches the test density is about a third to a half of a teaspoon, or the two-finger-length rule. Reapplication every two hours matters outdoors, both because organic filters degrade and because the film is rubbed and sweated off. A higher SPF applied properly once beats a lower one applied badly, but neither beats shade and a hat in the middle of the day.'],
    ['The safety questions, answered plainly',
      'Some organic filters are absorbed into the bloodstream at measurable levels, which regulators have asked for more data on. Absorption is not the same as harm, and no study has shown a health effect in humans at normal use. Set against it is the large and consistent evidence that regular sunscreen use reduces squamous cell carcinoma, melanoma and photoageing, including a randomised trial where the daily-use group showed significantly less skin ageing after four and a half years. If the absorption question bothers you, mineral filters sidestep it entirely. The option that is not on the table is skipping it.']
  ],

  tanning: [
    ['The carotenoid route, which is the one without the damage',
      'Carotenoids from food, mostly beta-carotene and lycopene, are deposited in the stratum corneum and in subcutaneous fat, and give skin a yellow-golden cast. In controlled rating studies, this carotenoid colouration was preferred over melanin tan in the same faces, and the effect is detectable within weeks of raising intake. It is harmless and reversible, and at very high intake it produces carotenodermia, a visible orange tint that is cosmetically unwanted but medically benign. Beta-carotene supplements are the exception worth flagging: in two large trials, high-dose beta-carotene increased lung cancer risk in smokers. Get it from food.'],
    ['Sunbeds and the risk, numerically',
      'Tanning beds emit mostly UVA at intensities well above midday sun. The International Agency for Research on Cancer classifies ultraviolet-emitting tanning devices as Group 1, carcinogenic to humans, the same category as tobacco. First use before age 35 is associated with a substantially increased melanoma risk in pooled analyses, and risk rises with number of sessions. This is one of the few places in these pages where the evidence is strong enough to say plainly that the trade is bad: the appearance gain is modest and temporary, and the risk is large and permanent.'],
    ['Self-tanner, and what it actually is',
      'Dihydroxyacetone reacts with amino acids in the dead cells of the stratum corneum, in the Maillard reaction, producing brown melanoidins. It is not melanin, it sits only in the outermost layer, and it sheds with those cells over five to seven days. It offers essentially no UV protection, which is the most common and most dangerous misconception about it. Topical application has a long safety record; inhaling the spray form has not been well studied, so hold your breath in a booth.']
  ],

  light: [
    ['Light is a drug with a dose and a timing curve',
      'The response is not linear in intensity but roughly logarithmic, and it depends enormously on when the light lands. The reference point is your core temperature minimum, roughly two hours before your natural wake time. Bright light in the hours after that minimum advances your clock, making you sleepy earlier the following night. Bright light in the hours before it delays your clock. This is the phase response curve, and it explains why the same light helps one person and wrecks another: a night owl getting bright light at 11pm is pushing themselves later, while the same light at 7am would pull them earlier.'],
    ['Practical doses',
      'Morning: 10 minutes outdoors on a clear day, 20 to 30 on an overcast one, within an hour of waking, no sunglasses, and no need for direct sun. Daytime: as much as is convenient, which mostly means working near a window and taking walks. Evening: dim the room, not just the screen, because overhead lighting is usually the larger dose. Night: dark enough that you cannot see your hand, because the melanopsin cells respond through closed lids. For anyone shift-working or at high latitude in winter, a 10,000 lux light box at a fixed morning time is the evidenced substitute. See [[sleep-morning]].']
  ]
};

/* Extra table rows for pages that were thin on numbers. */
export const XROWS = {
  'get-lean': [
    ['Rate that keeps muscle', '0.5% to 1% of body weight per week. Faster costs lean tissue'],
    ['Where the face changes', 'Under the chin and the jawline first, cheeks later. The order is genetic'],
    ['Where it stops helping', 'Below about 10% to 12% body fat most men look gaunt rather than lean'],
    ['Protein in a deficit', 'Higher, not lower. 2.0 to 2.4 g per kg of body weight'],
    ['Hair shedding', 'A sharp loss can trigger shedding 2 to 3 months later. Reversible'],
    ['How to check', 'Weigh daily, compare weekly averages. Adjust by 100 to 200 kcal after 2 flat weeks']
  ],
  muscle: [
    ['First year, male', 'About 0.9 to 1.1 kg of muscle a month at best, in a surplus'],
    ['Second year', 'Roughly half that. It slows every year after'],
    ['Female rates', 'About half in absolute terms, similar relative to starting mass'],
    ['Weekly volume', '12 to 20 hard sets per muscle per week is the usual working range'],
    ['Frequency', 'Twice a week per muscle beats once. The growth signal lasts 24 to 48 hours'],
    ['Highest-return muscles', 'Side shoulders, upper back, upper chest, neck'],
    ['Rep range', '5 to 30 reps all grow muscle if the set ends close to failure'],
    ['In a deficit', 'Beginners can gain while losing fat. After that, expect to hold, not gain']
  ],
  'neck-training': [
    ['Why it works', 'Neck circumference against head width is part of what makes a jaw read wide'],
    ['What it will not do', 'Widen the mandible. The bone does not change'],
    ['Frequency', '2 to 3 times a week, light, high reps, slow'],
    ['Load', 'Start with no added weight at all. Add resistance only once the range is pain-free'],
    ['Stop immediately if', 'Dizziness, pins and needles into the arms, or any pain into the shoulder blade'],
    ['Posture half', 'Forward head posture collapses the jaw-to-neck angle. Fixing it changes a profile instantly'],
    ['Head weight', '4 to 5 kg. Every centimetre forward multiplies the load on the neck extensors']
  ],
  cardio: [
    ['Interference', 'Hypertrophy is the outcome least affected. Power and lower-body strength show more'],
    ['If you do both', 'Lift first, or separate the sessions by several hours'],
    ['Walking', 'No meaningful fatigue cost and less compensatory hunger than hard cardio'],
    ['Hard sessions', '2 a week is plenty alongside lifting'],
    ['Skin', 'Improves microvascular blood flow. It does not clear acne, and sweat left on skin can worsen it']
  ],
  'meal-timing': [
    ['Anabolic window', 'Several hours wide, not 30 minutes. A pre-training meal covers it'],
    ['Fasted training', 'The one case where eating soon after does matter more'],
    ['Fasting, matched calories', 'Same fat loss as spreading the food out. The benefit is adherence'],
    ['Cost of a short window', 'Harder to get 3 to 4 protein feedings in'],
    ['Late eating', 'Handled slightly worse by the clock, but small next to the daily total'],
    ['Why stop 2 hours before bed', 'Sleep quality, not fat loss']
  ],
  'sleep-problems': [
    ['Neck circumference', 'Above about 43 cm in men is an apnoea risk factor'],
    ['Face and apnoea', 'A recessed jaw, narrow maxilla and high palate all narrow the airway'],
    ['The signs that matter', 'Loud snoring with witnessed pauses, waking unrefreshed, daytime sleepiness'],
    ['How it is diagnosed', 'A sleep study. Not a forum thread, not an app'],
    ['Why treat it', 'Untreated it raises cardiovascular risk regardless of how you look']
  ],
  protein: [
    ['Daily target', 'About 1.6 g per kg, up to about 2.2. More in a deficit'],
    ['Leucine threshold', '2 to 3 g of leucine per sitting switches on the growth signal'],
    ['Per meal', '20 to 40 g of a complete protein clears it. Plant sources need more'],
    ['The 100 g study', 'A big dose was not wasted, but less of it ended up in muscle per gram'],
    ['Collagen', 'Does not count toward your training protein. No tryptophan, low leucine'],
    ['Kidneys', 'High protein does not harm healthy kidneys']
  ]
};
