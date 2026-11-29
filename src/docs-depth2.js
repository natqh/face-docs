// Depth pass over the skin, hair, procedure and style pages.
// Same shape as docs-depth.js: DEPTH2 is appended to `more`, XROWS2 to `rows`.

export const DEPTH2 = {

  /* --------------------------------------------------------- skin and hair */

  acne: [
    ['The four things that have to happen for a spot to form',
      'One: androgens drive the sebaceous gland to make more sebum, which is why acne tracks puberty and why it is worse in conditions with high androgens. Two: the cells lining the follicle stop shedding properly and plug it, which is follicular hyperkeratinisation and is what a blackhead or whitehead actually is. Three: Cutibacterium acnes, a bacterium that lives in everyone\'s follicles, multiplies in the trapped sebum. Four: the immune system reacts, and that inflammation is the red, painful part. Every treatment that works attacks one or more of these, and knowing which tells you what to expect. Benzoyl peroxide kills the bacterium. Retinoids fix the shedding. Hormonal treatment and isotretinoin cut the sebum. Antibiotics damp the inflammation and kill bacteria, which is why they work and why they stop working.'],
    ['Why your treatment takes 12 weeks and why you should not spot-treat',
      'A visible spot started forming as a microcomedone roughly 8 weeks ago. Treating the spot you can see does almost nothing about the ones already forming underneath, which is why every dermatology guideline says to treat the whole area rather than dotting. The corollary is patience: a new routine cannot show its real effect until the pipeline has turned over, which takes about 12 weeks. Judging a product at 3 weeks is the single most common reason people cycle through products forever. It is also why purging is real for retinoids specifically, because they speed the turnover and bring the queued comedones to the surface sooner.'],
    ['Benzoyl peroxide and the resistance problem',
      'Cutibacterium acnes develops resistance to antibiotics, and decades of antibiotic monotherapy for acne has produced widespread resistant strains. Benzoyl peroxide works by releasing free radicals that oxidise bacterial proteins, which is a mechanism bacteria do not develop resistance to, and using it alongside a topical antibiotic suppresses the emergence of resistant strains. This is why guidelines say never to use a topical antibiotic on its own. It bleaches fabric, so use old towels and a white pillowcase, and lower concentrations work about as well as higher ones with less irritation.'],
    ['Picking is the decision that lasts',
      'Squeezing a lesion forces its contents deeper into the dermis, which widens the inflammation and increases the chance of two lasting marks: post-inflammatory erythema, the flat red marks, and post-inflammatory hyperpigmentation, the flat brown ones, both of which take months to fade. Worse, deeper inflammation is what produces atrophic scarring, which is permanent and needs a procedure to improve. The amount of lasting damage from a single picking session can exceed a year of treatment progress. See [[scars]].']
  ],

  ageing: [
    ['Intrinsic and extrinsic ageing are different processes',
      'Intrinsic ageing is time. Fibroblasts slow their collagen output, the dermis thins gradually, cell turnover in the epidermis slows, and fat pads shrink and shift. It produces fine lines and gradual volume loss, and it looks like the inside of your upper arm at your age. Extrinsic ageing is mostly UV, and it produces something different: thickened leathery skin, deep coarse wrinkles, mottled pigment, broken capillaries and a yellowish tone, from degraded and clumped elastic fibres. Studies comparing exposed and protected skin on the same person put the large majority of visible facial ageing in the second category. The practical consequence is that most of what people try to reverse with products was preventable with shade and sunscreen. See [[sun]].'],
    ['Retinoids are the one topical with repeatable structural evidence',
      'Tretinoin is all-trans retinoic acid, the active form of vitamin A. It binds retinoic acid receptors in the nucleus of keratinocytes and fibroblasts, which are transcription factors: they change which genes are read. Two things follow. It downregulates matrix metalloproteinases, the enzymes UV switches on that cut collagen, and it upregulates procollagen I production, so the dermis both loses less and builds more. Biopsy studies show measurably thicker dermal collagen after months of use, which is why retinoids sit in a different category from products that only change how skin looks while they are on it. The epidermal effects, smoother texture and faster turnover, show in weeks; the dermal ones take six months to a year. See [[c-tretinoin]].'],
    ['The rest of the shelf, ranked honestly',
      'Strong: sunscreen, which is the only intervention shown in a randomised trial to slow visible skin ageing. Retinoids, as above. Good: vitamin C at an effective formulation, as a cofactor for collagen cross-linking and an antioxidant, though formulation stability is a real problem. Niacinamide, with decent evidence for barrier function, pigment transfer and redness. Alpha hydroxy acids for texture and, at higher strengths, some dermal effect. Weak: peptides, where the in-vitro mechanism is plausible and the clinical evidence is thin. Growth factors, same. Very weak: almost everything sold on an ingredient name alone, because concentration, pH, vehicle and stability decide whether an ingredient does anything, and the label rarely tells you any of them.'],
    ['What topicals cannot touch',
      'Volume loss, which is fat pad atrophy and bone remodelling, and which is most of what reads as an aged face from across a room. Deep static folds. Skin laxity past a certain point. No cream reaches those: they are the domain of filler, energy devices and surgery. Being clear about this saves money, because the products that promise it are selling against their own mechanism. See [[injectables]].']
  ],

  'dark-circles': [
    ['Three different problems that look the same',
      'Pigmented: excess melanin in the skin under the eye, common in darker skin types and often familial, and it looks brown and is roughly as visible in any light. Vascular: the skin under the eye is the thinnest on the body, around 0.5 mm, and the blood-rich orbicularis muscle and veins beneath show through it, which reads blue or purple and gets worse with poor sleep, crying, allergy and anything that congests the area. Structural: a hollow between the lower lid and the cheek, the tear trough, which casts a shadow that is not pigment at all. Most people have a mix, and the tests are simple. Stretch the skin gently sideways: if it lightens, it is vascular or structural. Shine a light directly from in front: if it mostly disappears, it is a shadow.'],
    ['What each one responds to',
      'Pigmented: the usual pigment toolkit, and it is slow. Sun protection first, because UV drives it. Retinoid, used carefully at that thinness. Azelaic acid, kojic acid, vitamin C. Hydroquinone under supervision. Months, not weeks. Vascular: sleep, allergy treatment, treating nasal congestion, caffeine topically for a short vasoconstrictive effect, and cold. Nothing permanent. Structural: filler in the tear trough, which is technically demanding and unforgiving in this area, or fat repositioning surgery. No topical changes a shadow. Advertising that promises to fix dark circles without saying which kind is advertising. See [[injectables]].']
  ],

  scars: [
    ['The three atrophic types, and why the distinction decides the treatment',
      'Ice pick: narrow, deep, with steep walls, like a puncture. Boxcar: round or oval with sharply defined vertical edges, wider than ice pick. Rolling: broad, shallow, with sloping edges, caused by fibrous tethering of the skin to deeper tissue. They respond differently. Ice pick scars respond worst to resurfacing of any kind, because the damage runs deeper than the resurfacing reaches; the usual answer is TCA CROSS, applying a high-strength acid precisely into the scar to make it heal narrower, or punch excision. Rolling scars respond to subcision, which cuts the tethering bands from beneath, plus filler or collagen induction. Boxcar scars sit in between and respond to fractional resurfacing. A clinic offering one treatment for all three is offering what it owns.'],
    ['Marks that are not scars',
      'Post-inflammatory erythema is flat and red or pink, and is dilated capillaries left after inflammation. Post-inflammatory hyperpigmentation is flat and brown, and is melanin deposited during inflammation, much more common and more persistent in darker skin. Neither is a scar: both are flat, meaning the skin\'s structure is intact, and both resolve on their own over 3 to 24 months. The useful move is sun protection, which prevents the brown kind deepening, and time. Aggressive treatment of a flat mark risks creating a real scar, which is the opposite of the goal.'],
    ['What the comparison trials show',
      'Microneedling and fractional laser come out roughly comparable for atrophic acne scars in most head-to-head randomised trials, with the laser producing somewhat better results in several and clearly more downtime and more post-inflammatory hyperpigmentation, particularly in darker skin, where one split-face study found 30% pigmentation with CO2 laser against under 7% with microneedling. A 2026 meta-analysis of 17 studies found fractional CO2 significantly more likely to succeed than needling approaches, with the higher pigment risk alongside. The trials are small, mostly 15 to 46 patients and short follow-up. The sensible reading: in lighter skin, laser gives more per session at more cost and downtime; in darker skin, the pigment risk shifts the balance toward microneedling and conservative settings.'],
    ['Keloid and hypertrophic scars are a different mechanism',
      'A hypertrophic scar is raised but stays within the original wound boundary and often flattens over a year or two. A keloid grows beyond the original boundary and does not regress; it is a disorder of excessive collagen deposition with a strong genetic component and much higher incidence in darker skin. The practical warning is that treating a keloid by cutting it out usually produces a larger keloid, which is why first-line treatment is intralesional steroid, pressure and silicone rather than excision. If keloids run in your family, that is a reason to be cautious about any elective procedure that breaks skin, piercings included.']
  ],

  beard: [
    ['Why your beard is patchy and whether anything changes it',
      'Facial hair follicles are androgen-dependent and respond to dihydrotestosterone, but the response is set by androgen receptor density in each follicle, which is genetic and varies by region of the face. This is why beard growth often continues filling in through the twenties and sometimes into the thirties, and why two men with identical testosterone can have very different beards. Raising testosterone in someone whose level is normal does not raise receptor density, so it does not produce a beard, which is the part the forum posts about testosterone and beards usually skip. The one well-known paradox is that the same hormone that grows a beard shrinks a genetically susceptible scalp follicle.'],
    ['Minoxidil on the face, as the evidence actually stands',
      'There are a small number of randomised trials of topical minoxidil for beard enhancement, mostly small and short, and they generally show a modest increase in hair count and thickness against placebo. The mechanism is the same as on the scalp: it prolongs the growth phase and enlarges the follicle, and it requires SULT1A1 activity in the follicle to convert it to the active form, which is one reason people respond differently. The honest framing: it is a real but modest effect, it needs continued use to maintain, and side effects on the face include irritation and unwanted hair spreading to adjacent areas. It is not a prescription-strength transformation, and the before-and-afters sold online are selected.'],
    ['Grooming beats growth',
      'For most patchy beards the larger return is in shape rather than density: a defined cheek line, a neckline set one to two fingers above the Adam\'s apple, and a length chosen so the patches read as texture rather than as gaps. A shorter uniform length hides patchiness; a longer one advertises it. Dyeing by a shade is a well-known trick for sparse beards because perceived density depends mostly on contrast against skin.']
  ],

  'lashes-brows': [
    ['Bimatoprost, the only thing here with a drug approval behind it',
      'Bimatoprost is a prostaglandin F2-alpha analogue, originally a glaucoma drug, where longer lashes were the side effect that became a product. It works by extending the anagen growth phase and increasing the proportion of follicles in it, so lashes grow longer, denser and darker over about 16 weeks. The side effects follow from the same pharmacology and are worth knowing before starting: increased brown pigmentation of the iris, which is considered permanent, darkening of the eyelid skin, which usually reverses, conjunctival redness, and periorbital fat atrophy, which hollows the eye socket and is the one that matters most cosmetically. Everything stops when you stop, and lashes return to baseline in a few months.'],
    ['Why brows are different from lashes',
      'Brow follicles are more androgen-sensitive and have a much shorter growth phase than scalp hair, which is why brow hairs stay short. The commonest cause of thin brows is not biology but history: years of plucking produces traction-related damage and eventually follicles that do not return. That damage is partly permanent, which is why the useful advice is conservative, and why brow regrowth attempts should start with simply not plucking for several months to see what comes back. Thyroid disease classically thins the outer third of the brow, and is worth ruling out if the thinning was sudden and symmetrical.']
  ],

  'hair-care': [
    ['What a hair actually is, and what damages it',
      'A hair shaft is dead keratin in three layers: a cuticle of overlapping scales on the outside, a cortex that holds most of the strength and pigment, and sometimes a medulla in the centre. Everything called damage is cuticle damage: the scales lift, chip or break away, which makes hair look dull, tangle, and lose water faster. Heat is the main mechanical cause, and the threshold matters: keratin begins to change structurally above roughly 150 °C, and most straighteners run far hotter than that. Water itself is a stressor, because hair swells when wet and the cuticle lifts, which is why wet hair is more fragile and why vigorous towel-drying does more damage than it looks.'],
    ['Shampoo, and what the ingredients do',
      'Shampoo is surfactant: molecules with a water-loving end and an oil-loving end that lift sebum into water. Harsher surfactants such as sodium lauryl sulphate strip more; milder ones strip less and are the whole basis of the sulphate-free category. The point is that there is no universally correct frequency, because the right answer depends on how fast your scalp produces sebum and what your hair length can take. Conditioner is the opposite: cationic surfactants that carry a positive charge and bind to the negatively charged damaged sites on the cuticle, smoothing it down. Silicones form a film that does the same thing physically and wash out with stronger surfactants.'],
    ['Dandruff, and why it is not dryness',
      'Seborrhoeic dermatitis is an inflammatory response to Malassezia, a yeast that lives on everyone\'s skin and metabolises sebum, releasing fatty acids that irritate susceptible people. It is a reaction to oil, not a lack of it, which is why moisturising a flaking scalp usually makes it worse. The treatments that work are antifungal: ketoconazole, zinc pyrithione, selenium sulphide, each used two or three times a week with a few minutes of contact time rather than an immediate rinse. It also matters beyond comfort: scalp inflammation worsens shedding, so treating it is part of treating hair loss. See [[forum-hair]].'],
    ['Traction alopecia is the avoidable kind',
      'Sustained pulling on follicles, from tight styles, extensions or constant tight ties, causes inflammation and eventually permanent follicle loss, typically at the hairline and temples. It is entirely preventable and, caught early, reversible; once the follicle is scarred it is not. The warning sign is small bumps or tenderness along the hairline after styling, and a hairline that recedes evenly at the sides rather than in the pattern of androgenetic loss.']
  ],

  'skin-routine': [
    ['Why the order is thinnest to thickest, and what that actually buys',
      'Products are applied in order of viscosity because a thicker, more occlusive layer applied first physically impedes what comes after it. Beyond that the evidence for elaborate layering is weak. What is real: cleanser first because actives penetrate better on clean skin; sunscreen last in the morning because it needs to form a continuous film and anything applied over it disturbs that film; and a retinoid on completely dry skin because applying it to damp skin increases penetration and therefore irritation. A routine of four products applied consistently beats a routine of ten applied when you remember.'],
    ['Combinations to be careful with',
      'Retinoid plus a strong exfoliating acid in the same application is the commonest cause of a wrecked barrier, because both increase turnover and both irritate. Separate them by time of day or by night. Benzoyl peroxide oxidises tretinoin if applied together, so use one in the morning and the other at night; adapalene is stable with benzoyl peroxide and is sold combined with it for that reason. Vitamin C as L-ascorbic acid needs a low pH to be absorbed, so it goes on first on dry skin. Niacinamide is compatible with essentially everything, and the old claim that it cancels vitamin C comes from a study using heat and unformulated ingredients, not finished products.'],
    ['What a damaged barrier looks like, and how to fix it',
      'Stinging from products that used to be fine, tightness, flaking, redness and paradoxically more breakouts. The cause is almost always too much active too fast. The fix is subtraction: stop every active, use a gentle cleanser and a moisturiser with ceramides, cholesterol and fatty acids in roughly physiological proportions, and wait two to four weeks. Then reintroduce one thing at a time. The instinct to add a product to fix skin that products broke is the trap.']
  ],

  'skin-strengths': [
    ['Concentration is not potency',
      'The number on the bottle tells you much less than people assume, because absorption depends on pH, the vehicle, whether the active is stable, and the form of the molecule. Vitamin C as L-ascorbic acid needs a pH at or below about 3.5 to penetrate, and it oxidises in light and air, so an old or brown serum is doing nothing whatever the label says. Alpha and beta hydroxy acids work by their free acid concentration, which depends on pH, so a 10% glycolic at pH 5 is far weaker than a 5% at pH 3.5. Niacinamide shows its benefits around 2% to 5%, and higher concentrations mainly add flushing. For retinoids, strength and irritation rise together and the dermal benefit plateaus, so the strongest tolerable is not the goal; the strongest you will actually use nightly is.'],
    ['Prescription versus over the counter, by molecule',
      'Retinoid family, weakest to strongest: retinyl esters, retinol, retinaldehyde, then tretinoin, with adapalene sitting alongside tretinoin in potency and being better tolerated. Each step up the chain is one fewer conversion the skin has to perform, which is why over-the-counter retinol needs to be used at much higher percentages to approach prescription strength. Pigment: azelaic acid is available both ways and is the safest first choice in darker skin because it does not carry hydroquinone\'s risk of exogenous ochronosis with prolonged use. Acne: adapalene is available without prescription in many countries, which makes it the single highest-value item on most shelves.']
  ],

  'skin-types': [
    ['Fitzpatrick is about how skin responds to UV, not about race',
      'The Fitzpatrick scale runs I to VI and was built to predict how skin responds to ultraviolet: who burns, who tans, who does neither. It is a sunburn-response scale, and using it as a proxy for ethnicity gets it wrong in both directions. What it genuinely predicts is useful. Higher types burn less but are substantially more prone to post-inflammatory hyperpigmentation and to keloid scarring, which changes the risk calculation for every laser, peel and procedure, and means settings and devices that are routine in type II skin can cause lasting pigment problems in type V. If a clinic does not ask about this before treating you, that is information about the clinic.'],
    ['Oily, dry and the thing most people actually have',
      'Oily means high sebum output, which is androgen-driven and largely genetic. Dry means low lipid content in the barrier. Dehydrated means low water content, which is a state rather than a type and can happen to oily skin, which is why people with visibly oily skin can still feel tight. Sensitive is not a type either; it is usually a barrier that has been damaged, often by the products bought to fix it. The practical consequence: stripping oily skin harder does not reduce sebum output, it damages the barrier, and the rebound is what people interpret as their skin getting oilier.']
  ],

  shaving: [
    ['Why shaving irritates, mechanically',
      'A blade cuts the hair at or just below the skin surface and takes a thin layer of stratum corneum with it, which is why shaving is mildly exfoliating and why it stings on an already irritated face. The classic bumps, pseudofolliculitis barbae, happen when a curly hair cut below the surface re-enters the skin and the body treats it as foreign, producing an inflammatory papule. It is far more common with tightly curled hair, which is why the standard advice to shave with the grain, not to stretch the skin taut, and to avoid very close shaves matters more for some people than others. The severe version is best managed by not shaving close at all, and electric trimmers that leave a short stubble are a treatment, not a compromise.'],
    ['What actually reduces irritation',
      'Soften the hair first: a few minutes of warm water cuts the force needed to sever it substantially, which is why shaving after a shower is standard advice rather than folklore. A sharp blade, because a dull one tugs the hair before cutting and that tugging is what causes both bumps and nicks. Light pressure and fewer passes. With the grain, which you can map by rubbing in different directions. And nothing alcohol-heavy afterwards: the burn is not disinfection, it is a damaged barrier being stripped further.'],
    ['Shaving does not change hair',
      'Cutting the shaft does nothing to the follicle, which is where thickness and growth rate are determined, and the shaft is dead tissue in any case. The appearance of coarser regrowth comes from the blunt cut end of a hair that was previously tapered, which feels thicker against the hand and casts a sharper edge. This is one of the most repeated myths in grooming and it has been tested; it does not happen.']
  ],

  /* ------------------------------------------------------------ procedures */

  orthodontics: [
    ['What braces move and what they do not',
      'Orthodontic tooth movement works through the periodontal ligament: sustained light force compresses the ligament on one side, which recruits osteoclasts that resorb bone, while the tension side recruits osteoblasts that lay new bone down. The tooth moves through bone that is being rebuilt around it. This is why it is slow and why force must be light: heavy force crushes the ligament and causes root resorption rather than movement. It also sets the limit. Teeth move through the alveolar bone that holds them; the jaw bones themselves do not move, which is the distinction between orthodontics and orthognathic surgery. Changes to the face from braces alone come from lip support changing as the teeth behind them move, which is real but modest.'],
    ['Adult palatal expansion, with the numbers',
      'In children the midpalatal suture is open and expanding it is routine. In adults it fuses, and conventional expanders then tip the teeth outward rather than separating the bones. Miniscrew-assisted rapid palatal expansion anchors to bone with screws to apply force to the skeleton directly, and this is the method the forums discuss as MSE or MARPE. The pooled data: a 2021 systematic review of late adolescents and adults reported about 92.5% success at splitting the suture, with mean skeletal width gain of about 2.3 mm against about 6.6 mm of dental width gain, and a 2023 meta-analysis found about 94% success. Note the gap between those two numbers: most of the width you see is dental, not skeletal. The reviews also report dental tipping, reduced buccal bone thickness, nasal soft tissue change, and some relapse over time, and both rate the underlying evidence as low quality with few prospective studies. Real procedure, real skeletal effect, considerably smaller than the before-and-afters suggest. See [[forum-maxilla]].'],
    ['Extraction, and the argument the forums are having',
      'The claim that extracting premolars retracts the face and worsens the profile has been studied repeatedly, and the controlled evidence does not support it as a general rule: in appropriate cases, profile change is small and often favourable, because the extractions are being done to relieve crowding or protrusion that was itself the problem. The honest nuance is that extraction decisions made for the wrong case, or retraction carried too far, can flatten lip support, and that the decision is case-specific rather than a rule in either direction. Treating it as a universal mistake is as wrong as treating it as universally fine.']
  ],

  'jaw-surgery': [
    ['What orthognathic surgery actually does',
      'The jaw bones are cut, moved and fixed in the new position with plates and screws, and the bone heals across the gap. Le Fort I moves the maxilla; bilateral sagittal split osteotomy moves the mandible; the two together are a bimaxillary procedure, and genioplasty moves the chin segment separately. These are the only interventions that move the facial skeleton in an adult, which is why they sit at the top of every forum list and why the risk discussion matters. They are usually done for function, occlusion and airway, with appearance as a reason that varies by surgeon and by health system, and almost always with 12 to 18 months of orthodontics around them.'],
    ['Nerve injury, with the real range',
      'The inferior alveolar nerve runs through the mandible and is directly at risk in the split. Temporary altered sensation in the lower lip and chin is near-universal immediately after surgery. Permanent deficit, defined as persisting at one year, is reported across a wide range in the literature: a 263-patient series reported 22.6%, an Egyptian cohort reported 9.4% overall with 4.2% in one group and 25% in another, and reviews note the published range runs extraordinarily wide depending on definition and technique. Greater movements, above roughly 7 mm, carry higher risk. This is the complication to understand before consenting, because it is common, it is permanent when it happens, and it is not visible to anyone else, so it does not show up in the results people post.'],
    ['The other things nobody posts about',
      'Relapse: some skeletal movement back toward the original position is common, more so with large advancements and with counter-clockwise rotations. Condylar resorption, where the jaw joint remodels after surgery and the bite reopens, is a recognised complication, more frequent in young women and with certain movement patterns. Recovery is weeks of swelling, a liquid then soft diet, and months before the final result is visible. Plates sometimes need removal. It is major surgery under general anaesthetic with the usual risks of that, and the decision belongs in a consultation with a maxillofacial surgeon who examines you, not in a thread.']
  ],

  implants: [
    ['Materials, and the trade they make',
      'Silicone is smooth, non-porous, does not integrate with bone, and can therefore be removed or exchanged relatively easily; the trade is that it can shift if not fixed with screws and that the body forms a capsule around it. Porous polyethylene, sold as Medpor, has a pore structure that soft tissue and some bone grow into, which makes it stable and far harder to remove, because removal means dissecting tissue out of the implant. PEEK and titanium custom implants are milled from a CT scan of your own skull, which is the most precise option and the most expensive. The choice is substantially a choice about reversibility, and that is worth deciding deliberately rather than deferring to whatever the surgeon stocks.'],
    ['Bone resorption under a chin implant is real',
      'Imaging studies of chin implants show erosion of the bone underneath in a substantial proportion of cases, driven by pressure from the implant and from the mentalis muscle over it. It is usually limited and self-limiting, and often clinically silent, but it is a genuine long-term change and it is one reason sliding genioplasty, which moves your own bone forward rather than adding material, is often preferred for larger advancements. Other risks worth knowing: infection, which in an implant usually means removal; asymmetry; visible edges in thin tissue; nerve injury to the mental nerve with chin implants, producing lip numbness; and the general rule that revision is harder than the first operation.'],
    ['Cheek implants and the one that does not go where people think',
      'A malar or submalar implant adds projection to the cheek, and the common disappointment is that the forum ideal is often a high, defined zygomatic arch, while an implant placed to be stable and safe sits lower and more medially. The arch itself is thin bone and is not a good implant site. Many people asking for cheekbones are describing low body fat and a particular lighting angle rather than a structure that an implant reproduces. See [[get-lean]].']
  ],

  rhinoplasty: [
    ['Why it is the hardest common facial operation',
      'The nose is three tissue systems that heal independently: bone at the top, cartilage in the middle and tip, and skin over everything. Cartilage has memory and a tendency to return toward its original shape, and it has no blood supply of its own, so grafts depend on their environment. Skin thickness decides how much of the underlying work shows: thick skin hides refinement, thin skin shows every irregularity including ones that appear years later. The swelling takes a year to resolve in most noses and longer in thick-skinned ones, so the result people judge at three months is not the result. Revision rates in the published literature sit around 5% to 15% depending on the series and on who is counting, which is high for an elective operation and reflects the difficulty rather than widespread incompetence.'],
    ['Breathing is not a side issue',
      'The internal nasal valve is the narrowest part of the airway and is formed by the junction of the upper lateral cartilages and the septum. Reducing a dorsal hump or narrowing the bridge without reconstructing that junction can collapse it, which is the mechanism behind the classic over-resected nose that looks pinched and does not breathe. Spreader grafts exist to prevent exactly this. This is why functional and cosmetic rhinoplasty are not separable, and why a surgeon who does not examine the inside of your nose before operating on the outside is the wrong surgeon. See [[sleep-problems]].'],
    ['Preservation, structure, and what the argument is about',
      'Structural rhinoplasty removes and then rebuilds with grafts and sutures. Preservation rhinoplasty tries to keep the dorsum intact and lower it from beneath. Each has genuine advantages and each has recognisable failure modes, and the field has not settled the argument. What this means for a patient is simple: choose a surgeon by their own long-term results in noses that look like yours, not by the technique name, and treat anyone who claims a single technique is right for every nose as a marketing operation.']
  ],

  'eye-surgery': [
    ['Canthoplasty and canthopexy, and why the forum interest outruns the evidence',
      'The lateral canthal tendon anchors the outer corner of the eye to the orbital rim. Canthopexy tightens it without detaching it; canthoplasty detaches and repositions it. Both were developed to correct lower lid laxity and malposition, usually in older patients or after complications from other eyelid surgery. Using them to change canthal tilt in a young person with normal anatomy is a cosmetic application of a reconstructive operation, and the complication list is the reason to be careful: rounding of the corner, visible scleral show, asymmetry, a pulled or distorted eye shape, dry eye, and revision that is harder than the original. Results also tend to relax over time, because you are tightening soft tissue against the pull of gravity and the shape of the orbital rim beneath. See [[forum-eyes]].'],
    ['Blepharoplasty: what removing tissue costs',
      'Upper blepharoplasty removes excess skin and sometimes fat from the upper lid. The classic error is removing too much, which produces a hollowed, surprised, older look and cannot be undone, because the tissue is gone. Lower blepharoplasty addresses fat pads that bulge through a weakening septum, and the modern preference is to reposition that fat into the tear trough rather than remove it, for the same reason: removal hollows the area and hollowing reads as ageing. The single most useful principle in periorbital surgery is that volume removed is permanent and volume loss is what makes an eye look old.'],
    ['Ptosis is a medical problem that looks cosmetic',
      'A drooping upper lid from levator muscle or aponeurosis weakness narrows the eye and, if it crosses the pupil, affects vision. It is correctable surgically and the operation is well established. The relevance here is that a lot of people reading about eye area aesthetics have an asymmetry they have interpreted as a cosmetic flaw, when it is mild ptosis with a functional diagnosis, an ophthalmic assessment and sometimes insurance coverage behind it. Worth having an oculoplastic surgeon look before anything else.']
  ],

  injectables: [
    ['Botulinum toxin, at the synapse',
      'Botulinum toxin A cleaves SNAP-25, a protein the nerve terminal needs to fuse acetylcholine vesicles with its membrane and release them. No release means the muscle fibre is not signalled to contract. The effect begins in 2 to 5 days, peaks around 2 weeks and lasts 3 to 4 months, because the nerve sprouts new terminals and the original terminal recovers. It treats dynamic lines, the ones that appear on movement, and does nothing for static folds already etched into the skin. Overtreating the forehead drops the brow; treating the glabella without the frontalis balance produces the raised outer brow people call spock brow. It is also used in the masseter to narrow a wide lower face, which works and, used long term, causes some masseter atrophy that is the point when wanted and a problem when not.'],
    ['Hyaluronic acid filler, and the reason it is the default',
      'Hyaluronic acid is a polysaccharide that occurs naturally in the dermis and binds a large amount of water. Cross-linking it turns it into a gel that resists degradation, and different cross-linking densities give fillers different stiffness, which is why a product for cheek projection is not the product for lips. The decisive advantage over every other filler is hyaluronidase: an enzyme that dissolves it within hours. That makes a mistake correctable, which is not true of permanent fillers, and it is the reason that the permanent and semi-permanent options, silicone and polymethylmethacrylate in particular, carry a risk profile most reputable injectors will not accept for aesthetic work.'],
    ['Vascular occlusion, which is the complication that matters',
      'Filler injected into or compressing an artery blocks blood supply to the tissue that artery feeds. Downstream, that is skin necrosis; in the territory supplied by branches connecting to the ophthalmic artery, it is vision loss, which is rare and usually irreversible, and the highest-risk sites are the glabella, the nose and the tear trough, precisely the areas the forums discuss most. Warning signs are immediate severe pain disproportionate to the injection, blanching of the skin, and a mottled dusky pattern appearing over minutes to hours. The emergency response is hyaluronidase, in quantity and quickly, which is the single strongest argument for having this done by a medical injector who stocks it and knows the protocol rather than by whoever is cheapest.'],
    ['Why filler migrates and why the result creeps',
      'Repeated filling over years, particularly in the lips and tear trough, can produce a look that nobody chose: product spreads along tissue planes, the tissue stretches, and the next appointment adds more to correct what the last one did. Imaging studies find hyaluronic acid filler persisting well beyond its advertised duration in some sites, so the assumption that it has all gone before the next session is often wrong. The practical defence is conservative volumes, long intervals, photographs from the same angle, and a willingness to dissolve and start again rather than to keep adding.']
  ],

  'skin-procedures': [
    ['Resurfacing is controlled injury, graded by depth',
      'Every resurfacing procedure works the same way: damage the skin in a controlled pattern, and the wound healing response lays down new collagen. What separates them is depth and pattern. Superficial peels, glycolic or salicylic, reach the epidermis and give texture and pigment improvement with no real downtime. Medium peels, usually TCA, reach the papillary dermis. Deep peels, phenol-croton oil, reach the reticular dermis and produce results comparable to laser resurfacing with weeks of recovery and real cardiac monitoring requirements. Non-ablative fractional lasers heat columns of dermis without removing the epidermis, which means faster recovery and less result per session. Ablative fractional lasers, CO2 and erbium, vaporise columns of tissue, giving the strongest result and the longest recovery. More downtime buys more result. There is no device that bypasses that trade.'],
    ['Skin type changes the whole calculation',
      'Any procedure that produces inflammation can produce post-inflammatory hyperpigmentation, and the risk rises steeply with Fitzpatrick type. In practice this means that the settings, devices and even the choice of procedure should differ in darker skin: longer wavelength devices, lower densities, conservative settings, pre-treatment with a pigment-suppressing agent, and often choosing microneedling or radiofrequency microneedling over ablative laser. A clinic that runs the same protocol on everyone is a clinic that will eventually cause a pigment problem that takes a year to settle. See [[skin-types]].'],
    ['The device claims that outrun their evidence',
      'Energy-based skin tightening, radiofrequency and ultrasound, produces real but modest tightening, and the marketing routinely implies something closer to a facelift. LED masks have a plausible mechanism and small trials with small effects. Carbon laser facials and similar are mostly superficial exfoliation with branding. The pattern to watch for is a device sold on a mechanism rather than on before-and-after photographs taken at consistent distance and lighting, and on a treatment plan that requires a package purchased upfront.']
  ],

  'hair-transplant': [
    ['Donor dominance is the principle the whole operation rests on',
      'Follicles from the back and sides of the scalp are genetically insensitive to DHT, and they keep that property when moved, which is why transplanted hair in a bald area persists. It also sets the hard limit: you have a fixed donor supply, typically a safe zone with a density in the region of 65 to 85 follicular units per square centimetre, and whatever is taken is gone from there permanently. Over-harvesting produces visible donor thinning, the moth-eaten look, and it cannot be undone. A surgeon planning for a 25-year-old must plan for the pattern that man will have at 50, not the one he has now, which is why conservative hairline design and medical treatment first are not caution for its own sake.'],
    ['FUE and FUT, honestly compared',
      'FUT removes a strip and the follicular units are dissected from it under a microscope, leaving a linear scar that long hair hides and short hair does not. FUE extracts units individually with a punch, leaving many tiny round scars that are invisible at normal length but limit how short you can go. Critical reviews conclude both produce high-quality grafts and the evidence does not establish a clear winner; graft survival depends far more on handling, ischaemia time, punch design and the skill of the team than on which method is used. Reported survival figures vary widely between studies, which should itself tell you where the variance comes from. Planting density matters too: survival trends slightly downward as recipient density rises past about 40 units per square centimetre, which is why extremely dense packing is a trade rather than a free win.'],
    ['Medication first, almost always',
      'A transplant moves hair; it does not stop the loss. Transplanting into an area that is still actively miniaturising produces a result that looks worse in five years than it did at one, because the native hair around the grafts continues to go. This is why the standard advice is to stabilise with medical treatment first and to transplant afterward, and why a clinic willing to operate on a 22-year-old with early diffuse loss and no medical treatment is selling you a problem. The medications and their mechanisms are covered separately. See [[c-finasteride]].'],
    ['The clinic economics worth understanding',
      'Transplant tourism exists because the operation is labour-intensive and the price difference is mostly labour cost. The real variable is who does the work: in many high-volume clinics, technicians perform extraction and placement with the surgeon present for part of the procedure. That is not automatically bad, because experienced technicians are genuinely skilled, but it means the surgeon\'s reputation may not describe the hands on your head. Ask who does what, ask to see results at five years rather than at one, and treat graft-count promises as a sales number rather than a plan.']
  ],

  choosing: [
    ['How to read a surgeon\'s results',
      'Photographs are the evidence, and most of what is posted is not evidence. The same face looks different at a different camera distance, focal length, height, lighting angle and expression, and the standard trick is a before shot taken badly and an after shot taken well. What you want: same distance, same lighting, same angle, neutral expression in both, and a result at least a year out, because swelling hides problems and revision rates are not visible at three months. What you want more of: results on faces structurally like yours, which matters enormously in rhinoplasty and in anything involving skin thickness or Fitzpatrick type. Ask for the cases that went wrong, and how they were handled; a surgeon who says there have been none is either new or not telling you the truth.'],
    ['Credentials, and what the words mean',
      'Titles are regulated differently in different countries and some of the impressive-sounding ones are not specialist qualifications at all. The questions that cut through: which board or college certified you, in which specialty, is that specialty the one that covers this operation, do you have admitting privileges at a hospital for this procedure, and how many of these do you do a year. For facial bone surgery that specialty is maxillofacial or craniofacial; for rhinoplasty it is facial plastics or ENT or plastic surgery; for eyelids it is oculoplastics. A general practitioner who took a weekend course in fillers is operating legally in many places and is not the same thing.'],
    ['Consultation signals, good and bad',
      'Good: the surgeon examines you, says what they would not do, gives a realistic range rather than a promise, discusses complications unprompted and in specifics, and is comfortable with you taking time. Bad: pressure, a discount that expires, a package deal, no named complication rate, an assistant doing the consultation, a result guaranteed, or any unwillingness to discuss who performs which part of the procedure. The strongest single predictor of a bad outcome in elective aesthetic work is choosing on price.']
  ],

  'body-surgery': [
    ['Liposuction removes cells, and what that means later',
      'Liposuction removes fat cells from a region, and adult fat cell number is relatively stable, so those cells do not return. What this does not mean is that the area is immune to weight gain: remaining cells in the treated area still enlarge, and gaining weight after liposuction produces a different distribution rather than no change. Skin retraction after fat removal is the limiting factor and depends on skin quality and age, which is why a good candidate is someone near their target weight with good skin tone and a localised deposit, not someone using it as weight loss. Risks include contour irregularity, which is the common cosmetic complication, and rarer serious ones including fat embolism.'],
    ['Why gynaecomastia surgery is a different operation from liposuction',
      'True gynaecomastia is glandular breast tissue, which is firm, sits under the nipple, and does not respond to fat loss or to liposuction because it is not fat. It needs excision. Pseudogynaecomastia is fat and does respond to losing weight. Many men have both. The distinction is made on examination, and it decides whether the answer is a diet, an operation, or both. Worth knowing too: new glandular tissue in an adult man has causes worth investigating, including some medications and anabolic steroid use, where it is driven by aromatisation of excess testosterone to oestradiol. See [[forum-hormones]].'],
    ['Limb lengthening, stated plainly',
      'The bone is cut and separated gradually, about one millimetre per day, and new bone forms in the gap. It works, and it is the one intervention that adds adult height. The cost is a year or more of treatment with months of very limited mobility, intensive daily physiotherapy, and a complication list that includes nerve injury, joint contracture, muscle and tendon tightness, non-union, infection along the fixation, and permanent changes to gait and to proportions, because the femurs lengthen and the torso does not. It is major orthopaedic surgery performed on healthy bone for cosmetic reasons, and the people who do well with it are the ones who understood that before starting. See [[height]].']
  ],

  /* ----------------------------------------------------------------- style */

  haircuts: [
    ['Why a haircut changes a face more than almost anything at this price',
      'Hair frames the face and sets its apparent outline, so it changes the two things ratings studies are sensitive to: perceived face shape and perceived width. Volume at the top adds apparent height and lengthens a round face. Height at the crown with tight sides narrows the whole outline. Length on the sides widens it. A fringe shortens the forehead and therefore the apparent length of the face. None of this changes bone, and all of it changes what people see, which is why the same person reads as a different face shape with two different cuts. The practical method is to work out whether you want your face to read longer, shorter, wider or narrower, and then choose for that one axis rather than copying a cut from someone with different proportions.'],
    ['The hairline is the part to be careful with',
      'A hairline that is receding looks worse under a cut that exposes it and worse still under one that draws a hard line at the temples. Styles that bring texture forward, and lengths that break up the outline, buy years. The opposite error is common: men respond to early loss by cutting shorter at the sides and sharper at the front, which raises the contrast exactly where the thinning is. A barber who understands this is worth more than any product. See [[forum-hair]].']
  ],

  clothes: [
    ['Fit is the whole of it, and fit means three measurements',
      'Shoulder seam at the edge of your shoulder, not past it and not in from it, because that line defines the silhouette and no tailoring fixes it afterwards. Sleeve and trouser length correct, because wrong length reads as borrowed clothing from across a room. Waist suppression matched to the actual difference between your chest and waist. Everything else is secondary, and almost everything else is adjustable by a tailor for a fraction of the price of the garment. The reason fit outperforms brand is that the eye reads proportion before it reads anything else, which is the same reason shoulder width matters in training. See [[muscle]].'],
    ['Colour, contrast and what reads as deliberate',
      'Two things that are easy to get right. First, match the contrast of your outfit to the natural contrast between your hair, skin and eyes: high-contrast colouring carries high-contrast clothing, lower-contrast colouring is overwhelmed by it. Second, keep the number of colours low and the fabrics appropriate to the season, which is most of what separates clothing that looks chosen from clothing that looks assembled. A simple, well-fitted, low-contrast outfit never looks like it is trying, and that is the effect most people are actually after.']
  ],

  glasses: [
    ['Frames as a second set of facial proportions',
      'Glasses sit on the exact part of the face people look at, so they function as a second eyebrow and a second set of horizontal lines. The reliable principles are about contrast: frame width should roughly match the widest part of your face, so a frame narrower than your face emphasises width; the top line of the frame tends to read as a brow line, which is why a heavy top bar strengthens a weak brow and why a frame that cuts across the actual eyebrow reads as a mistake; and angular frames add structure to a soft face while round ones soften an angular one. The one thing people under-weight is lens thickness: high prescriptions in large frames produce thick edges and the magnification or minification of the eyes, which high-index lenses and smaller frames both reduce.']
  ],

  presence: [
    ['Expression is read before structure',
      'The face is processed by specialised neural machinery that extracts emotional state fast and automatically, and the judgement of approachability and trustworthiness is formed from an image in well under a second. Structure is read too, but expression is both faster and more variable, which is why the same face photographs as a different person across two expressions. This is also why the forum habit of analysing a neutral front-facing photograph is measuring the single least informative version of a face, and why it correlates so poorly with how people experience you in person.'],
    ['The things that change how you are read, in rough order of effect',
      'Eye contact of normal duration, which signals confidence and attention, with the caveat that unbroken staring reads as the opposite. A genuine smile, which involves the orbicularis oculi around the eye and not only the mouth, and which observers distinguish from a posed one reliably. Posture and the space you occupy. Speaking at a measured pace with pauses rather than filling every gap. These are learnable, they cost nothing, and they operate on a channel that no amount of bone structure substitutes for. Nothing in this section is a replacement for the rest of the site, and nothing in the rest of the site is a replacement for this.']
  ]
};

export const XROWS2 = {
  ageing: [
    ['Sunscreen', 'The only intervention shown in a randomised trial to slow visible skin ageing'],
    ['Retinoid', 'Thicker dermal collagen on biopsy. Texture in weeks, dermal change in 6 to 12 months'],
    ['Vitamin C', 'Needs pH 3.5 or lower. Brown or old serum is doing nothing'],
    ['Niacinamide', '2% to 5%. Barrier, pigment transfer, redness'],
    ['Peptides and growth factors', 'Plausible mechanism, thin clinical evidence'],
    ['What topicals cannot touch', 'Volume loss, deep static folds, laxity past a point']
  ],
  'hair-transplant': [
    ['Donor supply', 'Fixed. Safe zone runs about 65 to 85 follicular units per cm²'],
    ['Over-harvesting', 'Permanent donor thinning. Cannot be undone'],
    ['Planting density', 'Survival trends down past about 40 units per cm². Dense packing is a trade'],
    ['FUE against FUT', 'No clear winner in the reviews. Handling and ischaemia time matter more'],
    ['Medication first', 'A transplant moves hair, it does not stop the loss'],
    ['Age', 'A plan for a 25-year-old has to work for the pattern he will have at 50'],
    ['Who holds the punch', 'Often technicians, not the surgeon whose name is on the clinic. Ask']
  ],
  'jaw-surgery': [
    ['Permanent lip and chin numbness', 'Reported from under 5% to about 25%, at one year'],
    ['What raises that risk', 'Larger movements, above roughly 7 mm'],
    ['Relapse', 'Common with large advancements and counter-clockwise rotation'],
    ['Condylar resorption', 'Jaw joint remodels and the bite reopens. More frequent in young women'],
    ['Orthodontics around it', 'Usually 12 to 18 months, before and after'],
    ['Recovery', 'Weeks of swelling, liquid then soft diet, months to the final result']
  ],
  orthodontics: [
    ['Adult MARPE success', 'About 92% to 94% at splitting the suture, in two meta-analyses'],
    ['Skeletal against dental gain', 'About 2.3 mm skeletal against about 6.6 mm dental width'],
    ['Reported side effects', 'Dental tipping, thinner buccal bone, nasal soft tissue change, some relapse'],
    ['Evidence quality', 'Rated low. Few prospective studies'],
    ['What braces move', 'Teeth through alveolar bone. Not the jaw bones themselves']
  ],
  injectables: [
    ['Botulinum onset and duration', '2 to 5 days to start, peak at 2 weeks, 3 to 4 months total'],
    ['What it treats', 'Dynamic lines only. Nothing for folds already etched in'],
    ['Why HA filler is the default', 'Hyaluronidase dissolves it in hours. A mistake is correctable'],
    ['Highest-risk sites', 'Glabella, nose and tear trough. These connect to the ophthalmic artery'],
    ['Occlusion warning signs', 'Severe pain out of proportion, blanching, mottled dusky skin'],
    ['Permanent fillers', 'Silicone and PMMA. A complication is permanent too'],
    ['Migration', 'Filler persists on imaging well past its advertised duration']
  ],
  acne: [
    ['Why 12 weeks', 'The spot you see started as a microcomedone about 8 weeks ago'],
    ['Treat the area, not the spot', 'You are preventing the next one, not treating this one'],
    ['Never antibiotic alone', 'Benzoyl peroxide alongside it suppresses resistant strains'],
    ['Benzoyl peroxide', 'Free radicals oxidise bacterial proteins. No resistance develops. Bleaches fabric'],
    ['Adapalene', 'Stable with benzoyl peroxide, unlike tretinoin. Sold combined for that reason'],
    ['Picking', 'Forces contents deeper. Turns a spot into a mark that lasts months, or a permanent scar']
  ],
  scars: [
    ['Ice pick', 'Narrow and deep. Responds worst to resurfacing. TCA CROSS or punch excision'],
    ['Boxcar', 'Sharp vertical edges. Fractional resurfacing'],
    ['Rolling', 'Tethered from beneath. Subcision, then filler or collagen induction'],
    ['Red or brown flat marks', 'Not scars. They resolve in 3 to 24 months on their own'],
    ['Laser against microneedling', 'Laser gives more per session, more downtime, more pigment risk'],
    ['In darker skin', 'One split-face study: 30% pigmentation with CO2 laser against under 7% microneedling'],
    ['Keloid', 'Grows past the wound edge and cutting it out usually makes it bigger']
  ]
};
