// Forum methods, third batch: the compounds the two forums are actually discussing now.
// Sourced from looksmax.org (topical filler guide, aminophylline, monobenzone, SAG21K, KY19382, LOXO-435, erdafitinib,
// eplerenone/debloat, HMTN, MARPE) and looksmax.gg (memantine, VU0486846, IL-7/oxymetholone, TD-198946, WAY-316606/262611,
// AP-811, intrabone injection, Lipo Vela, thermogenic stack, fat graft survival, retatrutide, microdosed trenbolone, DHT).
// Claims are reported as the forums state them. Evidence and risk come from published work.
// No doses for prescription or unlicensed drugs, and no injection technique.

const HEAD = ['Compound', 'Forum claim', 'What studies show', 'Risks'];
const ER = 'Call emergency services';
const RC = 'Research chemical: no human safety data, unknown purity, no established amount';

export const FORUM_PAGES_3 = [
  { id: 'forum-topical', title: 'Topical fillers and local fat', cat: 'methods',
    what: 'Creams the forums use to grow or shrink fat in one spot, instead of injecting filler. From the "Ultimate guide to topical filler" and aminophylline threads.',
    head: HEAD,
    rows: [
      ['Volufiline [[c-volufiline|(in depth)]]', 'Topical filler. Grows fat under the skin, fills hollow under-eyes and lifts cheekbones over weeks',
       'A plant extract (sarsasapogenin) sold as a cosmetic active. The main trial is the maker\'s own: 28 women, one breast treated, about 2.2% more volume in two months. The maker cites up to 8.4% by 3D imaging. Not peer reviewed, breast tissue not face. Dermatologists quoted in press coverage call the change small',
       'Sold as cosmetics, so low. Long-term safety untested. The forum applies it to the under-eye, which no trial has tested'],
      ['Adifyline [[c-adifyline|(in depth)]]', 'A peptide that restores facial volume through a protein called PGC-1 alpha',
       'A cosmetic peptide sold by its maker for volume. Company data only. No independent trial found',
       'Low as a cosmetic. Effect unproven'],
      ['Rosiglitazone (topical)', 'Forces precursor cells to become fat cells where you apply it',
       'An oral diabetes drug that does cause fat gain body-wide. Topical use for facial fat has no human trial',
       'The oral drug carries heart failure and fracture warnings. Absorption through skin is not studied'],
      ['Aminophylline cream [[c-aminophylline|(in depth)]]', 'Spot-reduces fat. The forum uses it on the lower face and under the chin',
       'A 2023 systematic review found five trials. The authors call it safe and modestly effective, but one trial at 2% twice daily for 12 weeks found no significant difference in fat depth or thigh girth, with 9 of 35 getting a skin reaction. The best regimen in the review was 0.5% five times a week for five weeks. All of it is on thighs, not faces',
       'Skin reactions in about a quarter of users in one trial. It is an asthma drug: avoid if sensitive to theophylline'],
      ['Caffeine cream', 'Tightens and slims the area',
       'Draws out water for hours. No lasting fat change', 'None'],
      ['Lipo Vela [[c-deoxycholic|(in depth)]]', 'Dissolves stubborn facial fat in about two weeks, faster than Aqualyx, with vitamins and peptides that protect the skin',
       'A mixed product containing phosphatidylcholine and sodium deoxycholate. Deoxycholic acid is licensed for under the chin only, as Kybella. The branded mix, the added vitamins and the facial use are not licensed or trialled',
       'Deoxycholic acid destroys any cell it touches: skin ulcers, nerve injury and permanent patchy fat loss if misplaced. Self-injection is how most bad outcomes happen']
    ],
    safe: [
      ['Volufiline, Adifyline, caffeine creams', 'Patch test on the inner arm for 3 days first. Apply a thin layer to the cheek or under-eye bone, never into the lash line or on the lid. Stop at redness or milia. Judge at 8 to 12 weeks'],
      ['Rosiglitazone topical', 'Not recommended. It is a prescription diabetes drug with heart warnings and no facial data'],
      ['Aminophylline cream', 'If used: patch test, 0.5% strength, up to five times a week for about five weeks, on the body area only. Stop at any rash. Avoid with asthma or theophylline sensitivity'],
      ['Any injected fat dissolver', 'Do not self-inject. Licensed clinician, licensed product, under the chin only. ' + ER + ' for spreading pain, white or grey skin, numbness or difficulty swallowing']
    ],
    points: ['The licensed comparison for adding volume is hyaluronic acid filler or fat grafting. See [[injectables]].'] },

  { id: 'forum-skin-colour-2', title: 'Skin lightening and depigmentation', cat: 'methods',
    what: 'The forum\'s monobenzone protocol and the lighteners around it.',
    head: HEAD,
    rows: [
      ['Monobenzone [[c-monobenzone|(in depth)]]', 'Permanently removes melanin for a pale look. The forum guide stacks 20% to 40% cream with imiquimod, tretinoin and cling-film occlusion',
       'It is a real drug: the only depigmenting agent approved for extensive vitiligo, used to destroy the pigment cells someone has left. Its metabolites kill melanocytes',
       'Destruction is permanent and cannot be reversed. The label warns depigmentation can appear on skin far from where it is applied, and can be irregular, blotchy and unsightly. Skin with no melanin burns in minutes and carries lifelong skin cancer risk. Contact dermatitis and eye effects are reported. It is not recommended for anything other than vitiligo'],
      ['Imiquimod (added by the forum guide)', 'Makes the immune system attack pigment cells body-wide for an even result',
       'A licensed immune-activating cream for warts and skin cancers. Using it to provoke an autoimmune attack on healthy skin is not a studied use',
       'Blistering, ulcers, flu-like illness. Deliberately triggering autoimmunity cannot be undone'],
      ['Hydroquinone', 'Fades dark marks',
       'The standard prescription lightener for patches of pigment. Works', 'Irritation. Long non-stop use can cause a permanent blue-black darkening'],
      ['Kojic acid, arbutin, tranexamic acid, azelaic acid, vitamin C', 'Gentler brightening',
       'Modest, reversible fading of dark marks', 'Mild irritation'],
      ['Glutathione (oral or IV)', 'Whitens skin from the inside',
       'Oral absorption is poor and trials are weak. IV use is not approved for skin colour anywhere', 'IV use has caused kidney and liver injury and death. Infection risk from unregulated clinics']
    ],
    safe: [
      ['Monobenzone', 'Not recommended outside treating extensive vitiligo under a dermatologist. Anyone using it should know the loss is permanent, can spread to untreated skin, and leaves skin that burns within minutes'],
      ['If depigmented skin exists', 'SPF 50 every day, reapplied, plus hats and clothing. Yearly skin checks for life'],
      ['Imiquimod', 'Prescription only, for its licensed uses'],
      ['Hydroquinone', 'Spot-apply to marks, cycles of up to 3 months then a break, under a doctor for stronger strengths'],
      ['Gentler options', 'Azelaic acid, tranexamic acid or vitamin C with daily sunscreen. Reversible and safe'],
      ['Glutathione', 'Not by IV. There is no safe unregulated route']
    ] },

  { id: 'forum-bone-drugs', title: 'Bone and growth-plate compounds', cat: 'methods',
    what: 'The research chemicals the forums discuss for height and bone. Almost all are mouse data or cell data only.',
    head: HEAD,
    rows: [
      ['Erdafitinib [[c-erdafitinib|(in depth)]]', 'Blocks FGFR3, the brake on growth plates, so bones grow longer. The most discussed compound on looksmax.org',
       'A licensed bladder cancer drug. Blocking FGFR3 does lengthen bones in mouse models of dwarfism. No human has been studied for height gain. See [[growth-plate-drugs]]',
       'At cancer doses: high blood phosphate, fluid under the retina with vision loss, nail and skin breakdown, mouth sores. Needs eye exams and phosphate blood tests'],
      ['TYRA-300 (dabogratinib), infigratinib, vepugratinib, LOXO-435', 'Cleaner FGFR3 blockers, fewer side effects',
       'TYRA-300 is in a trial in children with achondroplasia. Infigratinib added about 1.7 cm a year in that group. LOXO-435 is a cancer-trial FGFR3 drug. None tested for normal height. See [[growth-plate-drugs]]',
       'Same drug family as erdafitinib. Long-term effects on a normal skeleton unknown'],
      ['SAG21K [[c-sag21k|(in depth)]]', 'Hedgehog pathway agonist. Grows bone',
       'Supplied for lab use only and labelled not for human use. In mice it helped non-healing fractures when combined with another compound. No human data. The forum has its own "Do NOT use SAG21K for bones" thread',
       RC + '. Hedgehog pathway activation is a known cancer mechanism'],
      ['KY19382 [[c-ky19382|(in depth)]]', 'Wnt activator. Grows hair and bone',
       'Cell and mouse work: it blocks CXXC5 and GSK-3, lengthened hair shafts in culture and in mice, and eased DHT-driven hair loss in mice. No human trial', RC],
      ['WAY-316606 and WAY-262611 [[c-way316606|(in depth)]]', 'Wnt activators that raise bone mass at tiny amounts',
       'Mouse data in osteoporosis models. The forum thread itself notes there is no human data and no healthy-animal data', RC + '. Wnt activation drives tumour growth in some tissues'],
      ['AP-811 [[c-ap811|(in depth)]]', 'Blocks NPR-C so the body\'s own growth signal CNP is not broken down. Height, bone and fat',
       'A research peptide. The mechanism is real in principle; no growth study in humans', RC],
      ['TD-198946 [[c-td198946|(in depth)]]', 'Makes cartilage cells keep dividing, so growth plates stay open',
       'Injected into mouse knee joints for arthritis. The forum thread admits nobody has tested whether it reaches a growth plate', RC],
      ['Romosozumab, abaloparatide', 'Approved bone drugs, so safer than research chemicals',
       'Both are licensed for osteoporosis and raise bone density. Neither lengthens bone or changes facial shape',
       'Romosozumab carries a boxed warning for heart attack, stroke and cardiovascular death. Abaloparatide: dizziness, raised blood calcium, bone-tumour signal in rats'],
      ['Interleukin-7 and oxymetholone', 'Oxymetholone raises IL-7, which drives bone growth through JAK/STAT',
       'Oxymetholone is a strong oral steroid. The IL-7 bone link is a lab-level argument, not a height result',
       'Oxymetholone is among the harshest steroids for the liver. In teenagers it closes growth plates early, costing height'],
      ['Intrabone injection', 'Injecting a steroid straight into the collarbone to grow it',
       'No study. A looksmax.gg thread by someone who tried it is titled around possible tendon damage',
       'Bone infection (osteomyelitis), tendon and nerve injury, fracture. Bone infections need weeks of IV antibiotics']
    ],
    safe: [
      ['All of the above', 'None has a safe amount in humans for these purposes. Nothing here lengthens bone after growth plates close, so for most adult readers the ceiling is zero'],
      ['Before considering any of them', 'A hand X-ray tells you whether your plates are open. If they are closed, none of this can add height. See [[how-height]]'],
      ['Erdafitinib and FGFR3 drugs', 'Only inside a trial or a cancer indication. The monitoring that comes with it (eye exams, phosphate levels) is the reason it is prescription-only'],
      ['If someone is using an FGFR3 blocker anyway', 'Stop and see a doctor for blurred vision, spots in vision, severe dry eye, numb or cracking fingertips, mouth ulcers or muscle cramps (a sign of phosphate problems)'],
      ['Intrabone injection', 'Do not. ' + ER + ' for fever, spreading redness, severe bone pain or inability to move the shoulder'],
      ['Licensed osteoporosis drugs', 'Prescribed only for osteoporosis, after bone-density scans']
    ] },

  { id: 'forum-nootropics', title: 'Nootropics and mind compounds', cat: 'methods',
    what: 'What the forums take for focus, mood and social confidence.',
    head: HEAD,
    rows: [
      ['Memantine [[c-memantine|(in depth)]]', 'A micro amount blocks the receptors that cause mental fog while leaving memory intact. A looksmax.gg guide builds a whole schedule around this',
       'A licensed Alzheimer\'s drug. Reviews find little or no benefit in mild impairment or healthy people. The forum\'s target amount is far under the clinical one and no trial tested it',
       'Dizziness, confusion and delusions are reported, and one review notes thinking can get worse early in treatment. Prescription'],
      ['VU0486846', 'Receptor modulator for cognition',
       'A lab research compound', RC],
      ['Caffeine and L-theanine', 'Focus without the jitter',
       'Supported in small trials', 'Sleep loss if late. See [[caffeine-alcohol]]'],
      ['Modafinil', 'Wakefulness and focus',
       'Licensed for narcolepsy and shift-work sleepiness. Modest focus gains in healthy people',
       'Insomnia, headache, rarely a serious rash. Prescription'],
      ['Pregabalin, phenibut, kratom', 'Social confidence and calm',
       'Pregabalin is a licensed nerve-pain and anxiety drug. Phenibut and kratom are unregulated',
       'All three cause physical dependence. Phenibut and pregabalin withdrawal can cause seizures. Stopping suddenly is dangerous'],
      ['Nicotine (pouches, gum)', 'Appetite control and focus',
       'Real short-term focus effect', 'Strongly addictive. Raises heart rate and blood pressure. Narrows skin blood vessels'],
      ['Creatine', 'Muscle and some cognitive benefit',
       'One of the best supported supplements. Small cognitive gains in sleep-deprived people', 'None at normal amounts'],
      ['Microdosed psychedelics', 'Mood and creativity',
       'Placebo-controlled trials have mostly found no benefit over placebo', 'Illegal in most places. Risky with heart conditions or psychosis risk']
    ],
    safe: [
      ['Caffeine, theanine, creatine', 'Caffeine up to 400 mg a day, none within 8 to 10 hours of bed. Creatine 3 to 5 g a day'],
      ['Memantine, modafinil, pregabalin', 'Prescription only. Never start or stop pregabalin suddenly on your own'],
      ['Phenibut, kratom', 'Not recommended. If someone is dependent, taper under medical supervision: stopping abruptly can cause seizures'],
      ['Research chemicals', 'No safe amount exists'],
      ['Nicotine', 'If used, pouches rather than smoking or vaping, and expect dependence'],
      ['Warning signs for any of these', 'Needing more for the same effect, using it to function, or withdrawal between doses. That is dependence: see a doctor']
    ] },

  { id: 'forum-cutting', title: 'Cutting stacks and fat compounds', cat: 'methods',
    what: 'The chemical side of leanness on both forums, including the stack sold as a DNP alternative.',
    head: HEAD,
    rows: [
      ['"Turbo thermogenic stack"', 'Burns an extra 1,500 to 2,000 kcal a day with no DNP. Combines a steroid base, thyroid hormone and adrenaline-like drugs',
       'Each part raises metabolism somewhat. The combined figure has never been measured. Stacking several heart-rate-raising drugs multiplies the strain',
       'Heart rhythm problems, heat stroke, muscle loss from T3, suppressed natural thyroid and testosterone'],
      ['T3 and T4', 'Speeds metabolism, and T4 for the brain',
       'Both are licensed thyroid medicines for underactive thyroid', 'Burns muscle, suppresses your own thyroid, heart strain and bone loss'],
      ['Clenbuterol, albuterol, ephedrine, yohimbine', 'Thermogenics that spare muscle',
       'Modest fat-loss effects. Ephedrine plus caffeine is the best studied',
       'Tremor, palpitations, anxiety, blood pressure. Clenbuterol causes heart muscle changes in animals'],
      ['DNP and BAM15 [[c-dnp|(in depth)]]', 'Fastest fat loss there is',
       'DNP does work and has killed people. BAM15 is animal data only. See [[fat-burners]]', 'DNP has no antidote and no safe amount'],
      ['Retatrutide, tirzepatide, semaglutide [[c-glp1|(in depth)]]', 'Appetite gone, 20%+ bodyweight lost',
       'The strongest proven fat-loss drugs. Retatrutide is still in trials. See [[glp1]]', 'Nausea, muscle loss, gaunt face. Prescription'],
      ['Microdosed trenbolone [[c-trenbolone|(in depth)]]', 'A little tren keeps muscle while cutting, with fewer sides',
       'A veterinary steroid never approved for humans. No human trial at any amount',
       'Night sweats, insomnia, aggression, severe cholesterol changes, heart strain, kidney strain. Not milder at low amounts, just slower'],
      ['Eplerenone, furosemide, amiloride [[c-eplerenone|(in depth)]]', 'Stay permanently debloated',
       'Licensed heart and blood-pressure drugs. They do shed water',
       'Eplerenone and amiloride raise blood potassium, which can stop the heart. Furosemide dehydrates and drops potassium. Bodybuilders have died using diuretics'],
      ['Fat graft survival protocol', 'Supplements and care to keep more transferred fat alive',
       'Surgical technique and stable weight matter most. The add-ons are untested', 'Depends on the add-on']
    ],
    safe: [
      ['The base that works', 'A 300 to 500 kcal deficit, 1.6 to 2.2 g of protein per kg, lifting, sleep. See [[get-lean]]'],
      ['GLP-1 drugs', 'Prescription only. Keep protein high and lift, or a quarter to a third of the loss is muscle'],
      ['Stimulant fat burners', 'Not with heart problems, high blood pressure or anxiety. Never stack several. Stop at chest pain, palpitations or tremor'],
      ['T3, diuretics, eplerenone', 'Prescription only, with blood tests. Never take potassium supplements alongside eplerenone or amiloride'],
      ['DNP', 'No safe way. ' + ER + ' for high temperature, heavy sweating, fast breathing or confusion'],
      ['Trenbolone and other steroids', 'See [[forum-hormones]]'],
      ['After fat grafting', 'Keep weight stable, no pressure or massage on the area, no smoking or nicotine, follow the surgeon exactly']
    ] },

  { id: 'forum-dht', title: 'DHT and androgen manipulation', cat: 'methods',
    what: 'The forums\' most argued trade-off: the hormone that builds a masculine face also takes your hair.',
    head: HEAD,
    rows: [
      ['Raising DHT (masteron, proviron, topical DHT)', 'A harder, drier, more masculine face and body',
       'DHT drives beard, body hair and oil glands. Facial bone is set in puberty, so there is no adult bone change. See [[dimorphism]]',
       'Accelerates scalp hair loss, often permanently. Prostate effects, cholesterol changes, shuts down natural testosterone'],
      ['Blocking DHT (finasteride, dutasteride)', 'Keeps hair. Some claim it feminises the face over time',
       'Proven for hair. No study shows facial changes in adults. See [[finasteride]]', 'Sexual side effects in a small minority'],
      ['Topical anti-androgens (RU58841, pyrilutamide) [[c-ru58841|(in depth)]]', 'Block DHT at the scalp only, so you can run androgens and keep hair',
       'RU58841 never completed human trials. Pyrilutamide results are mixed. See [[experimental-hair]]', 'Some reaches the blood. Long-term safety unknown'],
      ['Aromatase inhibitors', 'Less oestrogen means a drier, harder look',
       'Licensed drugs for breast cancer and some fertility use. See [[blockers]]',
       'Bone loss, joint pain, cholesterol and libido problems. In teenagers, spine deformities were seen in trials'],
      ['Nandrolone', 'Muscle with less hair loss',
       'A steroid. The forum\'s own androgen guide calls it harsh on hair and notes progesterone-receptor effects',
       'Sexual dysfunction that can outlast the cycle, long suppression of natural hormones']
    ],
    safe: [
      ['The trade-off', 'There is no way to raise DHT and keep hair with certainty. Anyone who is genetically prone should expect loss'],
      ['Finasteride, dutasteride, aromatase inhibitors', 'Prescription with a doctor. See [[finasteride]], [[blockers]]'],
      ['Anabolic androgens', 'Not safe without medical supervision. See [[forum-hormones]] for the blood tests and needle rules'],
      ['Teenagers', 'Any androgen or hormone blocker during puberty can cut final height and cause lasting harm. Paediatric endocrinologist only'],
      ['Warning signs', 'Chest pain, breathing trouble, swelling, yellowing skin, severe mood change: stop and get medical help']
    ] },

  { id: 'forum-sourcing', title: 'Sourcing and testing', cat: 'methods',
    what: 'The forums spend as much time on where compounds come from as on what they do. This is the harm-reduction side of that.',
    head: ['Topic', 'What the forums do', 'What is known', 'Risks'],
    rows: [
      ['Grey-market vendors', 'Compounds bought from overseas suppliers and "research chemical" sites',
       'Independent testing of such products repeatedly finds wrong amounts, wrong compounds or nothing at all. About half of SARM products tested did not contain what the label claimed',
       'You do not know what you are taking. Contamination and sterility are unverified'],
      ['Reconstituting powders', 'Mixing raw powder with bacteriostatic water at home',
       'Pharmacies do this in sterile conditions with validated equipment. A kitchen is not that',
       'Infection, wrong concentration by a factor of ten, injecting particles'],
      ['Third-party lab testing', 'Sending samples to labs such as Janoshik',
       'Testing is better than not testing. It confirms identity and rough amount, not sterility or safe manufacture',
       'A clean test result does not make an unapproved drug safe'],
      ['Customs seizures', 'A common forum topic',
       'Importing prescription or unapproved drugs is illegal in most countries', 'Criminal liability as well as health risk'],
      ['Needles and vials', 'Reusing or sharing is discussed',
       'Sharing transmits HIV and hepatitis B and C', 'Lifelong infection; abscesses; sepsis']
    ],
    safe: [
      ['The honest summary', 'Every risk on this page disappears with a prescription and a pharmacy. That is the only route with known identity, amount and sterility'],
      ['If someone injects anyway', 'New sterile needle and syringe every single time, never shared. Clean the vial top and skin with alcohol and let it dry. Single-use vials. Sharps bin for disposal, which pharmacies and needle exchanges take'],
      ['Signs of an injection infection', 'Spreading redness, heat, swelling, pus, fever or a hard painful lump. See a doctor the same day'],
      [ER + ' for', 'Breathing difficulty, chest pain, face or throat swelling, confusion or collapse after taking anything'],
      ['Tell the doctor what you took', 'Treatment depends on it. Doctors treat people, not legal cases']
    ] }
];
