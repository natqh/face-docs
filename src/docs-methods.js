// Forum methods, reported as the forums describe them: the claim, the proposed mechanism, what studies exist, and the risks.
// Sourced from looksmax.org threads (Forward growth 101, DIY forward growth, the bonesmashing guides, HGH 101, Best of the Best)
// and from published studies. The docs do not rule on a method. They say what is claimed and what has been measured.
// No step-by-step for injuring or injecting yourself, and no drug doses.

const HEAD = ['Method', 'Forum claim', 'What studies show', 'Risks'];

export const METHOD_PAGES = [
  { id: 'forum-maxilla', title: 'Upper jaw (maxilla)', cat: 'methods', skull: 'maxilla', img: 'ceph',
    what: 'Every method the forums use for "forward growth" of the upper jaw, with the claim and the evidence side by side.',
    head: HEAD,
    rows: [
      ['Mewing', 'Resting the whole tongue on the palate widens the upper jaw and brings it forward over months to years', 'No controlled trial in adults. In children, tongue posture and nose breathing are linked with how the jaws develop', 'Low when gentle. Forceful "hard mewing" is reported to shift teeth and strain the jaw joint'],
      ['Hard chewing', 'Load through the teeth grows the upper and lower jaw. One megathread says chewing on the front teeth targets forward growth', 'Animals raised on soft food grow smaller jaws. Children given hard gum for a year gained bite force and some jaw rotation. In adults, studies show a stronger, thicker chewing muscle. Bone change has not been measured', 'Jaw-joint pain and clicking, tooth wear, a wider lower face'],
      ['Thumb pulling', 'Pushing up and out on the palate with the thumbs expands it and moves it forward', 'No study. The palate seam opens under steady force held for weeks, which is what an expander delivers', 'Loose or tipped teeth, gum damage'],
      ['Bone-anchored expander (MSE, MARPE)', 'Opens the palate seam in adults and widens the whole upper jaw', 'The seam opens in roughly 80% to 90% of young adults, less often past the late twenties. Widens the nasal airway', 'Pain, uneven opening, failure to split, tipped teeth. Fitted by an orthodontist'],
      ['Facemask (reverse-pull headgear)', 'Pulls the upper jaw forward. Forum advice pairs it with an expander, and with HGH under 20', 'In growing children with an underbite: about 2 to 3 mm of forward movement. With bone anchors in young teens: about 4 mm. In adults: mostly the teeth move. No study adds HGH', 'Flared teeth. Needs 12 or more hours a day for months'],
      ['HGH and puberty hormones', 'More growth hormone and testosterone during puberty grows the jaws further', 'Children treated with growth hormone do show more jaw and face-height growth. Boys given testosterone for late puberty grew longer jaws. Excess growth hormone enlarges the lower jaw more than the upper', 'See [[hgh]], [[steroids]], [[forum-puberty]]'],
      ['Vitamin D3, K2, calcium', 'Supports bone growth', 'Needed to avoid deficiency while growing. Extra has not been shown to grow facial bone', 'High-dose vitamin D raises blood calcium'],
      ['Bone smashing', 'Impact makes bone thicken', 'See [[bonesmashing]]', 'See [[bonesmashing]]'],
      ['Le Fort I surgery', 'Moves the upper jaw forward by a planned number of millimetres', 'Established operation. See [[jaw-surgery]]', 'Numbness, relapse, nose shape change'],
      ['Implants and filler beside the nose and under the eye', 'Hides a set-back upper jaw without moving it', 'Works as camouflage. See [[implants]], [[injectables]]', 'Infection, shifting, filler in a vessel']
    ],
    points: ['Age matters most. Nearly every result above comes from people who were still growing.', 'The forum itself is split on mewing. Some threads call it the foundation, others say the tongue cannot move the jaws forward.', 'The measure: [[maxilla]]. Why adult bone is hard to move: [[how-bone]].'] },

  { id: 'bonesmashing', title: 'Bone smashing', cat: 'methods', skull: 'cheekbones',
    what: 'Repeated blows to the cheekbones, jaw or brow, meant to add projection. The forum argues about what it does. Here are both sides.',
    head: ['Stage', 'What happens in the tissue'],
    rows: [
      ['Minutes to days', 'Swelling and bleeding under the skin and under the bone\'s outer membrane. The area looks bigger straight away'],
      ['Days to weeks', 'Repair cells lay down collagen. Soft scar tissue forms between the bone and the tissue over it'],
      ['Weeks to months', 'The scar tissue tightens and thickens. Sometimes an old blood clot hardens into irregular bone'],
      ['Result', 'A thicker layer over the same bone. Projection can look greater. The bone underneath shows little or no change']
    ],
    points: [
      'Forum claim one: bone thickens under impact, by Wolff\'s law. Users post before-and-after photos as proof.',
      'Forum claim two, from the forum\'s own "true science" guide: the gain is scar tissue, not bone. Its comparison is cauliflower ear, where repeated bleeding and scarring permanently reshape the tissue.',
      'So there is something to it. Scarring can add firm volume that stays. What has not been shown is new bone.',
      'Wolff\'s law itself is real. It describes bone adapting to steady, repeated load carried through the bone, as in chewing or lifting. A blow to the surface is a different kind of force.',
      'Studies: none have measured facial bone before and after. Medical bodies call it a misapplication of Wolff\'s law and report injuries from it.'
    ],
    risks: [
      'Fractures of the cheekbone and of the thin floor of the eye socket.',
      'Damage to the nerve under the eye: numbness or long-term pain in the cheek, lip and teeth.',
      'Double vision if the eye socket breaks.',
      'Asymmetry. Force and placement cannot be matched on both sides, and scar tissue forms unevenly.',
      'Dark marks, broken vessels and thickened skin.',
      'Blows to the chin and brow carry force to the brain.',
      'Scar tissue does not go away, so a bad result is hard to correct. It also makes later surgery there harder.'
    ],
    more: [['Why no instructions here', 'These docs describe the method and its effects. They do not give a routine for it, because the main documented outcomes are injuries.'],
           ['What uses the same idea with evidence', 'Loading bone through the teeth by chewing ([[forum-jaw]]), and adding volume over bone with filler or implants ([[injectables]], [[implants]]), which is the visual effect scar tissue imitates.']] },

  { id: 'forum-jaw', title: 'Lower jaw and chin', cat: 'methods', skull: 'angle', img: 'jawbone',
    what: 'Forum methods for the jawline, jaw angle and chin.',
    head: HEAD,
    rows: [
      ['Mastic and hard gum', 'Grows the chewing muscle and, some say, the jaw bone', 'Adults: stronger bite and thicker chewing muscle within weeks. Bone change not measured. The forum\'s own bonesmashing guide calls this the method that actually loads bone the way Wolff\'s law describes', 'Jaw-joint pain, tooth wear. Makes the lower face wider, which not everyone wants'],
      ['Jaw exercisers', 'Same as gum, faster', 'No published trials. They load the front teeth and joint at angles chewing does not', 'Jaw-joint injury, shifted bite'],
      ['Mewing', 'Sharpens the jawline', 'No adult trial. Pressing the tongue up tightens the area under the chin while held', 'Low'],
      ['Chin tucks and neck posture', 'Brings the jaw forward visually', 'Head position changes how the jaw-neck angle looks. See [[neck]]', 'None'],
      ['Fat loss', 'Reveals the jaw', 'Well supported. See [[get-lean]]', 'None when done sensibly'],
      ['Testosterone and HGH in puberty', 'A bigger lower jaw', 'The lower jaw does grow under both. Excess growth hormone lengthens it out of proportion', 'See [[forum-puberty]]'],
      ['Do-it-yourself chin filler', 'A cheap instant chin', 'Filler adds projection. Self-injection has no safety data', 'An artery sits at the chin. Filler in it kills skin. See [[injectables]]'],
      ['Botox in the chewing muscle', 'A narrower, more V-shaped face', 'Shrinks the muscle for about 6 months', 'Weaker bite, uneven smile if misplaced'],
      ['Genioplasty, implants, jaw surgery', 'Permanent change', 'Established. See [[implants]], [[jaw-surgery]]', 'Numbness, infection, relapse'],
      ['Bone smashing the jaw', 'Thicker bone at the corner and chin', 'See [[bonesmashing]]', 'See [[bonesmashing]]']
    ],
    points: ['Measures: [[gonial-angle]], [[jaw-width]], [[chin]], [[masseter]].'] },

  { id: 'forum-cheeks', title: 'Cheekbones and hollow cheeks', cat: 'methods', skull: 'cheekbones',
    what: 'Forum methods for cheekbone projection and the hollow under it.',
    head: HEAD,
    rows: [
      ['Fat loss', 'Hollows the cheeks and shows the bone', 'Well supported. Facial fat falls with body fat', 'Too lean looks gaunt'],
      ['"Debloating"', 'Less salt, more potassium and water, no alcohol, and facial massage sharpen the face', 'Salt and alcohol do hold water in the face. The change is real, small, and gone within a day or two', 'Extreme water or salt restriction is dangerous'],
      ['Massage and gua sha', 'Drains fluid and slims the face', 'Moves fluid for a few hours. No lasting change measured', 'Bruising if rough'],
      ['Chewing', 'Burns cheek fat', 'No evidence. It grows the muscle below the cheek, which can fill the hollow rather than deepen it', 'See [[forum-jaw]]'],
      ['Bone smashing the cheekbones', 'More projection', 'See [[bonesmashing]]', 'The cheekbone and eye-socket floor are thin. See [[bonesmashing]]'],
      ['Filler and implants', 'Direct projection', 'Established. See [[injectables]], [[implants]]', 'Filler in a vessel, implant shifting'],
      ['Buccal fat removal', 'Permanent hollow', 'Removes the fat pad. Permanent', 'Faces lose fat with age. Can look sunken later'],
      ['Fat-dissolving injections in the cheek', 'Slims the cheek', 'Licensed for under the chin only. Cheek use is off-label', 'Nerve injury, lumps, uneven result']
    ],
    points: ['Measures: [[cheekbones]], [[fwhr]], [[under-eye]].'] },

  { id: 'forum-eyes', title: 'Eye area', cat: 'methods', img: 'eye',
    what: 'Forum methods for tilt, eyelid exposure, deep-set eyes, brows and lashes.',
    head: HEAD,
    rows: [
      ['Eye-drop fat loss (bimatoprost and similar)', 'Applied around the eye, it shrinks the fat and makes the eyes look deeper set', 'This is a documented side effect in glaucoma patients: the fat around the eye shrinks, the upper-lid hollow deepens, the eye sinks back', 'Uneven or one-sided change, drooping lid, darker eyelid skin, permanent browning of light irises. Partly irreversible'],
      ['Squinting and "eye training"', 'Builds the muscle around the eye for a narrower, more hooded look', 'No study. A held squint changes the look only while held', 'Lines at the outer eye from repeated folding'],
      ['Eyelid tape and pulling', 'Lifts the outer corner or creates a fold', 'Tape creates a fold while worn. No lasting change shown', 'Skin irritation, stretched lid skin over time'],
      ['Brow-bone bone smashing', 'A heavier ridge', 'See [[bonesmashing]]', 'A thin wall over an air sinus, next to the eye'],
      ['Minoxidil on brows', 'Thicker, lower-looking brows', 'Small trials show thicker brows', 'Irritation, hair where it drips'],
      ['Lash serum', 'Longer, darker lashes', 'Works. It is the same drug family as the eye drops above', 'The same fat loss and colour changes'],
      ['Upper-lid filler or fat grafting', 'Fills a hollow upper lid, shows less lid', 'Established, by eyelid surgeons', 'Lumps, vessel blockage'],
      ['Eye-corner and under-eye implant surgery', 'Tilt and support', 'Established. See [[eye-surgery]]', 'Hard to reverse']
    ],
    points: ['Measures: [[canthal-tilt]], [[eyelid-exposure]], [[eye-shape]], [[under-eye]].', 'The eye-drop method is the clearest case of a forum method with a real mechanism and real, lasting side effects.'] },

  { id: 'forum-nose', title: 'Nose', cat: 'methods', skull: 'nose',
    what: 'Forum methods for making the nose smaller or straighter without surgery.',
    head: HEAD,
    rows: [
      ['Fat loss and debloating', 'A leaner face has a smaller nose', 'The nose holds very little fat. The skin can swell slightly with salt and alcohol', 'None'],
      ['Nose clips, taping, pressing', 'Steady pressure reshapes cartilage', 'Moulding does work in newborns, in the first weeks of life while cartilage is still soft. No effect has been shown later', 'Sores, broken skin'],
      ['Nose exercises', 'Shortens or narrows the nose', 'No study. The small muscles there move the nostrils, not the frame', 'None'],
      ['Chin and upper-jaw projection', 'The same nose looks smaller on a face that projects more', 'True as a matter of proportion. See [[chin]], [[forum-maxilla]]', 'Depends on the method'],
      ['Filler', 'Hides a bump', 'Works as camouflage for about a year', 'The highest-risk area for filler'],
      ['Rhinoplasty', 'Changes the shape', 'Established. See [[rhinoplasty]]', 'Revision in some patients']
    ] },

  { id: 'forum-height', title: 'Height', cat: 'methods', img: 'hand',
    what: 'Forum "heightmaxxing" methods. Almost all depend on open growth plates.',
    head: HEAD,
    rows: [
      ['Sleep and food', 'Reach full genetic height', 'Supported. Poor sleep and under-eating in childhood cost height', 'None'],
      ['HGH [[c-hgh|(in depth)]]', 'Extra centimetres while plates are open', 'Short children treated for years: about 4 to 6 cm. Closed plates: none. See [[hgh]]', 'See [[hgh]]'],
      ['Hormone blockers', 'Keeps plates open longer', 'Short boys: predicted height up about 5 cm, measured gains less certain. See [[blockers]]', 'Spine bone changes, weaker bones'],
      ['Both together', 'More than either alone', 'One trial in short pubertal boys found the combination added more growth over two years than either drug alone', 'The risks of both'],
      ['Growth-plate drugs such as TYRA-300', 'Releases the brake on growth', 'Tested only in children with dwarfism. See [[growth-plate-drugs]]', 'Unknown in normal skeletons'],
      ['MK-677', 'An oral way to raise growth hormone', 'Raised growth rate modestly in growth-hormone-deficient children in early trials. Not approved', 'Blood sugar, hunger. See [[peptides]]'],
      ['Hanging, stretching, inversion', 'Lengthens the spine', 'Decompresses the discs for a few millimetres. Gone within hours', 'None'],
      ['Sprinting and jumping', 'Stimulates growth plates', 'No study shows added height', 'None'],
      ['Posture work', 'Recovers lost height', 'A slumped posture hides 1 to 3 cm. See [[posture]]', 'None'],
      ['Limb lengthening', '5 to 8 cm as an adult', 'Established. See [[body-surgery]]', 'Major. Months of recovery']
    ],
    points: ['Whether plates are open is read from a hand X-ray. See [[how-height]].'] },

  { id: 'forum-frame', title: 'Frame and neck', cat: 'methods',
    what: 'Forum methods for wider shoulders, a bigger ribcage and a thicker neck.',
    head: HEAD,
    rows: [
      ['Side-shoulder and back training', 'A wider frame', 'Well supported. Muscle adds width over fixed bone. See [[muscle]]', 'Ordinary training injuries'],
      ['Collarbone growth with HGH in the early twenties', 'The collarbone\'s inner growth plate closes last, so it can still lengthen', 'The anatomy is right: that plate fuses in the early to mid twenties. No study has tested growth hormone for collarbone length', 'See [[hgh]]'],
      ['Dead hangs and pullovers for ribcage', 'Expands the ribcage', 'Old bodybuilding belief. No measured ribcage change in adults', 'Shoulder strain'],
      ['Direct neck training', 'A thicker neck', 'Supported. About 13% more neck muscle in 12 weeks in one study. See [[neck-training]]', 'Neck strain if rushed'],
      ['Collarbone lengthening surgery', 'Wider shoulders', 'Experimental, very few surgeons', 'Non-healing bone, nerve injury']
    ] },

  { id: 'forum-puberty', title: 'Puberty hormones ("pubertymaxxing")', cat: 'methods',
    what: 'Adding hormones during puberty to get more height and a more developed face. One of the forum\'s most discussed topics.',
    head: HEAD,
    rows: [
      ['HGH', 'More height and bone while plates are open', 'Works on open plates. See [[hgh]]', 'Blood sugar, swelling, out-of-proportion growth'],
      ['Hormone blockers', 'Delays plate closure for more growing time', 'See [[blockers]]', 'Spine and bone density'],
      ['Testosterone or hCG', 'A more masculine face and frame', 'Boys treated for late puberty do grow longer jaws and taller faces on testosterone. More sex hormone also closes plates sooner', 'Shorter final height, shut-down of natural production. See [[steroids]], [[pct]]'],
      ['The full stack', 'Each drug covers another\'s weakness', 'Combined growth hormone and a blocker has one trial in short boys. Other combinations are untested', 'Every risk at once. Insulin in some stacks can kill']
    ],
    points: ['The forum\'s top HGH guide itself says the drugs should be used under a doctor.', 'Timing is the whole point of the method, and it is what cannot be known without bone-age X-rays and blood tests.', 'What each hormone does normally: [[hormones]], [[puberty]].'] }
];
