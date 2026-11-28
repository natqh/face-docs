// "How to do it safely" for every forum method, keyed by page id. Each row: [method, safest way].
// Low-risk methods get full steps. Licensed medicines get label directions and the checks a doctor would do.
// Unlicensed drugs, self-injection, DNP and bone smashing get harm reduction only: checks, warning signs, when to get help.

export const SAFE_NOTE = 'Prescription medicines: only through a doctor, at the licensed directions. Unlicensed products and self-injection: there is no established safe amount, so those rows give checks, warning signs and when to get help instead of doses.';

const ER = 'Call emergency services';

export const SAFE = {
  'forum-maxilla': [
    ['Mewing', 'Rest the whole tongue on the palate, lips together, teeth lightly apart, breathe through the nose. Gentle contact only. Stop if teeth shift, the jaw clicks or aches, or you get headaches'],
    ['Hard chewing', 'Start with 10 to 15 minutes a day of firm gum, alternating sides. Add 5 minutes a week up to about 30 to 45. Stop for a week at any jaw-joint pain, clicking or locking. Never chew through pain'],
    ['Thumb pulling', 'Not recommended: force on the teeth moves teeth, not bone. If you do it, use light pressure only, stop at any tooth soreness or looseness, and have a dentist check your bite'],
    ['MSE, MARPE', 'Only through an orthodontist, with a 3D scan (CBCT) first to check the seam. Turn the screw exactly as prescribed. Report pain that does not settle, uneven opening or a loose screw'],
    ['Facemask', 'Only prescribed. Wear for the hours set, usually 12 to 14 a day. Check the skin under the pads for sores daily'],
    ['HGH, puberty hormones', 'Only through a paediatric endocrinologist with bone-age X-rays and blood tests. See [[forum-puberty]]'],
    ['Vitamin D, K2, calcium', 'Test vitamin D first. Stay at or under 100 µg (4,000 IU) of vitamin D a day. Calcium from food first'],
    ['Le Fort I, implants, filler', 'See [[choosing]]. Filler only by a licensed injector who keeps a dissolving enzyme on site']
  ],
  bonesmashing: [
    ['Before anything', 'The documented outcomes are injuries, so no routine is given here. Anyone already doing it should read the rows below'],
    ['Never strike', 'The eye socket, the area under the eye, the temples, the nose, the throat or the back of the head. These are thin or sit over nerves, the eye and the brain'],
    ['Stop immediately and see a doctor if', 'Numbness or tingling in the cheek, lip or teeth. Double vision. A step or dent you can feel in the bone. Swelling still present after 72 hours. Tooth pain or a changed bite'],
    [ER + ' if', 'Vision loss, severe headache, vomiting, confusion, clear fluid from the nose, or the eye sinking or bulging'],
    ['Scar tissue', 'Already-formed scar tissue does not go away. Tell any future surgeon about it'],
    ['If the aim is projection', 'Filler and implants add the same kind of visible volume under supervision. See [[injectables]], [[implants]]']
  ],
  'forum-jaw': [
    ['Mastic and hard gum', 'Same as hard chewing: build from 10 to 15 minutes, both sides evenly, rest days, stop at joint pain or clicking'],
    ['Jaw exercisers', 'If used, lowest resistance, short sessions, both sides. Stop at any joint pain. A dentist can check the jaw joint first'],
    ['Mewing', 'Gentle tongue posture only. See [[forum-maxilla]]'],
    ['Chin tucks', '10 slow reps, 2 to 3 times a day, pulling the head straight back, no tilting'],
    ['Fat loss', '0.5% to 1% of bodyweight a week. See [[get-lean]]'],
    ['Testosterone, HGH in puberty', 'Doctor only. See [[forum-puberty]]'],
    ['DIY chin filler', 'Do not self-inject. Use a licensed injector. ' + ER + ' if skin turns white, grey, blue or blotchy, or pain is severe during or after any filler: that is a blocked vessel and needs treatment within hours'],
    ['Masseter botox', 'Licensed injector only. Expect a weaker bite for weeks. Report an uneven smile'],
    ['Surgery', 'See [[choosing]]']
  ],
  'forum-cheeks': [
    ['Fat loss', 'Steady deficit, high protein. Stop cutting if your face looks drawn or you feel faint'],
    ['Debloating', 'Lower salt toward 5 g a day and potassium-rich food up. Keep drinking to thirst. Never cut water or salt to near zero'],
    ['Massage, gua sha', 'Light pressure, clean tool, upward strokes. Stop at bruising'],
    ['Cheek filler, implants', 'Licensed injector or surgeon. Vessel-blockage warning signs as in [[forum-jaw]]'],
    ['Buccal fat removal', 'Think long term: faces thin with age. Get more than one surgeon\'s view'],
    ['Fat-dissolving injections', 'Licensed only for under the chin. Off-label cheek use risks facial nerve injury']
  ],
  'forum-eyes': [
    ["Eye-drop fat loss","Do not apply glaucoma drops to the skin to shrink fat. The effect can be one-sided and partly permanent"],
    ["Squinting and \"hunter eye\" training","No routine changes the lid. For photos: relax the forehead, lift the lower lids very slightly, keep the brows level. Holding a squint for long periods deepens crow's feet"],
    ["Eyelid tape","Hypoallergenic eyelid tape on clean, oil-free lids. Place along the crease you want and press for 10 seconds. Remove slowly after wetting with makeup remover. Never overnight, never on irritated skin"],
    ["Minoxidil on brows","1. Wash and dry the brows. 2. Dip a cotton bud in 5% solution and squeeze it nearly dry. 3. Stroke along the brow hair only, staying 1 cm above the lid. 4. Once a day, at night. 5. Wash hands. 6. Rinse the eye with water at once if any gets in. Judge at 3 to 4 months"],
    ["Latisse (bimatoprost) for lashes","Prescription. 1. Remove makeup and contact lenses. 2. One drop on a fresh sterile brush. 3. Draw it along the upper lash line from inner to outer corner, where lashes meet skin. 4. Blot excess. 5. New brush for the other eye. 6. Never on the lower lid. 7. Lenses back in after 15 minutes. Results at 8 to 16 weeks"],
    ["Castor oil","Clean spoolie, tiny amount on the lashes at night. It conditions; it does not grow hair. Stop at irritation"],
    ["Lash lift and tint","Licensed technician. Patch-test the solution 48 hours before. Every 6 to 8 weeks at most"],
    ["Lash extensions","Licensed technician. Patch-test the glue. Ask for lightweight lashes. Have them removed professionally, never pulled off. Break every few months"],
    ["Brow shaping","1. Brush brows up. 2. Start in line with the side of the nose, arch above the outer edge of the iris, tail on a line from the nostril past the outer eye corner. 3. Pluck strays below the brow only, one at a time, in good light. 4. Trim long hairs above the line. 5. Leave the top edge alone"],
    ["Brow lamination and tint","Licensed technician. Patch test. Every 6 to 8 weeks at most"],
    ["Concealer for dark circles","Peach or orange corrector on blue or brown darkness, thin layer. Skin-tone concealer over it. Tap in with a ring finger, do not rub. Set lightly"],
    ["Lumify (brimonidine) drops","One drop per eye, at most once a day, on days that matter, not daily for months. Contact lenses out first, back in after 10 minutes. Stop if redness rebounds"],
    ["Upper-lid and aegyo sal filler","Oculoplastic surgeon or very experienced injector only. Ask how many they do a month, whether they use a cannula, and whether they keep the dissolving enzyme on site. Call emergency services if vision changes during or after"],
    ["Fat grafting for hooding","Oculoplastic surgeon. Expect part of the fat to be reabsorbed and a possible second session"],
    ["Oral minoxidil for lashes","Doctor only. Blood pressure and heart rate checks"],
    ["Eye-colour laser and implants","Not recommended. An independent ophthalmologist opinion first"],
    ["Eye-corner and rim surgery","Oculoplastic surgeon. See [[eye-surgery]]"]
  ],
  'forum-nose': [
    ['Clips, taping', 'If used, minutes not hours, no broken skin. Stop at redness'],
    ['Exercises', 'Harmless'],
    ['Filler', 'Very experienced injector only: the highest-risk filler area. Vision change means emergency care'],
    ['Rhinoplasty', 'Facial plastic or ENT surgeon. See [[rhinoplasty]]']
  ],
  'forum-height': [
    ['Sleep and food', '8 to 10 hours while growing. Enough calories and protein. No hard dieting before growth ends'],
    ['HGH, blockers, MK-677', 'Only a paediatric endocrinologist decides. They check bone age, growth curve, hormones and blood sugar first'],
    ['Growth-plate drugs', 'Trials only. Ask a specialist about enrolling'],
    ['Hanging, stretching', '30 to 60 seconds, a few sets. Stop at shoulder pain'],
    ['Posture', 'See [[posture]]'],
    ['Limb lengthening', 'Specialist limb surgeon with published outcomes. See [[body-surgery]]']
  ],
  'forum-frame': [
    ['Shoulder training', 'See [[train-frame]]. Warm up, controlled reps'],
    ['Collarbone and HGH', 'Doctor only'],
    ['Dead hangs, pullovers', 'Build up from 20 seconds. Stop at sharp shoulder pain'],
    ['Neck training', 'Start with bodyweight or a light plate, 15 to 20 reps, slow. Add load weekly'],
    ['Collarbone surgery', 'Experimental. Independent orthopaedic opinion first']
  ],
  'forum-puberty': [
    ['Any hormone during puberty', 'Only a paediatric endocrinologist. Bone-age X-ray, blood tests and growth curve first'],
    ['Warning signs to tell a doctor about', 'Rapid acne, voice change or body hair in a young child, breast growth, headaches, vision changes, very fast or stalled growth'],
    ['Insulin in "stacks"', 'Never without a doctor. ' + ER + ' for confusion, shaking, sweating or collapse: low blood sugar can kill within hours']
  ],
  'forum-skin': [
    ['Tretinoin, adapalene, retinol', 'At night on dry skin, one pea for the whole face. Every third night for 2 weeks, every other night for 2 weeks, then nightly. Moisturiser over it. Sunscreen every morning. Not in pregnancy'],
    ['Accutane', 'Dermatologist only. Blood tests before and during. Two forms of contraception for anyone who can get pregnant. No waxing, peels or lasers during the course. Report low mood at once'],
    ['Benzoyl peroxide', '2.5% to 5% wash or gel in the morning. Leave a wash on for a minute before rinsing. White towels'],
    ['Salicylic, glycolic acid', 'A few nights a week, not the same night as a retinoid at first. Sunscreen next day'],
    ['Azelaic acid, niacinamide, vitamin C', 'Add one at a time, two weeks apart. Vitamin C in the morning, stored cool and dark'],
    ['Sunscreen', 'A quarter teaspoon for face and neck, every morning, reapply every 2 hours outdoors. See [[sunscreen]]'],
    ['Hydroquinone', 'Spot-apply to dark marks only. Use in cycles of up to 3 months, then a break. Stop at darkening or irritation'],
    ['Microneedling', 'In a clinic is safest. At home: only 0.25 to 0.5 mm, sterile roller replaced often, no active acne, not with retinoid the same week'],
    ['Peels', 'Glycolic or salicylic at home at low strength. TCA only in a clinic. Darker skin: pick a clinic experienced with your tone'],
    ['Lasers', 'Licensed clinic, test patch first on darker skin'],
    ['Red light', 'Eye protection. Follow the device times'],
    ['GHK-Cu', 'Use as a cream or serum. Injected use is unlicensed: see [[forum-peptides]]'],
    ['Collagen, zinc', 'Collagen is food. Zinc at most 40 mg a day'],
    ['Vitamin A', 'Do not megadose. Stay under 3,000 µg a day. Liver at most once a week. Never with isotretinoin'],
    ['Spironolactone', 'Women only, through a doctor, with potassium checks']
  ],
  'forum-skin-colour': [
    ['Carotenoids', 'From food: 2 to 3 extra portions a day of carrots, sweet potato, peppers, tomatoes, greens. Avoid beta-carotene pills if you smoke'],
    ['Sun', 'Short exposure, never burn, sunscreen on the face'],
    ['Self-tanner', 'Exfoliate first, thin layers, wash palms. Patch test'],
    ['Tanning beds', 'Avoid'],
    ['Melanotan', 'Unlicensed. See [[forum-peptides]]. Have moles checked by a dermatologist before and during']
  ],
  'forum-hair': [
    ['Finasteride', 'Through a doctor. The licensed hair-loss dose is 1 mg a day. Judge at 6 to 12 months. Report sexual side effects or low mood. Pregnant women must not handle broken tablets'],
    ['Dutasteride', 'Off-label for hair in most countries. Doctor only'],
    ['RU58841, pyrilutamide', 'Unlicensed research chemicals. No safe amount is established. If used, stop at scalp irritation, breast tenderness, or sexual or mood changes, and see a doctor'],
    ['Minoxidil topical', 'Licensed directions: 1 ml of 5% solution, or half a capful of foam, to a dry scalp twice a day. Wash hands. Expect a shed in weeks 2 to 8. Keep away from cats'],
    ['Minoxidil oral', 'Doctor only. Check blood pressure, heart rate and ankles'],
    ['Ketoconazole shampoo', '2 to 3 times a week, leave on 3 to 5 minutes'],
    ['Scalp microneedling', '0.5 to 1.5 mm, once a week, sterile, not on the same day as minoxidil'],
    ['Transplant, scalp advancement', 'See [[choosing]]. Stay on hair-loss drugs after a transplant'],
    ['Hair care', 'Shampoo on the scalp, conditioner on the lengths, low heat'],
    ['Chemical straightening and perms', 'Salon, formaldehyde-free products, at least 8 weeks between treatments'],
    ['Laser hair removal', 'Licensed clinic, test patch, avoid tanning before']
  ],
  'forum-lips': [
    ['Serums, balms, brushing', 'Soft brush, once a week. Balm with sunscreen in the day'],
    ['Lip flip, filler, fat', 'Licensed injector. Start small. Hyaluronic acid filler can be dissolved'],
    ['Lip lift', 'Facial plastic surgeon. Look at healed scar photos at one year'],
    ['Mouth widening devices', 'If used, a few minutes, stop at cracking at the corners'],
    ['Commissuroplasty', 'Facial plastic surgeon. Get more than one opinion']
  ],
  'forum-teeth': [
    ['Carbamide peroxide trays', 'Dentist check first for cavities and gum disease. 10% to 16% for 1 to 2 hours a day, 1 to 2 weeks. Gel only on the teeth, not gums'],
    ['Hydrogen peroxide', 'Low-strength strips or as directed by a dentist. Higher strengths in-office only'],
    ['Strips', 'Follow the box. Stop for a few days at sensitivity'],
    ['Sensitivity', 'Potassium nitrate toothpaste, breaks between rounds'],
    ['Veneers', 'Prosthodontist or cosmetic dentist with a skilled lab. Ask for a mock-up first. They are permanent'],
    ['Daily care', 'Brush 2 minutes twice a day with fluoride, floss once, wait 30 minutes after acidic food']
  ],
  'forum-fat-loss': [
    ['Deficit, protein, steps', 'See [[calories]], [[protein]]'],
    ['GLP-1 drugs', 'Prescription only. Lift weights and eat protein to keep muscle'],
    ['Ephedrine, yohimbine, clenbuterol', 'Prescription or unlicensed stimulants. Not with heart problems, high blood pressure or anxiety. Stop at chest pain, palpitations or tremor'],
    ['T3', 'Doctor only'],
    ['DNP', 'There is no safe way to use it. ' + ER + ' for high temperature, heavy sweating, fast heartbeat, fast breathing or confusion. Cooling and fast hospital care are the only treatment'],
    ['BAM15', 'Not tested in humans'],
    ['Debloating', 'Salt toward 5 g a day, potassium foods up, alcohol down. Never cut water'],
    ['Eplerenone, spironolactone, diuretics', 'Prescription only with potassium and kidney blood tests. Never combine with potassium supplements'],
    ['Water fasting', 'Not beyond a day without medical supervision']
  ],
  'forum-hormones': [
    ['Sleep, vitamin D, fat loss, lifting', 'Free and safe. Test vitamin D before supplementing'],
    ['Zinc, magnesium, boron, herbs', 'Use only if low on a test. Stay under label upper limits'],
    ['Aromatase inhibitors', 'Doctor only, with oestrogen blood tests'],
    ['TRT', 'Through a doctor with a full blood panel'],
    ['Anabolic steroids', 'Not legal or safe without a doctor. If someone uses them: blood work before, during and after (blood count, cholesterol, liver, kidney, blood pressure, hormones), never share needles or vials, and see a doctor for chest pain, breathing trouble or swelling'],
    ['Teenagers', 'Never: they close growth plates early']
  ],
  'forum-peptides': [
    ['All unlicensed peptides', 'No safe amount is established. Purity is unknown'],
    ['If someone uses them', 'New sterile needle every time, never shared, sharps bin for disposal, single-use vials. Do not inject into skin that is red or broken'],
    ['Get help for', 'Spreading redness, heat or pus at an injection site, fever, rash, swelling of the face or throat. ' + ER + ' for breathing trouble'],
    ['Licensed versions', 'Semaglutide, tirzepatide and PT-141 exist as prescription medicines. That is the safe route']
  ],
  'forum-fraud': [
    ['Makeup', 'Shade-match in daylight, blend edges, remove fully at night'],
    ['Lifts', 'Up to about 3 cm stays comfortable. More strains the ankles'],
    ['Hair fibres', 'Set with spray, wash out nightly'],
    ['Fragrance', '2 to 3 sprays on skin, not clothes']
  ],
  'forum-neck': [
    ['Neck training', 'Start light, 15 to 20 slow reps, 2 to 3 times a week'],
    ['Tongue posture', 'Gentle only'],
    ['Chin tucks', '10 reps, 2 to 3 times a day'],
    ['Lipo, fat dissolver, neck lift', 'Licensed surgeon or injector']
  ],
  'forum-frame-2': [
    ['Dead hangs', 'Start at 20 to 30 seconds, build to 60. Shoulders active, not hanging on the joint'],
    ['Reeves deadlifts', 'Light at first, straight back, stop at back pain'],
    ['Delt and back training', 'See [[train-frame]]'],
    ['HGH', 'Doctor only']
  ]
};
