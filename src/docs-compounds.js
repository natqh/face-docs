// One page per compound: what the molecule is, which cells and receptors it acts on, the pathway it moves,
// what has actually been measured, and the risks. Written for people deciding whether to use these.
// Sources: drug labels and monographs, published trials and reviews, and the forum threads that promote each one.

const ER = 'Call emergency services';
const FACTS = ['Property', 'Detail'];

export const COMPOUND_PAGES = [
  /* ================= topical volume and fat ================= */
  { id: 'c-volufiline', title: 'Volufiline', cat: 'compounds',
    what: 'A cosmetic cream ingredient the forums call "topical filler". It tells fat precursor cells in the skin to become fat cells.',
    head: FACTS,
    rows: [
      ['What it is', 'A trade name for a preparation containing sarsasapogenin, a steroidal sapogenin from the root of Anemarrhena asphodeloides (Zhi Mu in Chinese medicine), usually in a 5% cream that gives about 0.5% active'],
      ['Molecule type', 'Plant steroid skeleton. Related in shape to cholesterol and to steroid hormones, but it is not a hormone and does not bind hormone receptors'],
      ['Target cell', 'The preadipocyte: an immature cell sitting in the fatty layer under the skin, waiting for a signal to become a fat cell'],
      ['Pathway', 'The maker\'s patent says it acts upstream of PPAR-gamma, the master switch for fat-cell formation, and makes that switch work harder'],
      ['Measured in cells', 'The same patent reports more than a fourfold rise in adipophilin, the protein that coats fat droplets inside a cell. That is the sign a cell has filled with fat'],
      ['Route', 'Cream on the skin'],
      ['Status', 'Cosmetic ingredient. Not a medicine, not assessed by any drug regulator for this use']
    ],
    more: [
      ['How a fat cell is made', 'The fatty layer under your skin holds mature fat cells and a pool of preadipocytes. A preadipocyte becomes a fat cell when a chain of signals switches on PPAR-gamma. Once that happens the cell builds the machinery to take up and store fat, and coats each droplet with adipophilin. More fat cells, or fuller ones, means more volume at that spot. Volufiline aims at that switch.'],
      ['Why the forums use it', 'Facial volume loss in the under-eye and cheek is one of the most common complaints. The licensed answer is injected filler or fat grafting. A cream that grows your own fat where you rub it would avoid needles, cost and the risk of a blocked artery. That is the appeal, and it is why the forums call it topical filler.'],
      ['What was actually measured', 'The main study is the maker\'s own: 28 women applied a 5% cream to one breast, and after two months the treated breast was about 2.2% larger on average. The maker also cites up to 8.4% by 3D imaging. It was not peer reviewed. Dermatologists quoted in press coverage call 2.2% a change you would struggle to see. No trial has tested it on a face, and the under-eye is thin skin over a different fat pad than breast tissue.'],
      ['The honest limit', 'Breast tissue is loose, fatty and several centimetres deep. The under-eye fat pad is a few millimetres thick and sits behind a thin sheet of muscle. A cream has to get through the outer skin barrier in useful amounts to reach it. Nobody has shown that it does. See [[forum-topical]].']
    ],
    risks: ['Sold as a cosmetic, so irritation is the main reported problem.',
            'Long-term use has not been studied. Nobody knows whether grown fat cells stay, or whether uneven growth is possible.',
            'Applied near the eye it can cause milia (small white bumps) and irritation of the lid.'],
    safe: [
      ['Patch test', 'Inner forearm, once a day for 3 days, before putting it on your face'],
      ['Where to apply', 'The cheek or the bone rim under the eye. Never on the eyelid or in the lash line'],
      ['How much', 'A thin layer. More cream does not mean more fat cells'],
      ['How long before judging', '8 to 12 weeks. The study ran two months'],
      ['Stop if', 'Redness that lasts, small white bumps, itching, or swelling of the lid'],
      ['The proven alternative', 'Hyaluronic acid filler by a licensed injector, which is reversible with an enzyme. See [[injectables]]']
    ] },

  { id: 'c-adifyline', title: 'Adifyline', cat: 'compounds',
    what: 'A cosmetic peptide (acetyl hexapeptide-38) sold to restore facial volume, often stacked with Volufiline.',
    head: FACTS,
    rows: [
      ['What it is', 'A chain of six amino acids with an acetyl group attached, made by the cosmetics supplier Lipotec'],
      ['Molecule type', 'Short peptide. Peptides this small can pass into the upper skin layers, which is why cosmetic chemists use them'],
      ['Target cell', 'Preadipocytes and young fat cells in the skin\'s fatty layer'],
      ['Pathway', 'The maker says it switches on PGC-1-alpha, a coactivator protein that partners with PPAR-gamma and other nuclear receptors to drive the genes that build and fuel a fat cell'],
      ['Route', 'Cream or serum'],
      ['Status', 'Cosmetic ingredient. Company data only; no independent published trial found']
    ],
    more: [
      ['What PGC-1-alpha does', 'PGC-1-alpha is a coactivator: it does not read DNA itself, it attaches to receptors that do and makes them far more effective. It is best known for building mitochondria in muscle during exercise. In fat tissue it partners with PPAR-gamma, the same switch Volufiline targets, which is why the two are sold and stacked together.'],
      ['Evidence', 'Everything published comes from the supplier. There is no independent trial, no peer review, and no facial imaging study. Treat the claimed volume figures as marketing until someone outside the company repeats them.']
    ],
    risks: ['Cosmetic-grade, so irritation is the main issue.', 'Effect unproven in any independent study.'],
    safe: [['Use', 'Same as [[c-volufiline]]: patch test, thin layer, never on the lid, judge at 8 to 12 weeks']] },

  { id: 'c-aminophylline', title: 'Aminophylline cream', cat: 'compounds',
    what: 'An asthma drug used as a cream to shrink fat in one spot. The forums use it on the lower face and under the chin.',
    head: FACTS,
    rows: [
      ['What it is', 'Theophylline bound to ethylenediamine, which makes it dissolve well enough to put in a cream'],
      ['Molecule type', 'A methylxanthine, the same family as caffeine'],
      ['Target cell', 'The mature fat cell (adipocyte)'],
      ['Pathway', 'Blocks phosphodiesterase, the enzyme that destroys cyclic AMP inside the cell. Cyclic AMP is the "release fat" signal, so blocking its removal leaves more of it around, and the cell breaks stored fat down into fatty acids (lipolysis)'],
      ['Also', 'Blocks adenosine receptors, which normally dampen fat release. Caffeine creams work the same way, more weakly'],
      ['Route', 'Cream, usually 0.5% to 2%'],
      ['Status', 'Licensed as an asthma medicine. Cream use for fat is off-label and cosmetic']
    ],
    more: [
      ['Why spot reduction might work here when exercise cannot', 'You cannot burn fat off one area by training it, because the signal to release fat travels in the blood and reaches everywhere. A cream is different in principle: it puts the signal only where you rub it. That is the whole idea behind this and caffeine creams.'],
      ['What was measured', 'A 2023 systematic review in Frontiers in Endocrinology found five eligible trials out of 802 papers and concluded it is safe and modestly effective. The detail is less impressive: one trial using 2% twice a day for 12 weeks found no significant difference in fat thickness or thigh girth, and 9 of 35 people got a skin reaction. The best result came from 0.5% five times a week for five weeks. Every trial measured thighs and waists, not faces.'],
      ['The catch', 'Releasing fat from a cell is not the same as losing it. The fatty acids go into the blood, and if you are not in a calorie deficit they are simply stored again, possibly in the same place. Any cream like this only works on top of an overall deficit. See [[how-fat]].']
    ],
    risks: ['Skin reactions in about a quarter of users in one trial.',
            'Theophylline is absorbed through skin to some degree. Anyone sensitive to it, or on theophylline for asthma, should avoid it.',
            'Not for use near the eyes.'],
    safe: [
      ['Strength', '0.5% performed best in the review. Higher was not better and irritated more'],
      ['Schedule', 'About five times a week for five weeks, then judge'],
      ['Where', 'Body areas. Facial use is untested; keep well away from the eyes'],
      ['Stop at', 'Any rash, racing heart, tremor or nausea'],
      ['Avoid if', 'You have asthma treated with theophylline, a heart rhythm problem, or are pregnant'],
      ['Pair it with', 'An actual calorie deficit, or the released fat goes straight back. See [[get-lean]]']
    ] },

  { id: 'c-deoxycholic', title: 'Deoxycholic acid and Lipo Vela', cat: 'compounds',
    what: 'An injected fat dissolver. The licensed version treats the double chin; the forums use grey-market mixes on the cheeks.',
    head: FACTS,
    rows: [
      ['What it is', 'A bile acid your own liver makes to emulsify dietary fat in the gut. The medicine is a synthetic copy'],
      ['Molecule type', 'A detergent-like steroid: one end dissolves in fat, the other in water'],
      ['Target cell', 'Any cell it touches. It is not selective'],
      ['Mechanism', 'It dissolves the fatty membrane that holds a cell together. The fat cell bursts, its contents spill out, and immune cells clear the debris over weeks. The scarring that follows is part of why the skin tightens'],
      ['Licensed as', 'Kybella and Belkyra, for fat under the chin only'],
      ['Lipo Vela', 'A grey-market mix of phosphatidylcholine and sodium deoxycholate with added vitamins and peptides. Not licensed anywhere']
    ],
    more: [
      ['Why "not selective" is the whole story', 'Deoxycholic acid destroys fat cells because fat cells are mostly membrane around a droplet. It will do the same to skin, muscle, gland and nerve tissue if it reaches them. The licensed product is approved only under the chin because that area has a thick fat pad, few structures to damage, and a mapped safe zone. The cheeks do not: the facial nerve branches and the parotid duct run through them.'],
      ['What is permanent', 'Destroyed fat cells do not come back. That cuts both ways: the result lasts, and so does a mistake. Patchy, dented or asymmetric fat loss cannot be reversed, only partly disguised with filler or fat grafting.'],
      ['The forum version', 'A looksmax.gg guide promotes Lipo Vela for facial fat, claiming it clears faster than Aqualyx and that added vitamins protect skin quality. None of that is from a trial. The mix, the strength and the facial use are all unlicensed. See [[forum-topical]].']
    ],
    risks: ['Nerve injury causing an uneven smile. Reported even with licensed use under the chin, usually recovering over months.',
            'Skin ulcers and tissue death if injected too shallow.',
            'Difficulty swallowing.',
            'Permanent dents or asymmetry from uneven placement.',
            'Injecting into an artery can cause tissue death over a wide area.'],
    safe: [
      ['Who should inject it', 'A licensed clinician using a licensed product, under the chin, after mapping the area'],
      ['Never', 'Self-inject, or let anyone inject grey-market vials into your cheeks'],
      ['Expect', 'Heavy swelling for 1 to 2 weeks, bruising, numbness'],
      [ER + ' or urgent care for', 'Trouble swallowing or breathing, spreading pain, skin turning white, grey or dusky, or a numb area that keeps growing'],
      ['The reversible alternative', 'Nothing here is reversible. If the fat is the problem, overall fat loss first. See [[get-lean]]']
    ] },

  /* ================= skin colour ================= */
  { id: 'c-monobenzone', title: 'Monobenzone', cat: 'compounds',
    what: 'A prescription cream that permanently destroys pigment cells. Used medically to erase the last pigment in severe vitiligo.',
    head: FACTS,
    rows: [
      ['What it is', 'The monobenzyl ether of hydroquinone'],
      ['Molecule type', 'A phenol. Chemically close to the pigment-making pathway\'s own raw material, which is why the enzyme accepts it'],
      ['Target cell', 'The melanocyte: the pigment cell sitting at the base of your skin'],
      ['Mechanism', 'Tyrosinase, the enzyme that makes melanin, mistakes monobenzone for its normal substrate and converts it into a reactive product (a quinone). That product poisons the cell that made it. Because only melanocytes have tyrosinase, only melanocytes die'],
      ['Second stage', 'Fragments of the dying cells act as haptens: altered proteins the immune system treats as foreign. T cells then hunt melanocytes elsewhere in the body, which is why depigmentation spreads beyond where you applied it'],
      ['Licensed for', 'Final depigmentation of normal skin in people with extensive vitiligo'],
      ['Reversible', 'No. The cells are destroyed']
    ],
    more: [
      ['Why doctors use it at all', 'If someone has lost pigment over most of their body from vitiligo, the remaining patches of normal colour look like the disease. Removing them produces an even result. It is a last step for an existing condition, not a lightening cream, and it is prescribed with that understanding.'],
      ['The spreading problem', 'The label warns that normal skin far from where you applied it may lose pigment, and that the loss may be irregular, excessive, unsightly and frequently permanent. That is not a rare side effect: it is the mechanism working as designed. You cannot aim it, and you cannot stop it once the immune response is running.'],
      ['What the forum protocol adds', 'A looksmax.org guide stacks 20% to 40% monobenzone with imiquimod (a cream that activates the immune system, licensed for warts and skin cancers), tretinoin to drive penetration, and cling-film occlusion to force more in. Every one of those steps is designed to make the reaction stronger and more systemic. That also makes it less controllable and harder to stop. See [[forum-skin-colour-2]].'],
      ['Life afterwards', 'Melanin is your skin\'s UV shield. Skin with none burns within minutes of sun, ages faster, and carries a lifelong raised risk of skin cancer. People with vitiligo manage this with daily high-factor sunscreen, covering clothing and regular skin checks, permanently.']
    ],
    risks: ['Permanent, irreversible loss of pigment, including on skin you never treated.',
            'Blotchy, uneven, "confetti" results that cannot be corrected.',
            'Contact dermatitis, burning and itching.',
            'Lifelong sunburn and skin cancer risk on depigmented skin.',
            'Eye effects have been reported.',
            'With added imiquimod: blistering, ulceration, flu-like illness and a deliberately provoked autoimmune response.'],
    safe: [
      ['The honest answer', 'There is no safe cosmetic use. It is prescribed to finish a disease process, not to start one'],
      ['If you want lighter skin', 'Azelaic acid, tranexamic acid, vitamin C, niacinamide and daily sunscreen fade marks and even tone, and all are reversible. Hydroquinone is the prescription step up, used in cycles. See [[forum-skin-colour-2]]'],
      ['If someone has already used it', 'SPF 50 every day reapplied, hats and long sleeves, and a yearly dermatologist skin check for life'],
      ['See a doctor now if', 'Blistering, open skin, spreading rash, or pigment loss appearing somewhere you never treated']
    ] },

  /* ================= growth plate and bone ================= */
  { id: 'c-erdafitinib', title: 'Erdafitinib', cat: 'compounds',
    what: 'A cancer drug that blocks FGFR3, the receptor that acts as the brake on bone growth. The most discussed compound on looksmax.org.',
    head: FACTS,
    rows: [
      ['What it is', 'An oral pan-FGFR tyrosine kinase inhibitor, sold as Balversa'],
      ['Licensed for', 'Advanced bladder cancer with FGFR alterations'],
      ['Targets', 'FGFR1, FGFR2, FGFR3 and FGFR4. It is reversible and competes with ATP at the kinase pocket'],
      ['Target cell for height', 'The proliferative-zone chondrocyte: the cartilage cell in the growth plate that divides to lengthen a bone'],
      ['Pathway', 'FGFR3 on those cells fires MAPK/ERK, p38 and STAT1 when its ligands (FGF2, FGF9, FGF18) bind. ERK mainly blocks the cells maturing into the hypertrophic stage; STAT1 mainly blocks them dividing. Blocking the receptor releases both brakes'],
      ['Status for height', 'No human has been studied for height gain. All the growth data is in mice or in children with achondroplasia']
    ],
    more: [
      ['How a bone actually gets longer', 'At each end of a long bone sits a disc of cartilage. Chondrocytes in the proliferative zone divide and stack into columns, then swell into the hypertrophic zone, then die and are replaced by bone. The faster that conveyor runs, the longer the bone. FGFR3 is the governor on it.'],
      ['Why achondroplasia proves the mechanism', 'One mutation jams FGFR3 permanently on. The conveyor runs slowly, and the person is short with normal proportions in the trunk. The reverse mutation, where FGFR3 does not work, produces unusually tall people with camptodactyly and hearing loss. So the brake is real and blocking it should release growth. That is the whole premise.'],
      ['What the pathway data shows', 'Mouse work in Genes & Development separated the two branches: expressing an active MEK1 (the MAPK branch) in chondrocytes produced an achondroplasia-like animal even without STAT1, while removing STAT1 restored cell division but corrected bone length only slightly. Later work across six FGFR3 mutants found ERK activation tracked with blocked proliferation while STAT1 did not. The field now treats ERK as the main route.'],
      ['Why it is a cancer drug', 'FGFR signalling also drives tumour growth in some bladder cancers. The dose that treats cancer is set for that purpose, and it hits FGFR1, 2 and 4 as well. FGFR1 controls blood phosphate and FGFR2 matters for the eye and skin. That is where every side effect below comes from.'],
      ['What newer drugs are trying to fix', 'TYRA-300 (dabogratinib), infigratinib, vepugratinib and LOXO-435 aim at FGFR3 more selectively, so the phosphate and eye problems should be smaller at a dose that works. TYRA-300 is in a trial in children aged 3 to 10 with achondroplasia. Infigratinib added about 1.7 cm a year over placebo in that group. Nobody has tested any of them in a normal-height teenager. See [[growth-plate-drugs]].']
    ],
    risks: ['High blood phosphate in most patients, usually within the first four months. Left high it causes calcium to deposit in skin, soft tissue and blood vessels.',
            'Central serous retinopathy in about 20% of patients, median onset 45 days: fluid collects under the retina and blurs or distorts vision. Can require permanent discontinuation.',
            'Nail separation and loss, dry mouth, mouth ulcers, hand-foot skin reactions.',
            'In anyone still growing, the long-term effect on a normal skeleton is unknown.'],
    safe: [
      ['First, the question that decides everything', 'Are your growth plates open? A hand X-ray answers it. If they are fused, no FGFR3 drug can add height, so the entire risk buys nothing. See [[how-height]]'],
      ['The only safe route', 'Inside a clinical trial, or as prescribed for cancer, where phosphate blood tests and eye exams come with it'],
      ['If someone is taking it anyway, stop and get seen for', 'Blurred vision, a dark or distorted patch in vision, or spots: that is the retinal effect and it is time-critical'],
      ['Also stop for', 'Muscle cramps, tingling around the mouth, numb fingers, nails lifting from the nail bed, or severe mouth ulcers'],
      ['Monitoring a doctor would do', 'Serum phosphate regularly, eye examinations at baseline and during treatment, and a phosphate binder if levels go above about 7 mg/dL']
    ] },

  { id: 'c-sag21k', title: 'SAG21K', cat: 'compounds',
    what: 'A lab research chemical that switches on the Hedgehog pathway. Discussed for bone growth; the forum has its own thread warning against it.',
    head: FACTS,
    rows: [
      ['What it is', 'A small-molecule Smoothened agonist sold by chemical suppliers for laboratory use'],
      ['Supplier labelling', '"Not for human or veterinary use"'],
      ['Target', 'Smoothened (SMO), a receptor-like protein on the cell surface'],
      ['Pathway', 'Hedgehog signalling. Normally a protein called Patched holds SMO switched off; the Hedgehog ligand lifts that block. SAG21K switches SMO on directly, which releases GLI transcription factors to turn on growth genes'],
      ['Target cells', 'Osteoblast precursors and chondrocytes, among many others. Hedgehog is a developmental pathway active in most tissues'],
      ['Human data', 'None']
    ],
    more: [
      ['What Hedgehog does in bone', 'Indian hedgehog, released by chondrocytes in the growth plate, controls how fast they divide and when they mature, and drives the bone collar around the cartilage. Switching the pathway on artificially increases bone formation in the right setting. In mice, SAG21K combined with a second compound helped non-healing fractures form bone bridges and raised total bone volume, and a related agonist improved skull bone healing in a dose-dependent way.'],
      ['Why that does not translate', 'Those experiments put the drug at a fracture site to fix a defect. Taking it by mouth sends it to every tissue that uses Hedgehog signalling, which is most of them. There is no study of systemic use in a healthy animal, let alone a person, and no dose that is known to do anything useful in a human.'],
      ['The cancer problem', 'Abnormal Hedgehog activation is a known driver of basal cell carcinoma and medulloblastoma. The drugs built around this pathway for human use are the opposite: inhibitors such as vismodegib, licensed to treat basal cell carcinoma by shutting SMO down. Deliberately switching it on body-wide runs that mechanism backwards.'],
      ['The forum view', 'looksmax.org has a thread titled "Do NOT use SAG21K for bones". The compound is promoted and argued against on the same board. See [[forum-bone-drugs]].']
    ],
    risks: ['No human safety data at all. No known safe amount.',
            'Hedgehog activation is an established cancer mechanism; licensed drugs in this pathway are inhibitors, not agonists.',
            'Sold as a research powder: identity, purity and sterility unverified.',
            'Systemic effects on every Hedgehog-dependent tissue are unknown.'],
    safe: [
      ['The honest position', 'There is no safe way to take this. "Not for human use" on the vial is the manufacturer telling you no toxicology was done'],
      ['If height is the goal', 'A hand X-ray first. With fused plates nothing works. With open plates, a paediatric endocrinologist has licensed options. See [[how-height]]'],
      ['If someone has taken it', 'Tell a doctor what it was, including the supplier name. New skin lumps, sores that do not heal, or persistent headaches should be looked at']
    ] },

  { id: 'c-ky19382', title: 'KY19382', cat: 'compounds',
    what: 'A research compound that activates Wnt signalling. Studied in mice for hair regrowth; the forums discuss it for hair and bone.',
    head: FACTS,
    rows: [
      ['What it is', 'A small molecule from Korean academic research into the CXXC5 protein'],
      ['Targets', 'CXXC5 and GSK-3beta, both brakes on Wnt/beta-catenin signalling'],
      ['Pathway', 'Wnt/beta-catenin. When Wnt is off, beta-catenin is constantly destroyed. Blocking CXXC5 and GSK-3beta lets beta-catenin build up, enter the nucleus and switch on growth genes'],
      ['Target cells', 'Dermal papilla cells and hair follicle stem cells; also osteoblasts, where Wnt drives bone formation'],
      ['Human data', 'None found']
    ],
    more: [
      ['Why Wnt matters for hair', 'A follicle cycles between growing (anagen), regressing and resting. Wnt/beta-catenin signalling in the dermal papilla is what pushes a resting follicle back into growth. Research published in 2023 showed CXXC5 is the link between DHT and hair loss: DHT raises prostaglandin D2, which raises CXXC5, which shuts down Wnt, which keeps follicles from re-entering growth. KY19382 removes that block. In mice and in cultured human hair shafts it lengthened hair, and it eased DHT-driven loss in mice.'],
      ['Why it interests the forums more than minoxidil', 'Finasteride lowers DHT body-wide and brings sexual side effects for a minority. Minoxidil works only while you keep using it and only in some people. A compound that acts downstream, at the follicle, would in theory avoid both. That is the pitch. It has not been tested in a human.'],
      ['The bone side', 'Wnt also drives bone formation, which is why the same pathway appears in [[c-way316606]] and in licensed osteoporosis drugs. The bone claims for KY19382 are extrapolation from the pathway, not from any bone study of this molecule.'],
      ['The cancer caveat', 'Permanently raised beta-catenin is one of the best-known drivers of colorectal cancer and appears in several others. A cream acting on the scalp is a smaller exposure than a tablet, but no long-term study exists either way.']
    ],
    risks: ['No human trial, no safety data, no established amount.',
            'Wnt/beta-catenin activation is a known cancer pathway.',
            'Research-grade powder of unverified identity and purity.'],
    safe: [
      ['The honest position', 'Unstudied in humans. There is no amount known to be safe'],
      ['What is proven for the same goal', 'Finasteride stops loss in about 85% to 90% of men; minoxidil regrows hair in roughly 4 in 10. Both have decades of data. See [[finasteride]], [[minoxidil]]'],
      ['If someone uses it anyway', 'Scalp only, never swallowed, patch test first, and stop at any rash or systemic symptom']
    ] },

  { id: 'c-way316606', title: 'WAY-316606 and WAY-262611', cat: 'compounds',
    what: 'Two research molecules that raise bone mass in mice by removing natural brakes on Wnt signalling.',
    head: FACTS,
    rows: [
      ['WAY-316606 target', 'SFRP1, a decoy protein that traps Wnt before it can reach its receptor'],
      ['WAY-262611 target', 'DKK1, a different Wnt inhibitor'],
      ['Pathway', 'Wnt/beta-catenin in bone: more signal means more osteoblast activity and fewer bone-resorbing osteoclasts'],
      ['Target cells', 'Osteoblasts (bone-building) and osteoclasts (bone-removing)'],
      ['Evidence', 'Mouse studies in osteoporosis models. Mice without SFRP1 have denser bone. The forum thread itself notes there is no human data and no healthy-animal data'],
      ['Human data', 'None']
    ],
    more: [
      ['Bone is a constant rebuild', 'Osteoblasts lay new bone down, osteoclasts dissolve old bone, and about a tenth of your skeleton is replaced each year. Wnt signalling tilts that balance toward building. The body keeps the pathway in check with inhibitors like SFRP1, DKK1 and sclerostin. These molecules remove one of those checks.'],
      ['What density does and does not do for looks', 'Denser bone is stronger bone. It does not lengthen a bone and it does not change the shape of your face or jaw. The forum interest rests on the hope that more bone mass somehow means more facial projection, and no study supports that step. See [[how-bone]].'],
      ['The approved version of the same idea', 'Romosozumab is a licensed antibody that blocks sclerostin, another Wnt brake. It raises bone density in osteoporosis, and it carries a boxed warning for heart attack, stroke and cardiovascular death. That is the closest thing to proof of what happens when you push this pathway in a human, and it did not change anyone\'s face.']
    ],
    risks: ['No human data. Research chemicals of unverified purity.',
            'Wnt activation is a cancer-driving pathway.',
            'All the animal data comes from diseased bone, so nobody knows what it does to a healthy skeleton.'],
    safe: [['The honest position', 'Unstudied in humans; nothing known to be safe. Bone density, which is all these could plausibly change, is not visible. See [[forum-bone-drugs]]']] },

  { id: 'c-ap811', title: 'AP-811 and the CNP pathway', cat: 'compounds',
    what: 'A research peptide that blocks the receptor which clears CNP, the body\'s own growth-plate accelerator.',
    head: FACTS,
    rows: [
      ['What it is', 'A research peptide that antagonises NPR-C'],
      ['CNP', 'C-type natriuretic peptide: a signal your body makes that drives chondrocytes to divide in the growth plate'],
      ['NPR-B', 'The receptor CNP acts through. Binding raises cyclic GMP inside the chondrocyte, which pushes growth'],
      ['NPR-C', 'The clearance receptor. It mops CNP up and destroys it. More NPR-C means less CNP available'],
      ['The claim', 'Block NPR-C, CNP survives longer, growth plates get more signal'],
      ['Human data', 'None']
    ],
    more: [
      ['Why the mechanism is not silly', 'CNP genuinely is a growth-plate accelerator, and it is the basis of a licensed medicine. Vosoritide is a modified CNP given daily by injection to children with achondroplasia; it added about 1.6 cm of growth a year in its trial. So raising CNP signalling does lengthen bones in that setting. AP-811 attacks the same target from the other side: instead of adding more CNP, stop the body destroying it.'],
      ['Where it falls apart', 'Nobody has run that experiment for growth in an animal, let alone a person. NPR-C also binds other natriuretic peptides that regulate blood pressure and fluid balance, so blocking it has cardiovascular consequences nobody has measured in this context. And like every compound on this page, none of it matters once your growth plates have closed.'],
      ['The approved comparison', 'If raising CNP signalling is the goal, vosoritide already does it, with trial data and monitoring. See [[growth-plate-drugs]].']
    ],
    risks: ['No human data. Research peptide of unverified identity.',
            'NPR-C is involved in blood pressure and fluid regulation; blocking it has unstudied cardiovascular effects.',
            'Peptides require injection, which adds infection risk. See [[forum-sourcing]].'],
    safe: [['The honest position', 'No established amount. The licensed route to the same pathway is vosoritide, prescribed to children with achondroplasia by a specialist']] },

  { id: 'c-td198946', title: 'TD-198946', cat: 'compounds',
    what: 'A research compound that pushes cartilage cells to regenerate. Studied for arthritic knees, not for height.',
    head: FACTS,
    rows: [
      ['What it is', 'A thienoindazole derivative from Japanese cartilage-regeneration research'],
      ['Target cells', 'Chondrocytes and their precursors'],
      ['Mechanism', 'Drives chondrogenic differentiation and cartilage matrix production, partly through the transcription factor Runx1'],
      ['Tested as', 'A direct injection into the knee joints of mice with osteoarthritis'],
      ['Height data', 'None']
    ],
    more: [
      ['Two different cartilages', 'Articular cartilage lines the surfaces inside a joint and lets bones glide. Growth-plate cartilage sits a short distance away inside the bone and is the engine that lengthens it. They are different tissues with different jobs. TD-198946 was injected into joints to repair the first one.'],
      ['The forum admits the gap', 'The looksmax.gg thread promoting it says plainly that the drug was not given systemically, that nobody knows whether this logic works on a growth plate, and that nobody has run the experiment. That is an unusually honest statement of where this sits: a mechanism someone finds interesting, with nothing behind it.']
    ],
    risks: ['No human data, no systemic data, no height data. Research chemical of unverified purity.'],
    safe: [['The honest position', 'Nothing to base an amount on. See [[forum-bone-drugs]]']] },

  /* ================= hair ================= */
  { id: 'c-minoxidil', title: 'Minoxidil', cat: 'compounds',
    what: 'A blood-pressure drug that grows hair as a side effect. One of only two treatments with real evidence for male hair loss.',
    head: FACTS,
    rows: [
      ['What it is', 'A piperidinopyrimidine, originally the oral blood-pressure drug Loniten'],
      ['It is a prodrug', 'Minoxidil itself does little. The enzyme SULT1A1 in the hair follicle converts it to minoxidil sulfate, the active form'],
      ['Where that enzyme sits', 'The outer root sheath of the follicle and the keratogenous zone of the hair bulb'],
      ['Target cell', 'The dermal papilla cell at the base of the follicle, which controls the hair cycle'],
      ['Proposed mechanism', 'Minoxidil sulfate is thought to open ATP-sensitive potassium channels on those cells via the SUR2B subunit. A 2004 Br J Dermatol review notes this has been difficult to prove and never clearly demonstrated'],
      ['What it does to the cycle', 'Shortens the resting phase (telogen) and lengthens the growth phase (anagen), so more follicles are growing at once and each hair grows longer and thicker'],
      ['Other mediators proposed', 'VEGF, prostaglandin E2 and HIF-1-alpha, all of which raise blood supply to the follicle']
    ],
    more: [
      ['Why it works for some people and not others', 'The answer is the enzyme. SULT1A1 activity varies a lot between people, and one estimate is that about half the population has low activity. That matches the clinical picture: roughly 4 in 10 men see regrowth. If your follicles do not make enough of the enzyme, the drug never gets activated and no amount of applying it helps. Tests for follicular SULT1A1 activity exist for this reason.'],
      ['The shed', 'Many people lose more hair in weeks 2 to 8. That is the drug pushing resting follicles to let go of their old hair so a new one can grow. It is a sign of activity, not failure, and it settles.'],
      ['Why it stops working when you stop', 'Minoxidil does nothing about DHT, which is the cause of the miniaturisation. It pushes follicles to grow despite it. Remove the push and the underlying process resumes, so gains are lost within 3 to 6 months. That is why it is usually paired with finasteride, which addresses the cause.'],
      ['Oral versus topical', 'Low-dose oral minoxidil is increasingly prescribed, and it works for people who do not respond to the liquid, partly because it reaches the follicle through the blood. It also grows hair everywhere else and affects blood pressure, so it needs a doctor.']
    ],
    risks: ['Scalp itching, flaking and irritation, often from the propylene glycol in the liquid rather than the drug.',
            'Unwanted facial and body hair growth.',
            'Oral form: ankle and facial swelling, fast heartbeat, drops in blood pressure. Needs monitoring.',
            'Highly toxic to cats, which can be poisoned by contact with treated skin or spilled solution.'],
    safe: [
      ['Topical, the licensed way', '1 ml of 5% solution, or half a capful of foam, on a dry scalp twice a day. Spread with fingertips over the thinning area, not just where it is worst'],
      ['Let it dry', 'About 2 to 4 hours before bed or before a hat, or it transfers'],
      ['Wash your hands', 'Every time. Minoxidil on the pillow or your hands is how it ends up on your face'],
      ['Expect the shed', 'Weeks 2 to 8. Do not stop because of it'],
      ['Judge at', '4 to 6 months. Earlier than that tells you nothing'],
      ['If the liquid irritates', 'Switch to foam, which has no propylene glycol'],
      ['Oral', 'Prescription only, with blood pressure and heart rate checked'],
      ['Households with cats', 'Keep it sealed and away from them; contact can be fatal to a cat']
    ] },

  { id: 'c-finasteride', title: 'Finasteride and dutasteride', cat: 'compounds',
    what: 'The drugs that lower DHT, the hormone that shrinks hair follicles. The only treatment that addresses the cause of male hair loss.',
    head: FACTS,
    rows: [
      ['What they are', 'Azasteroids: modified steroid molecules that sit in an enzyme and block it'],
      ['Target enzyme', '5-alpha reductase, which converts testosterone into dihydrotestosterone (DHT)'],
      ['Finasteride', 'Blocks mainly type 2, the form in hair follicles and prostate. Scalp DHT falls by roughly two thirds'],
      ['Dutasteride', 'Blocks types 1 and 2. DHT falls by about 90%'],
      ['Target cell', 'The dermal papilla cell, which carries the androgen receptor DHT acts on'],
      ['What DHT does there', 'Binds the androgen receptor, which shortens each growth phase. Every cycle the follicle produces a finer, shorter hair until it stops'],
      ['Licensed dose for hair', 'Finasteride 1 mg a day. Dutasteride is licensed for hair in only a few countries']
    ],
    more: [
      ['Why only the top of the head goes', 'Follicles at the back and sides are not sensitive to DHT. That is genetic, and it is why transplants work: hair moved from the back keeps its resistance in its new position. The drug protects the sensitive follicles on top that are still alive.'],
      ['Why starting early matters more than anything', 'A miniaturised follicle can be revived. A follicle that has fully closed and scarred cannot. Finasteride stops further loss in about 85% to 90% of men and regrows hair in roughly two thirds, but what it regrows is what was still there. Years of waiting cannot be undone.'],
      ['The same hormone builds the rest of you', 'DHT drives beard growth, body hair and oil glands. This is the trade-off the forums argue about endlessly: the hormone that masculinises also takes the hair. Facial bone is set during puberty, so lowering DHT as an adult does not change your face. See [[forum-dht]].'],
      ['The side effect question honestly', 'Trials report sexual side effects (lower libido, erectile difficulty) in about 2% to 4%, usually resolving when the drug stops. There are reports of symptoms persisting afterwards, which are not well understood and remain disputed. The risk is small but it is not zero, and it is a decision to make with a doctor rather than a forum.']
    ],
    risks: ['Lower libido or erectile difficulty in about 2% to 4%, usually reversible.',
            'Reports of persistent symptoms after stopping; poorly understood and contested.',
            'Breast tenderness or enlargement, rarely.',
            'Lowers the PSA blood test reading by roughly half, which matters for prostate cancer screening. Tell any doctor you take it.',
            'Must not be handled by women who are or may become pregnant: it causes birth defects in male fetuses.'],
    safe: [
      ['Dose', 'The licensed hair dose is 1 mg a day. More does not work better and raises side effect risk'],
      ['Timing', 'Any time of day, with or without food. Consistency matters more than timing'],
      ['Judge at', '6 to 12 months. Take standardised photos at the start'],
      ['Report to your doctor', 'Sexual side effects, mood changes, breast tenderness or lumps'],
      ['Before a PSA test', 'Tell the doctor. They double the reading to interpret it'],
      ['Pregnancy', 'Do not let a pregnant partner handle broken or crushed tablets'],
      ['Topical version', 'Lowers blood levels while keeping scalp effect. Worth asking a doctor about if side effects are the worry']
    ] },

  { id: 'c-ru58841', title: 'RU58841 and topical anti-androgens', cat: 'compounds',
    what: 'A 1990s research compound that blocks the androgen receptor in the skin. Abandoned by its developer, kept alive by forums.',
    head: FACTS,
    rows: [
      ['What it is', 'A non-steroidal androgen receptor antagonist, developed by Roussel-Uclaf and dropped'],
      ['Target', 'The androgen receptor itself, in the follicle'],
      ['Difference from finasteride', 'Finasteride lowers how much DHT is made, body-wide. RU58841 blocks DHT from acting, where you apply it'],
      ['The appeal', 'In theory, protect the scalp while leaving DHT everywhere else alone, including on a steroid cycle'],
      ['Human trials', 'Never completed. Development stopped in the 1990s'],
      ['Sold as', 'Raw powder from research chemical suppliers, mixed by the user'],
      ['Newer relatives', 'Pyrilutamide (KX-826), mixed trial results; clascoterone, licensed as an acne cream and in hair trials']
    ],
    more: [
      ['Why it was abandoned', 'Publicly this is not documented. Compounds are dropped for lack of efficacy, safety signals, or commercial reasons, and the forums tend to assume the last. There is no published record, which means nobody using it knows which it was.'],
      ['The systemic absorption problem', 'The entire premise is that it stays in the scalp. Some does reach the blood, and the amount depends on the carrier solution, the dose and the skin. If enough gets in, you are taking a systemic androgen blocker with no dose-finding data: gynecomastia, loss of libido and mood effects are the expected results.'],
      ['Homebrewing', 'Users dissolve powder in alcohol-based carriers themselves. Weighing milligram quantities needs a scale most people do not own, and the concentration error from a kitchen scale can be large in either direction.'],
      ['The licensed comparison', 'Clascoterone is the same idea, developed properly: a topical androgen receptor blocker, approved for acne, with hair trials running. That is the route that will eventually answer whether the concept works.']
    ],
    risks: ['No human safety data of any kind.',
            'Systemic absorption can cause breast tissue growth, low libido and mood changes.',
            'Research powder: identity, purity and amount unverified.',
            'Homemade solutions can be far stronger or weaker than intended.'],
    safe: [
      ['The honest position', 'There is no established safe amount, because the trials were never finished'],
      ['If someone uses it anyway', 'Stop and see a doctor for breast tenderness or lumps, loss of libido, mood changes or unusual fatigue'],
      ['Proven alternatives', '[[c-finasteride]] and [[c-minoxidil]], both with decades of data. Topical finasteride achieves much of the "scalp only" goal with real evidence behind it']
    ] },

  /* ================= skin ================= */
  { id: 'c-tretinoin', title: 'Tretinoin and retinoids', cat: 'compounds',
    what: 'Vitamin A acid. The best-evidenced topical for both acne and skin ageing, and the backbone of every serious skin routine.',
    head: FACTS,
    rows: [
      ['Tretinoin', 'All-trans retinoic acid: the active form of vitamin A, needing no conversion'],
      ['Retinol', 'Must be converted by the skin in two steps to become retinoic acid, so it is weaker'],
      ['Adapalene', 'A synthetic retinoid, more stable and less irritating, sold without prescription in many countries'],
      ['Target', 'Retinoic acid receptors (RAR) inside the cell nucleus'],
      ['Target cells', 'Keratinocytes in the epidermis and fibroblasts in the dermis'],
      ['What it switches on', 'Genes controlling how fast keratinocytes turn over and mature, and genes for collagen I and III in fibroblasts'],
      ['Also', 'Blocks the enzymes (MMPs) that UV light switches on to break collagen down']
    ],
    more: [
      ['Why it fixes acne and ageing with one mechanism', 'Acne starts when dead cells stick together and plug a pore. Retinoids normalise how keratinocytes shed, so the plug does not form; existing microcomedones clear out, which is why skin often worsens for a few weeks before improving. Ageing skin has broken, disorganised collagen. The same receptor activation tells fibroblasts to build new collagen and stops the enzymes that degrade it. One drug, two problems, same pathway.'],
      ['The timeline, honestly', 'Acne improves at 8 to 12 weeks. Texture and tone at 3 to 6 months. Fine lines at 6 to 12 months and improving for years after. People quit at week three because their skin looks worse, which is exactly when it is working.'],
      ['Why more is not better', 'Irritation comes from the same receptor activation as the benefit, but the benefit plateaus while the irritation does not. A pea-sized amount covers the whole face. Doubling it gives you a damaged barrier, not faster results.'],
      ['Oral isotretinoin is the same family, a different job', 'Taken by mouth it shrinks the oil glands themselves rather than normalising shedding. That is why it clears severe acne where creams fail, and why it dries out everything. See [[isotretinoin]].']
    ],
    risks: ['Redness, peeling, stinging and dryness, worst in the first 2 to 6 weeks.',
            'Sun sensitivity: the skin barrier is thinner while adjusting.',
            'The "purge": acne gets worse before better as existing plugs surface.',
            'Not in pregnancy.'],
    safe: [
      ['How much', 'One pea for the entire face. On dry skin, 20 minutes after washing'],
      ['Build up', 'Every third night for 2 weeks, every other night for 2 weeks, then nightly if tolerated'],
      ['Buffer if needed', 'Moisturiser before and after. It reduces irritation without stopping it working'],
      ['Avoid', 'Eyelids, corners of the nose and mouth where it pools'],
      ['Sunscreen', 'Every morning, non-negotiable while using it'],
      ['Do not combine at first', 'Retinoid, acids and benzoyl peroxide in the same week will strip your barrier. Add one at a time'],
      ['Pause for', 'Waxing, peels and laser'],
      ['Stop and see a doctor for', 'Swelling, weeping skin or burning rather than tingling'],
      ['Strengths', 'Adapalene 0.1% to start, tretinoin 0.025% to 0.05%. See [[skin-strengths]]']
    ] },

  { id: 'c-ghkcu', title: 'GHK-Cu', cat: 'compounds',
    what: 'A copper-carrying peptide the forums call the best looksmaxxing compound. The cream evidence is modest; the injected use is not evidence at all.',
    head: FACTS,
    rows: [
      ['What it is', 'Three amino acids (glycine, histidine, lysine) bound to a copper ion'],
      ['Where it comes from', 'A natural fragment of collagen, released when tissue is damaged. Blood levels fall with age'],
      ['Target cells', 'Fibroblasts in the dermis, and the immune cells involved in wound healing'],
      ['Mechanism', 'Carries copper into cells, where it acts as a cofactor for lysyl oxidase, the enzyme that cross-links collagen and elastin into strong fibres. Also shifts fibroblast gene expression toward building matrix'],
      ['Evidence as a cream', 'Several small cosmetic studies showing modest improvements in firmness and fine lines'],
      ['Evidence injected', 'None for cosmetic use']
    ],
    more: [
      ['Why copper matters', 'Collagen fibres are useless until they are cross-linked into a network. Lysyl oxidase does that cross-linking, and it cannot work without copper at its active site. GHK is a delivery vehicle: it binds copper tightly, carries it into the cell and hands it over. That is a real and well-described piece of biochemistry.'],
      ['Why the forums are disappointed', 'The looksmax.org GHK-Cu guide makes an honest observation: injection pain is reported far more consistently than any benefit. Its argument is that most people mix it wrong. GHK-Cu needs an ionic buffer such as PBS to keep the copper bound; dissolved in plain bacteriostatic water the copper-nitrogen bonds break and you are injecting a different thing. Whether that explains the lack of results or is a rationalisation, nobody has tested.'],
      ['Cream versus needle', 'The cream data, modest as it is, exists. The injected use has no cosmetic trial behind it, adds infection risk, and is the version causing the pain reports. If you want the molecule, the cream is the version with evidence.']
    ],
    risks: ['As a cream: low. Irritation, and it can stain fabric blue-green.',
            'Injected: infection, pain, unknown purity, no efficacy data.',
            'Copper overload is theoretically possible with large repeated amounts.'],
    safe: [
      ['Use the cream', 'That is where the evidence is. Serum or cream, at night'],
      ['Do not combine with', 'Strong acids or high-strength vitamin C in the same application; low pH can strip the copper'],
      ['Judge at', '8 to 12 weeks'],
      ['Injection', 'Not recommended. If someone does it anyway, see [[forum-sourcing]] for needle and infection rules'],
      ['Better-evidenced for the same goal', '[[c-tretinoin]] for collagen, and sunscreen to stop losing it. See [[ageing]]']
    ] },

  /* ================= mind ================= */
  { id: 'c-memantine', title: 'Memantine', cat: 'compounds',
    what: 'An Alzheimer\'s drug. A looksmax.gg guide builds a micro-dose schedule around it for mental clarity.',
    head: FACTS,
    rows: [
      ['What it is', 'An adamantane derivative, licensed as Namenda'],
      ['Licensed for', 'Moderate to severe Alzheimer\'s dementia'],
      ['Target', 'The NMDA glutamate receptor'],
      ['Type of block', 'Uncompetitive, low-affinity, voltage-dependent, with fast off-rate. It sits in the open channel but leaves quickly'],
      ['Also', 'An antagonist at the alpha-7 nicotinic receptor, which one review links to thinking getting worse early in treatment'],
      ['Forum schedule', '2.5 mg every other day, aiming for roughly 27 nM in plasma'],
      ['Evidence in healthy people', 'None. Reviews find little or no benefit even in mild cognitive impairment']
    ],
    more: [
      ['The synaptic versus extrasynaptic idea', 'The forum guide\'s reasoning is actually a real piece of neuroscience. NMDA receptors inside the synapse carry the signals that make memory; receptors outside the synapse, when chronically active, drive cell stress and death. Memantine\'s unusual kinetics mean it preferentially blocks the tonically active extrasynaptic receptors while letting the brief, strong synaptic signals push past it. The guide argues that clinical doses are too high for that selectivity and that a far smaller amount keeps it.'],
      ['Why the reasoning does not make it safe or effective', 'The selectivity argument is about mechanism, not outcome. No trial has tested 2.5 mg every other day in a healthy person for anything. Reviews of memantine in mild cognitive impairment, where there is at least a target to treat, generally find no benefit. A pharmacologically elegant rationale with no outcome data is still no outcome data.'],
      ['What it is like to take', 'Memantine is usually well tolerated, better than the other dementia drugs. Dizziness, confusion and delusions are the reported effects, and the probability rises with dose. People with reduced kidney function need lower amounts because it is cleared by the kidneys.']
    ],
    risks: ['Dizziness, headache, confusion.',
            'Delusions and hallucinations reported.',
            'Thinking can get worse early in treatment.',
            'Needs dose reduction in kidney impairment.',
            'Prescription only; obtaining it otherwise means no medical oversight.'],
    safe: [
      ['The honest position', 'Prescription drug with no evidence for this use. The safest version is not taking it'],
      ['If prescribed', 'Follow the titration exactly. It is increased slowly for a reason'],
      ['Kidney problems', 'Tell the doctor. The maximum is lower'],
      ['Stop and seek help for', 'Confusion, hallucinations or severe dizziness'],
      ['Proven for mental clarity', 'Sleep, exercise and caffeine with L-theanine. See [[sleep]], [[forum-nootropics]]']
    ] },

  /* ================= fat and metabolism ================= */
  { id: 'c-dnp', title: 'DNP', cat: 'compounds',
    what: 'An industrial chemical that burns fat by making cells waste energy as heat. It has killed people at amounts users believed were safe.',
    head: FACTS,
    rows: [
      ['What it is', '2,4-dinitrophenol. An industrial chemical used in dyes, wood preservative and explosives manufacture'],
      ['Target', 'The inner mitochondrial membrane in every cell of your body'],
      ['Mechanism', 'Mitochondria normally pump protons across that membrane and let them back through a turbine that makes ATP. DNP ferries protons straight across, bypassing the turbine. The energy that would have become ATP becomes heat instead'],
      ['Why that burns fat', 'Cells sense they are short of ATP and burn more fuel to compensate. Metabolic rate rises sharply'],
      ['Half-life', 'About 36 hours, so it accumulates over days'],
      ['Antidote', 'None exists'],
      ['Legal status', 'Banned for human consumption. Sold illegally online']
    ],
    more: [
      ['Why there is no safe dose', 'The gap between a dose that burns fat and a dose that kills is small, and it is not the same gap in every person. Body temperature is the limiting factor: the heat has no off switch. Once enough is in you, there is nothing to do but cool the body and support it while it clears, which takes days because of the long half-life. People have died after taking an amount that had been fine for them previously, because it built up.'],
      ['How it kills', 'Uncontrolled heat production raises core temperature past what the body can shed. Above roughly 40 to 41 °C proteins denature, muscle breaks down, clotting fails and organs stop. Deaths are documented in medical literature and in coroners\' reports, in people using it for weight loss.'],
      ['The forum framing', 'A looksmax.org guide calls it "the most misunderstood drug to lose 1 lb of pure fat a day". The fat loss part is true. The framing that it is misunderstood rather than lethal is the problem. BAM15, promoted as "DNP dethroned", works by the same uncoupling mechanism and has only animal data.']
    ],
    risks: ['Death. Documented repeatedly, including at amounts the user had tolerated before.',
            'Hyperthermia with no antidote and no way to switch it off.',
            'Cataracts with repeated use.',
            'Skin yellowing, rash, liver and kidney injury.',
            'Accumulates across days because of the long half-life.'],
    safe: [
      ['There is no safe way to use this', 'That is the entire entry. It is not a dose problem, it is a mechanism with no brake'],
      [ER + ' immediately for', 'High temperature, drenching sweat, fast breathing, racing heart, agitation or confusion in someone who has taken it'],
      ['Tell the hospital what it was', 'Treatment is aggressive cooling and supportive care. Knowing it is DNP changes what they do. Nobody is interested in prosecuting you'],
      ['What actually works', 'A calorie deficit, and if medical help is wanted, GLP-1 drugs lose 15% to 24% of bodyweight in trials. See [[glp1]], [[get-lean]]']
    ] },

  { id: 'c-glp1', title: 'Semaglutide, tirzepatide, retatrutide', cat: 'compounds',
    what: 'Engineered gut-hormone copies. The most effective fat-loss drugs that have ever existed, and the forums use them for facial leanness.',
    head: FACTS,
    rows: [
      ['GLP-1', 'Glucagon-like peptide-1: a hormone your gut releases after eating. It slows stomach emptying, raises insulin when glucose is high, and signals fullness in the brain'],
      ['The natural one lasts', 'A couple of minutes, destroyed by the enzyme DPP-4'],
      ['Semaglutide', 'GLP-1 with amino acid substitutions and a fatty acid chain that binds albumin in the blood. Lasts about a week'],
      ['Tirzepatide', 'Acts on GLP-1 and GIP receptors'],
      ['Retatrutide', 'Acts on GLP-1, GIP and glucagon receptors. Still in trials'],
      ['Target cells', 'GLP-1 receptors on pancreatic beta cells, stomach, and neurons in the hypothalamus and brainstem that control appetite'],
      ['Measured loss', 'Semaglutide about 15% of bodyweight over 16 months; tirzepatide about 21% over 17 months; retatrutide about 24% over 11 months in trial']
    ],
    more: [
      ['Why they work when diets fail', 'After weight loss, hunger hormones rise and stay raised for a long time, which is the main reason regain is near-universal. These drugs act directly on the appetite circuits that drive that, so the deficit stops feeling like a fight. They do not burn fat; they make eating less effortless.'],
      ['The muscle problem that matters for your face', 'A quarter to a third of the weight lost can be lean mass. Lose muscle and you lose the frame that makes a lean face look good, which is the opposite of the goal. High protein and resistance training during the course are not optional extras.'],
      ['"Ozempic face"', 'Fast, large fat loss empties the facial fat pads faster than skin can adapt, leaving a hollow, aged look. The forums chase hollow cheeks, but this is the version that reads as gaunt rather than sharp. Slower loss and keeping muscle avoid most of it. See [[forum-cheeks]].'],
      ['What happens when you stop', 'Appetite returns and so does the weight in most people. These are treatments for an ongoing condition, not a course you complete.']
    ],
    risks: ['Nausea, vomiting, constipation and diarrhoea, especially while increasing the dose.',
            'Muscle loss of a quarter to a third of total loss without resistance training and protein.',
            'Pancreatitis, rarely: severe abdominal pain radiating to the back.',
            'Gallstones with rapid loss.',
            'Thyroid C-cell tumours in rodents; contraindicated with a family history of medullary thyroid cancer or MEN2.',
            'Gaunt facial appearance with fast loss.'],
    safe: [
      ['Prescription only', 'Compounded and grey-market versions have caused dosing errors and overdoses. The pens exist for a reason'],
      ['Dose escalation', 'Slow, as prescribed. Most side effects come from going up too fast'],
      ['Protein', '1.6 to 2.2 g per kg daily, which is hard when appetite is gone. Plan meals rather than waiting to feel hungry'],
      ['Lift weights', 'Two to three times a week minimum, throughout'],
      ['Stop and see a doctor for', 'Severe abdominal pain radiating to the back, persistent vomiting, or signs of gallstones'],
      ['Expect', 'Weight return if you stop without a plan']
    ] },

  /* ================= hormones ================= */
  { id: 'c-hgh', title: 'Growth hormone and IGF-1', cat: 'compounds',
    what: 'The protein behind every height claim on the forums. What it does depends entirely on whether your growth plates are open.',
    head: FACTS,
    rows: [
      ['What it is', 'A 191-amino-acid protein made by the pituitary gland. The medicine, somatropin, is an identical copy grown in engineered bacteria'],
      ['Route', 'Injection under the skin. Swallowed, it is digested like any protein'],
      ['Direct targets', 'Growth hormone receptors on liver cells, fat cells, muscle and bone'],
      ['The main messenger', 'It tells the liver to release IGF-1, which does most of the growth work'],
      ['IGF-1 target cell for height', 'The growth-plate chondrocyte, which it drives to divide'],
      ['Natural release', 'In pulses, mostly during deep sleep early in the night'],
      ['Measured in short children', 'About 4 to 6 cm of extra adult height after years of treatment'],
      ['Measured in adults', 'About 2 kg more lean mass, much of it water, and about 2 kg less fat. No strength gain']
    ],
    more: [
      ['The one fact that decides everything', 'IGF-1 lengthens bones by driving chondrocytes in the growth plate. When the plate fuses, those cells are gone and replaced by solid bone. After that, there is nothing for the signal to act on, and height gain is zero. A hand X-ray shows this directly. Every forum protocol that skips this step is gambling the risk against a ceiling that may already be zero.'],
      ['Where the growth goes instead in an adult', 'The signal does not vanish; it acts on tissue that can still respond. Soft tissue, organs, and the flat bones of the jaw, brow, hands and feet, which thicken rather than lengthen. Sustained excess produces the acromegaly picture: enlarged jaw and brow, coarse features, big hands and feet, and an enlarged heart. The forum HGH guide acknowledges this at higher amounts. These changes do not reverse.'],
      ['The spine claim', 'The common forum claim is 1 to 2.5 cm from spinal decompression and disc hydration. You do get taller when discs are hydrated: everyone is 1 to 2 cm taller in the morning. No study shows growth hormone produces a lasting gain by this route.'],
      ['MK-677 is not growth hormone', 'It is a small molecule that mimics ghrelin and makes your own pituitary release more. It raises IGF-1, and in older-adult trials produced about 1 kg of lean mass with increased hunger and higher blood sugar. One trial was stopped over heart failure cases. See [[peptides]].'],
      ['The vial problem', 'Lab testing of black-market growth hormone repeatedly finds the wrong amount, a different hormone, or nothing active. You cannot assess a risk-benefit when you do not know what is in the vial.']
    ],
    risks: ['Joint pain, swelling of hands and feet, carpal tunnel syndrome.',
            'Raised blood sugar and insulin resistance; diabetes risk.',
            'With long-term excess: permanent coarsening of jaw, brow, nose, hands and feet, and enlargement of the heart.',
            'Enlargement of internal organs, including the gut.',
            'Black-market product of unknown identity and amount.',
            'Forum stacks that add insulin: a dosing error can cause fatal low blood sugar within hours.'],
    safe: [
      ['Step one, always', 'A hand X-ray read by a doctor. Fused plates means zero height gain and the question is settled'],
      ['Legitimate use', 'Diagnosed growth hormone deficiency, through a paediatric endocrinologist, with IGF-1 levels, blood glucose and growth tracked'],
      ['If someone uses it anyway', 'Watch for tingling or numbness in the hands, swelling, joint pain and rising blood sugar. Those are the early signs of too much'],
      [ER + ' for', 'Confusion, shaking, sweating or collapse in anyone using insulin alongside it: that is low blood sugar and it kills quickly'],
      ['Never', 'Share vials or needles. See [[forum-sourcing]]'],
      ['Free version of the same signal', 'Deep sleep is when your own pulses happen. See [[sleep-timing]]']
    ] },

  { id: 'c-trenbolone', title: 'Trenbolone', cat: 'compounds',
    what: 'A veterinary steroid never approved for humans. Both forums discuss microdosing it for a lean, hard look.',
    head: FACTS,
    rows: [
      ['What it is', 'A 19-nortestosterone derivative, developed as a cattle growth implant'],
      ['Human approval', 'None, anywhere, ever'],
      ['Targets', 'The androgen receptor, with far higher binding affinity than testosterone. Also the progesterone receptor and the glucocorticoid receptor'],
      ['Not aromatised', 'It is not converted to oestrogen, which is why users report a drier look'],
      ['Target cells', 'Muscle cells, fat cells, and every other androgen-receptor-bearing tissue including brain, skin and hair follicle'],
      ['Forum claim', 'Microdosing gives the body composition benefit with fewer side effects']
    ],
    more: [
      ['Why it is harsher than other steroids', 'Its binding affinity at the androgen receptor is several times testosterone\'s, and it also activates the glucocorticoid receptor, which affects stress hormone signalling, and the progesterone receptor, which drives a separate set of side effects. Nothing about this profile scales down gently. Microdosing slows the timeline; it does not change which receptors are being hit.'],
      ['The effects users report and why', 'Night sweats and insomnia come from the central effects. Aggression and mood instability are commonly described. Cardiovascular strain shows up as severely suppressed HDL cholesterol, among the worst of any steroid. "Tren cough" after injection is a recognised acute reaction.'],
      ['The looks trade-off', 'It is strongly androgenic, so it accelerates scalp hair loss in anyone genetically prone, and it drives oil glands, so acne is common. Facial bone does not change in an adult. See [[forum-dht]].'],
      ['Shutdown', 'Like any anabolic androgen it suppresses your own testosterone production, and 19-nor compounds are known for long, difficult recovery. Sexual dysfunction that outlasts the cycle is reported.']
    ],
    risks: ['No human safety data at any amount.',
            'Severe suppression of HDL cholesterol and cardiovascular strain.',
            'Night sweats, insomnia, anxiety and aggression.',
            'Kidney strain.',
            'Accelerated permanent hair loss and acne.',
            'Long suppression of natural testosterone; sexual dysfunction that can outlast use.',
            'Veterinary or underground product of unverified purity.'],
    safe: [
      ['The honest position', 'There is no human dose-finding data. "Microdose" is a forum concept, not a studied regimen'],
      ['If someone uses anabolic steroids anyway', 'Full blood work before, during and after: lipids, blood count, liver, kidney, blood pressure and hormones. Never share needles or vials. See [[forum-sourcing]]'],
      ['Stop and get medical help for', 'Chest pain, breathlessness, swelling of the legs, yellowing of the skin or eyes, or severe mood change'],
      ['Teenagers', 'Never. Androgens close growth plates early and cost final height'],
      ['Legitimate route', 'Diagnosed low testosterone treated by a doctor. See [[forum-hormones]]']
    ] },

  { id: 'c-eplerenone', title: 'Eplerenone and diuretics', cat: 'compounds',
    what: 'Heart and blood pressure drugs used by the forums to shed facial water. The one where the mechanism of harm is a stopped heart.',
    head: FACTS,
    rows: [
      ['Eplerenone', 'A selective mineralocorticoid receptor antagonist, licensed for heart failure and high blood pressure'],
      ['Spironolactone', 'The older, non-selective version. Also blocks androgen receptors, so it feminises in men'],
      ['Target', 'The mineralocorticoid receptor in kidney tubule cells'],
      ['Mechanism', 'Aldosterone normally tells the kidney to hold onto sodium and water and excrete potassium. Blocking it means sodium and water leave, and potassium stays'],
      ['Furosemide', 'A loop diuretic, stronger and faster: blocks a sodium-chloride transporter in the loop of Henle, flushing out water and electrolytes'],
      ['Forum use', 'Staying "permanently debloated" for a sharper face']
    ],
    more: [
      ['Why potassium is the danger', 'The heart runs on an electrical gradient maintained by the difference in potassium inside and outside cells. Potassium-sparing drugs like eplerenone and amiloride push blood potassium up. Above roughly 6.5 mmol/L the heart\'s rhythm destabilises, and it can stop. There are often no warning symptoms before that point, which is why people on these drugs get blood tests rather than instructions to watch for signs.'],
      ['Loop diuretics flip the problem', 'Furosemide flushes potassium out instead, and low potassium destabilises rhythm too, from the other direction, along with dehydration and kidney strain. Bodybuilders have died using diuretics before competition. This is not a theoretical risk in this population.'],
      ['What you are actually losing', 'Water, not fat. Facial puffiness from salt and alcohol genuinely does respond, and it would have resolved on its own in a day or two anyway. The forum debloating guide itself says the effect is temporary and warns about electrolyte dysregulation.'],
      ['The free version', 'Salt toward 5 g a day, potassium-rich food up, alcohol down, sleep with your head slightly raised. Same result, no cardiac risk. See [[hydration]], [[forum-fat-loss]].']
    ],
    risks: ['Dangerously high blood potassium with eplerenone, spironolactone and amiloride, which can stop the heart, often without warning symptoms.',
            'Dangerously low potassium and dehydration with furosemide.',
            'Kidney injury.',
            'Spironolactone in men: breast tissue growth, loss of libido.',
            'Fatal outcomes documented in bodybuilders using diuretics.'],
    safe: [
      ['Prescription only', 'With blood tests for potassium and kidney function. That monitoring is the whole safety margin'],
      ['Never combine', 'Potassium supplements, salt substitutes (which are potassium chloride) or two potassium-sparing drugs together'],
      [ER + ' for', 'Palpitations, a slow or irregular pulse, muscle weakness, numbness or tingling, or fainting'],
      ['Tell them what you took', 'High potassium is treatable quickly if they know to look for it'],
      ['The safe version of debloating', 'Less salt and alcohol, more potassium from food, better sleep. It works and nothing can go wrong with it']
    ] },

  /* ================= cosmetic injectables ================= */
  { id: 'c-filler', title: 'Hyaluronic acid filler', cat: 'compounds',
    what: 'The default injectable for adding volume, and the one serious complication everyone should know how to recognise.',
    head: FACTS,
    rows: [
      ['What it is', 'Hyaluronic acid: a long sugar chain your body already makes, found in skin, joints and the eye'],
      ['How it is made into filler', 'Cross-linked with BDDE into a gel, so it resists breakdown and holds shape'],
      ['How it adds volume', 'Each molecule binds roughly a thousand times its weight in water'],
      ['Duration', '6 to 18 months depending on the product and where it goes'],
      ['Reversible', 'Yes. Hyaluronidase, an enzyme, dissolves it within hours'],
      ['The other kinds', 'Calcium hydroxylapatite and poly-L-lactic acid stimulate your own collagen and cannot be dissolved']
    ],
    more: [
      ['Why reversibility is the whole argument', 'Everything that can go wrong with hyaluronic acid filler, from a lumpy result to a blocked artery, has an answer: dissolve it. Collagen-stimulating fillers, permanent fillers and fat grafting do not. For anyone\'s first filler, in any area, this is the reason to choose hyaluronic acid.'],
      ['Vascular occlusion, in plain terms', 'If the needle enters an artery, or compresses one, the gel blocks blood flow to whatever that artery feeds. The skin downstream dies unless it is treated within hours. Where the facial arteries connect to the eye\'s blood supply, filler can travel backwards and cause sudden, usually permanent, blindness. It is rare, and it is the reason the nose, the glabella between the brows and the under-eye are high-risk zones.'],
      ['The signs, which matter more than the statistics', 'Severe pain out of proportion during or after injection. Skin turning white, then blotchy, dusky or grey, in a pattern that follows a vessel. Any change in vision. These need treatment the same hour, not the next day.'],
      ['Why who injects matters more than the product', 'An experienced injector knows the vascular anatomy of each zone, uses a blunt cannula where appropriate, aspirates, injects slowly with low pressure, and keeps hyaluronidase in the room. None of those are properties of the syringe. Self-injection from grey-market vials removes every one of them. See [[forum-jaw]].']
    ],
    risks: ['Vascular occlusion causing skin death, or blindness if it reaches the eye\'s circulation. Rare but time-critical.',
            'Lumps, nodules and visible edges.',
            'The Tyndall effect: a blue-grey tint when placed too superficially, especially under the eyes.',
            'Migration over years, particularly in lips.',
            'Delayed inflammatory nodules, sometimes months later and sometimes triggered by illness or vaccination.',
            'Infection.'],
    safe: [
      ['Choose hyaluronic acid', 'Because it can be dissolved. Avoid permanent fillers entirely'],
      ['Ask the injector', 'How many of this specific treatment they do per month, whether they use a cannula in this area, and whether hyaluronidase is on site right now'],
      ['Highest-risk zones', 'Nose, between the brows, under the eyes. Only with someone who does them constantly'],
      ['Never', 'Self-inject, or buy filler online. This is where the catastrophic outcomes come from'],
      [ER + ' or back to the injector immediately for', 'Severe or increasing pain, skin going white, blotchy or dusky, or any vision change. Hours matter'],
      ['Later', 'Report any new lump, redness or swelling, even months afterwards']
    ] },

  { id: 'c-botox', title: 'Botulinum toxin', cat: 'compounds',
    what: 'A bacterial protein that switches off a muscle for months. Used on forehead lines and to narrow the jaw.',
    head: FACTS,
    rows: [
      ['What it is', 'Botulinum neurotoxin type A, purified from Clostridium botulinum'],
      ['Target cell', 'The nerve ending where a motor nerve meets a muscle fibre'],
      ['Mechanism', 'Cleaves SNAP-25, a protein the nerve needs to fuse vesicles with its membrane and release acetylcholine. No acetylcholine means no signal to the muscle'],
      ['Why it wears off', 'The nerve grows new terminals over 3 to 4 months, restoring the connection'],
      ['Cosmetic uses', 'Forehead and frown lines, crow\'s feet, a "lip flip", and the masseter to narrow the lower face'],
      ['Reversible', 'Not actively. You wait for it to wear off']
    ],
    more: [
      ['Lines versus volume', 'Botulinum toxin stops a muscle creasing the skin. Filler adds volume under it. They solve different problems, which is why clinics often use both. A line you can only see when you move responds to toxin; a line visible at rest usually needs filler or resurfacing too.'],
      ['The masseter application', 'The chewing muscle sits over the jaw corner and can be several millimetres thick. Injecting it causes the muscle to shrink from disuse over 2 to 3 months, narrowing the lower face. This is the one cosmetic use where the forums want it for shape rather than lines. It also weakens your bite, and repeated rounds over years can change how the jaw joint loads. See [[masseter]].'],
      ['Spread', 'The toxin diffuses a short distance from where it is placed. Too much, placed wrong, reaches a muscle you wanted working: a drooping eyelid, a heavy brow, an uneven smile. These resolve, but only on the toxin\'s schedule, which is months.'],
      ['Resistance', 'Some people develop antibodies to the protein with frequent high-dose use and stop responding. Longer intervals reduce the risk.']
    ],
    risks: ['Drooping eyelid or brow from spread to the wrong muscle, lasting weeks to months.',
            'Uneven smile or difficulty with some sounds after lip or jaw injections.',
            'Weaker bite after masseter treatment.',
            'Bruising and headache.',
            'Antibody resistance with frequent high doses.',
            'Rarely, spread causing swallowing or breathing difficulty: a medical emergency.'],
    safe: [
      ['Who', 'A licensed injector using a licensed, properly stored product. Reconstitution and cold chain matter'],
      ['Start low', 'You can add more at two weeks. You cannot remove it'],
      ['After', 'Stay upright for about 4 hours, no rubbing the area, no heavy exercise the same day'],
      ['Interval', 'At least 3 months between treatments to reduce resistance'],
      [ER + ' for', 'Difficulty swallowing, breathing or speaking, or widespread muscle weakness'],
      ['Expect', 'Onset at 3 to 7 days, full effect at 2 weeks, wearing off by 3 to 4 months']
    ] }
];
