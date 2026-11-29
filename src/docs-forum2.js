// Forum methods, second batch. Built from looksmax.org "Best of the Best" guides: Skincare Guide, Skin Looksmaxxing Guide,
// Model tier skin, Ultimate Skinmax A-Z, Acne guides, Collagen maxxing, Skin coloring, GHK-Cu, Red light, The Cure For Hair Loss,
// Practical Hair Guide, Minoxidil, Hair types, Body hair, Scalp advancement, Upper eyelid exposure, Sclera-maxxing, Eyelash and
// Eyebrow guides, Aegyo sal, Lipmaxing, Mouth widening, Teeth whitening, Teeth aesthetics, Veneers, Nasolabial folds, Hollow cheeks,
// Debloating (eplerenone), Shredding, Fat loss, DNP, Nootropics and fat burners, Framemaxxing, Natural testosterone, Pubertymaxxing,
// Androgenmax, Roidmaxxing, Steroids and bones, Melanotan, Peptide guide, Makeup for males, Fraudmaxxing, Fragrance, Hyoid, Mewing.
// Each row: [method, forum claim, what studies show, risks]. No doses for prescription or unlicensed drugs.

const HEAD = ['Method', 'Forum claim', 'What studies show', 'Risks'];

export const FORUM_PAGES_2 = [
  { id: 'forum-skin', title: 'Skin', cat: 'methods',
    what: 'Every skin method in the forum\'s skin guides, from drugstore products to prescription drugs and lasers.',
    head: HEAD,
    rows: [
      ['Tretinoin (Retin-A) [[c-tretinoin|(in depth)]]', 'The single best skin product. Clears acne, fades marks, builds collagen. More is not faster', 'The best-studied topical for both acne and photoageing. Visible collagen gains at 6 to 12 months', 'Redness, peeling, a 2 to 6 week "purge". Sun sensitivity. Not in pregnancy. Prescription in most countries'],
      ['Adapalene (Differin)', 'Tretinoin-lite for acne, sold over the counter', 'As effective as low-strength tretinoin for acne with less irritation', 'Same as tretinoin, milder'],
      ['Retinol', 'The over-the-counter way into retinoids', 'Weaker. The skin converts it to retinoic acid. Helps fine lines over months', 'Mild irritation'],
      ['Accutane (isotretinoin)', 'The nuclear option. Clears acne for good and shrinks oil and pores', 'Clears severe acne in most people. Low-dose courses are used for oily skin and milder acne with fewer side effects', 'Birth defects, dry everything, raised blood fats and liver enzymes, mood changes reported. Prescription and blood tests. The forum guide warns against buying it from unregulated vendors'],
      ['Benzoyl peroxide', 'Kills acne bacteria', 'Works. 2.5% is as effective as 10% with less irritation. Bacteria do not become resistant', 'Dryness, bleaches fabric'],
      ['Salicylic acid (BHA)', 'Clears blackheads and pores', 'Oil-soluble, clears inside pores', 'Dryness'],
      ['Glycolic and lactic acid (AHA)', 'Smoother, brighter skin', 'Exfoliates the surface. Modest gains in texture and tone', 'Sun sensitivity, stinging'],
      ['Azelaic acid', 'For redness, acne and dark marks', 'Works for acne, rosacea and dark marks. Safe in pregnancy', 'Mild stinging'],
      ['Niacinamide', 'Less oil, smaller-looking pores, calmer skin', 'Modest reductions in oil and redness at 2% to 5%', 'Rarely irritates'],
      ['Vitamin C serum', 'Brightens, protects, builds collagen', 'Antioxidant. Helps tone and adds to sunscreen protection. Many products oxidise and stop working', 'Stinging. Brown serum has gone off'],
      ['Hyaluronic acid serum', 'Hydrated, plumper skin', 'Holds water in the outer layer. Temporary plumping', 'None'],
      ['Sunscreen SPF 30+', 'Everyone needs it, whatever their skin tone', 'The most proven anti-ageing product. Prevents dark marks from getting darker. See [[sunscreen]]', 'None'],
      ['Kojic acid soap, hydroquinone, tranexamic acid', 'Fade dark marks and dark circles', 'Hydroquinone is the strongest lightener, prescription-only in many places. Tranexamic acid helps melasma. Kojic acid is weaker', 'Hydroquinone: irritation, rarely a permanent blue-black darkening with long use. Do not use it for months non-stop'],
      ['Microneedling (dermarolling)', 'Builds collagen and fills acne scars', 'In-clinic microneedling improves pitted acne scars over several sessions. Studies agree', 'Infection and scarring with home rollers that go too deep, too often, or are not sterile'],
      ['Chemical peels', 'Resurfaces skin, treats acne and scars', 'Glycolic and salicylic peels help acne. TCA peels are a first-line treatment for acne scars in reviews', 'Burns, dark marks on darker skin. Strong peels belong in a clinic'],
      ['CO2, Fraxel and IPL lasers', 'The strongest fix for scars and texture', 'Ablative CO2 gives fair to good scar improvement in most patients in small studies. IPL treats redness and brown spots', 'Downtime, infection, pigment change. Operator skill matters'],
      ['PRP and "stem cell" facials', 'Regenerates skin and scars', 'Small studies, mostly as an add-on to laser or needling', 'Bruising. Expensive for the evidence'],
      ['Red light therapy, about 630 to 670 nm', 'Collagen, acne, elasticity, blood flow. The guide suggests 15 minutes once or twice a week', 'Small trials show modest gains in collagen density and fine lines', 'Eye strain. Use eye protection'],
      ['GHK-Cu [[c-ghkcu|(in depth)]]', 'On paper the best looksmaxxing compound: skin, anti-ageing, hair', 'Cream studies are small and show modest gains. The forum\'s own GHK-Cu guide notes that many users report injection pain more often than results, and argues most mix it wrong', 'Injected use is unlicensed. See [[peptides]]'],
      ['Collagen peptides and bone broth', 'Feed the skin\'s collagen', 'Several small trials, mostly company-funded, show modest gains in skin hydration and elasticity', 'None known'],
      ['Vitamin A from liver, "megadosing"', 'Clears skin. One guide says not to fear megadoses', 'Vitamin A matters for skin. The upper limit is 3,000 µg a day, which 100 g of liver can exceed', 'Liver damage, bone loss, headaches, birth defects. Megadosing is the one claim here with clear documented harm'],
      ['Zinc', 'Helps acne', 'Modest help for inflammatory acne in trials', 'Nausea. Long-term high doses deplete copper'],
      ['Niacin flush', 'Flushes the skin with blood for a glow', 'High-dose niacin does flush the skin for an hour or two', 'Itching, liver strain at high doses'],
      ['Dairy and sugar cut', 'Clears acne', 'Low-glycaemic diets and less skim milk reduced acne in some studies. See [[food-skin-hair]]', 'None'],
      ['Electric cleansing brush, monthly facials', 'Deeper clean, fewer blackheads', 'Professional extraction clears blackheads short term', 'Over-scrubbing irritates'],
      ['Spironolactone', 'Hormonal acne in women', 'Works for adult female acne', 'Prescription. Not for men: it is an anti-androgen']
    ],
    points: ['Routine and strengths: [[skin-routine]], [[skin-strengths]]. What each ingredient is: [[in-skin]].', 'Creams for volume and local fat: [[forum-topical]]. Lightening and depigmentation: [[forum-skin-colour-2]].'] },

  { id: 'forum-skin-colour', title: 'Skin colour and glow', cat: 'methods',
    what: 'The forum\'s "golden skin" methods. Its own guide puts carotenoids first.',
    head: HEAD,
    rows: [
      ['Beta-carotene and carrots', 'The first step to a golden glow', 'Studies show carotenoid skin colour is rated more attractive. About three extra portions of coloured vegetables a day changed skin tone in 6 weeks', 'Too much turns palms and soles orange. Beta-carotene supplements raised lung cancer risk in smokers in trials'],
      ['Lycopene, lutein (tomatoes, greens)', 'Adds to the carotenoid tone', 'Part of the same effect', 'None'],
      ['Sun tanning', 'Darker, healthier look', 'Tans by damaging DNA. Main cause of skin ageing. See [[sun]]', 'Wrinkles, dark spots, skin cancer'],
      ['Tanning beds', 'Fast tan', 'Concentrated UV', 'Raise melanoma risk, most when started young'],
      ['Melanotan 1 and 2', 'Tan with less sun, plus appetite loss', 'Melanotan 1 (afamelanotide) is licensed for a rare light sensitivity. Melanotan 2 is unlicensed. See [[melanotan]]', 'Nausea, flushing, darkening moles, melanoma case reports'],
      ['Self-tanner', 'Colour without UV', 'Stains the dead top layer for about a week', 'Streaks, smell'],
      ['Bronzer and tinted moisturiser', 'Instant colour', 'Works for the day. See [[forum-fraud]]', 'None']
    ] },

  { id: 'forum-hair', title: 'Hair loss and hair', cat: 'methods',
    what: 'Every scalp, hairline and body-hair method from the forum\'s hair guides.',
    head: HEAD,
    rows: [
      ['Finasteride (oral) [[c-finasteride|(in depth)]]', 'One of only two real ways to stop hair loss', 'Stops loss in about 85% to 90% of men, regrowth in about two thirds', 'Sexual side effects in a small minority. See [[finasteride]]'],
      ['Finasteride (topical)', 'Same effect, less in the blood', 'Trials show similar scalp results with lower blood levels', 'Some still reaches the blood'],
      ['Dutasteride', 'Stronger than finasteride. Some use it injected into the scalp', 'Stronger DHT drop. Scalp injections (mesotherapy) have small studies', 'Same as finasteride, longer-lasting'],
      ['RU58841 [[c-ru58841|(in depth)]]', 'The research-chemical alternative to finasteride. Blocks DHT at the follicle only', 'Animal studies. Human trials stopped in the 1990s. See [[experimental-hair]]', 'Unknown long-term safety. Sold as raw powder'],
      ['Pyrilutamide (KX-826), clascoterone', 'Newer topical anti-androgens', 'Clascoterone is licensed as an acne cream and in hair trials. Pyrilutamide results are mixed', 'Scalp irritation. Long-term data limited'],
      ['Minoxidil (topical) [[c-minoxidil|(in depth)]]', 'Regrows and thickens', 'Works in roughly 4 in 10 men. Twice daily, forever. See [[minoxidil]]', 'Shedding at first, itch'],
      ['Minoxidil (oral)', 'Stronger, also grows brows and lashes. The forum pairs it with an aldosterone blocker to cut water retention', 'Increasingly prescribed at low dose. The pairing is a forum idea, not studied', 'Body hair, ankle swelling, fast heartbeat'],
      ['Ketoconazole shampoo', 'A weak DHT blocker for the scalp', 'Small studies show a modest benefit alongside other treatment', 'Dryness'],
      ['Scalp microneedling', 'Boosts minoxidil and regrowth', 'Small trials: better regrowth with needling plus minoxidil than minoxidil alone', 'Infection if unsterile'],
      ['Laser caps (LLLT)', 'Stimulates follicles', 'Modest regrowth in trials', 'Cost'],
      ['PRP injections', 'Regrows hair', 'Mixed, mostly small studies', 'Cost, pain'],
      ['Hair transplant', 'Restores a hairline', 'Established. See [[hair-transplant]]', 'Finite donor hair, scarring'],
      ['Scalp advancement (hairline lowering)', 'The only fix for a tall forehead with a stable hairline. Up to 3 to 4 cm', 'Established surgery. One forum member reports about 2 cm lowered', 'A scar along the hairline, temporary shock loss'],
      ['Shampoo on scalp, conditioner on lengths', 'Healthier-looking hair', 'Correct. Shampoo on the lengths strips oil', 'None'],
      ['Changing hair type: perms, keratin straightening, texture sprays', 'Pick the texture that suits your face', 'Chemical treatments change texture for weeks to months', 'Breakage, scalp burns, formaldehyde in some straighteners'],
      ['Laser hair removal', 'Clean back, shoulders and neckline', 'Long-lasting reduction. Works best on dark hair and light skin', 'Burns, pigment change on darker skin'],
      ['Trimming body hair', 'Shows muscle definition', 'Cosmetic', 'Ingrown hairs if shaved']
    ],
    points: ['Detail: [[hair]], [[how-hair]], [[in-hair]].', 'The androgen trade-off: [[forum-dht]]. Research compounds: [[forum-bone-drugs]].'] },

  { id: 'forum-lips', title: 'Lips and mouth', cat: 'methods',
    what: 'Methods from the forum\'s lipmaxing, mouth widening and nasolabial fold guides.',
    head: HEAD,
    rows: [
      ['Hyaluronic acid serum or balm', 'Plumper lips', 'Hydrates. Temporary plumping', 'None'],
      ['Petroleum jelly', 'Shinier lips look fuller', 'Reflective surface looks fuller', 'None'],
      ['Brushing the lips', 'Exfoliates for smoother, fuller lips', 'Removes dead skin. Smoother, not bigger', 'Irritation if rough'],
      ['Botox lip flip [[c-botox|(in depth)]]', 'Turns the upper lip out to show more of it', 'Common, subtle, lasts 2 to 3 months', 'Trouble with straws and some sounds'],
      ['Lip filler [[c-filler|(in depth)]]', 'Fuller lips', 'Hyaluronic acid filler. 6 to 12 months', 'Lumps, migration, vessel blockage'],
      ['Lip fat grafting', 'Permanent volume', 'Part of the fat is reabsorbed', 'Lumps, oil cysts, hard to remove'],
      ['Lip lift (subnasal, Italian, corner lift)', 'Shorter upper lip, more lip showing', 'Established. Shortens the philtrum. See [[lower-third]]', 'Visible scar under the nose. Italian lift leaves scars at the nostril corners'],
      ['Mouth widening appliances', 'Stretch the corners for a wider mouth', 'Devices made for scarred, small mouths. No study in normal mouths', 'Sores at the corners'],
      ['Commissuroplasty', 'Wider mouth by surgery', 'Done for medical small-mouth cases', 'Scarring at the corners, unnatural smile'],
      ['Nasolabial fold filler and fat', 'Softens smile lines', 'Fills the fold. The forum guide notes deep folds often come from a set-back upper jaw', 'Filler in a vessel. See [[forum-maxilla]]']
    ] },

  { id: 'forum-teeth', title: 'Teeth and smile', cat: 'methods',
    what: 'Methods from the forum\'s teeth whitening, teeth aesthetics and veneers guides.',
    head: HEAD,
    rows: [
      ['Carbamide peroxide gel in trays', 'Start here. Safer and less painful', 'Proven. Dentist-supplied trays fit best', 'Sensitivity, gum irritation'],
      ['Hydrogen peroxide gel', 'Stronger, for those who do not respond to carbamide', 'Faster. Higher strengths are for dentists', 'Sensitivity, gum burns'],
      ['Whitening strips', 'Cheap and easy', 'Work, more slowly', 'Sensitivity'],
      ['Hydrogen peroxide toothpaste', 'Keeps results', 'Removes surface stain', 'None'],
      ['In-office whitening', 'Fastest', 'Works in one visit', 'Sensitivity for a few days'],
      ['Composite veneers', 'Cheapest veneers. In skilled hands they can match porcelain', 'Last about half as long as ceramic. Stain', 'Chipping'],
      ['E.max and porcelain veneers', 'The best looking and longest lasting', 'The guide stresses that the ceramist\'s skill matters more than the material', 'Healthy enamel is removed for good. Costly'],
      ['Braces and aligners', 'Straight teeth and a wider smile', 'See [[orthodontics]]', 'Relapse without retainers'],
      ['Floss, tongue scraping, xylitol, fluoride', 'Healthy gums and fresh breath', 'All supported', 'None'],
      ['Gum contouring', 'Fixes a gummy smile', 'Established', 'Healing time']
    ] },

  { id: 'forum-fat-loss', title: 'Fat loss and debloating', cat: 'methods',
    what: 'Every leanness method from the forum\'s shredding, fat loss, hollow cheeks and debloating guides.',
    head: HEAD,
    rows: [
      ['Calorie deficit', 'The only thing that matters. "Calories in vs calories out"', 'Correct. See [[calories]]', 'Too fast costs muscle'],
      ['High protein and lifting', 'Keep muscle while cutting', 'Supported. See [[protein]]', 'None'],
      ['Steps and cardio', 'More burn, easier deficit', 'Supported', 'None'],
      ['Fasted cardio', 'Burns more fat because insulin is low', 'The guide itself notes daily fat loss still depends on the total deficit. Studies agree', 'None'],
      ['Refeeds and diet breaks', 'Reset hunger and hormones', 'Small studies: easier to stick to, similar fat loss', 'None'],
      ['GLP-1 drugs (semaglutide, tirzepatide, retatrutide)', 'Appetite gone, fat falls off', 'The strongest fat-loss drugs. See [[glp1]]', 'Nausea, muscle loss, gaunt face. Prescription'],
      ['Ephedrine and caffeine', 'Classic fat burner stack', 'Modest extra fat loss', 'Heart rate, blood pressure, anxiety'],
      ['Yohimbine', 'Mobilises stubborn fat when fasted', 'Small effect', 'Anxiety, blood pressure spikes'],
      ['Clenbuterol', 'Burns fat, spares muscle', 'Raises metabolism a little', 'Tremor, cramps, heart rhythm problems. See [[fat-burners]]'],
      ['T3 thyroid hormone', 'Speeds metabolism', 'Burns muscle too', 'Shuts down your own thyroid, heart strain'],
      ['DNP', 'A forum guide calls it the most misunderstood drug, losing about a pound of pure fat a day', 'It does burn fat fast by making cells waste energy as heat', 'It has killed people, including at amounts users thought were safe. No antidote. Its effect lasts about a day and a half and builds up'],
      ['BAM15', 'Called "DNP dethroned"', 'Animal studies only', 'Unknown in humans'],
      ['Sodium and water manipulation', 'Debloat the face for hollow cheeks', 'Salt and alcohol do hold facial water. The guide itself says debloating is temporary', 'Electrolyte problems if extreme'],
      ['Eplerenone and spironolactone', 'Block aldosterone to stay permanently debloated', 'Prescription blood-pressure and heart drugs. They do shed water', 'High blood potassium, which can stop the heart. Spironolactone is an anti-androgen: breast growth in men'],
      ['Loop diuretics (furosemide)', 'Stronger, short-term debloat', 'Shed water fast', 'Dehydration, low potassium, kidney strain. Bodybuilders have died from diuretics'],
      ['Dandelion and other herbal diuretics', 'Mild debloat', 'Weak', 'Low'],
      ['Water fasting', 'Rapid leanness', 'Mostly water and muscle at first', 'Muscle loss, fainting']
    ],
    points: ['The forum\'s "you\'re not bloated, you\'re recessed" thread argues that much of what people call bloat is bone structure. See [[forum-maxilla]].', 'Stacks and compounds in full: [[forum-cutting]]. Creams for local fat: [[forum-topical]].'] },

  { id: 'forum-hormones', title: 'Testosterone and hormones', cat: 'methods',
    what: 'Methods from the forum\'s natural testosterone, androgenmax, pubertymaxxing and roidmaxxing guides.',
    head: HEAD,
    rows: [
      ['Sleep, sun and vitamin D', 'The best natural test boosters', 'Short sleep lowers testosterone. Vitamin D helps only if you are low', 'None'],
      ['Fat loss and lifting', 'Raises testosterone', 'Losing fat raises it in overweight men', 'None'],
      ['Zinc, magnesium, boron', 'Raise testosterone', 'Only when deficient', 'Excess zinc depletes copper'],
      ['Tongkat ali, ashwagandha', 'Herbal boosters', 'Small trials, modest effects', 'Quality varies'],
      ['"Testosterone boosters"', 'The forum guide itself calls them cope', 'Do not raise it meaningfully', 'Wasted money'],
      ['Cutting alcohol', 'Alcohol lowers testosterone', 'Heavy drinking does. See [[caffeine-alcohol]]', 'None'],
      ['Androgenmax, estrogenmin diet', 'Cruciferous vegetables and supplements lower oestrogen', 'Small effects at food amounts', 'None at food amounts'],
      ['Aromatase inhibitors', 'Lower oestrogen for a drier, more masculine look and longer growth', 'Prescription drugs. See [[blockers]]', 'Bone loss, joint pain, low libido when oestrogen drops too far'],
      ['TRT and anabolic steroids', 'A physique halo. The guide calls it a multiplier on your current looks, not a fix for a bad face', 'Large muscle gains. See [[steroids]]', 'Shuts down natural production, infertility, heart strain, hair loss'],
      ['DHT derivatives', 'A drier, harder look', 'Real effect on appearance', 'Accelerate hair loss. Harsh on cholesterol'],
      ['Steroids and peptides for facial bone', 'Thicken and grow facial bones', 'The forum\'s own thread on this calls it wishful thinking with no evidence', 'All the drug risks, no bone change'],
      ['hCG, enclomiphene', 'Raise your own testosterone', 'Used medically. See [[pct]]', 'Oestrogen rises too'],
      ['Pubertymaxxing', 'Androgens and growth hormone during puberty', 'See [[forum-puberty]]', 'See [[forum-puberty]]']
    ] },

  { id: 'forum-peptides', title: 'Peptides and research chemicals', cat: 'methods',
    what: 'The peptides discussed in the forum\'s peptide guides. No doses or injection steps here.',
    head: HEAD,
    rows: [
      ['GHK-Cu', 'Skin, hair and anti-ageing', 'Creams show modest effects. Injected evidence is thin', 'Injection pain, unknown purity'],
      ['BPC-157', 'Heals injuries, gut and tendons', 'Animal studies only', 'Unknown in humans. Unregulated'],
      ['TB-500', 'Recovery and healing', 'Animal studies only', 'Unknown in humans'],
      ['CJC-1295, ipamorelin', 'Raise growth hormone', 'Raise growth hormone in small studies', 'Blood sugar, water retention'],
      ['MK-677', 'Oral growth hormone booster', 'See [[peptides]]', 'Hunger, blood sugar'],
      ['Melanotan 1 and 2', 'Tanning', 'See [[melanotan]]', 'Moles, nausea'],
      ['Retatrutide, tirzepatide, semaglutide', 'Fat loss', 'Proven. See [[glp1]]', 'Nausea, muscle loss'],
      ['PT-141 (bremelanotide)', 'Libido', 'Licensed for low desire in women', 'Nausea, blood pressure'],
      ['Epitalon, MOTS-c', 'Longevity and metabolism', 'Little human data', 'Unknown']
    ],
    points: ['The shared risk: online vials are not checked for purity, dose or sterility. See [[in-peptides]], [[forum-sourcing]].', 'Bone and growth compounds: [[forum-bone-drugs]]. Mind compounds: [[forum-nootropics]].'] },

  { id: 'forum-fraud', title: 'Fraudmaxxing and makeup', cat: 'methods',
    what: 'Ways to look better on the day without changing anything. From the forum\'s fraudmaxxing, makeup and fragrance guides.',
    head: HEAD,
    rows: [
      ['Concealer', 'Hides dark circles and spots', 'Works', 'None'],
      ['Brow pencil or gel', 'Fuller, lower-looking brows', 'Works. See [[eyebrows]]', 'None'],
      ['Bronzer and contour', 'Sharper jaw and cheekbones', 'Shadow placement does change how bone reads in photos', 'Looks fake if heavy'],
      ['Tinted moisturiser', 'Even, warmer skin', 'Works', 'None'],
      ['Shoe lifts and thicker soles', '2 to 8 cm of height', 'Works', 'Obvious if extreme'],
      ['Hair fibres (Toppik)', 'Hide thin patches', 'Works up close and in photos', 'Rain'],
      ['Fragrance', 'Raises attraction', 'People wearing a scent they like are rated more confident. "Pheromone" sprays are unproven', 'None'],
      ['Lens and angle choice', 'Photos that show your real face, or a better one', 'Close lenses distort. See [[measuring]]', 'None'],
      ['Clothes that fit', 'Wider frame, longer legs', 'See [[clothes]]', 'None']
    ] },

  { id: 'forum-neck', title: 'Neck, hyoid and posture', cat: 'methods',
    what: 'Methods from the forum\'s neck training, hyoid and posture threads.',
    head: HEAD,
    rows: [
      ['Neck training', 'Thicker neck, stronger look', 'Supported. See [[neck-training]]', 'Strain if rushed'],
      ['Raising the hyoid with tongue posture', 'Sharper jaw-neck angle', 'Pressing the tongue up lifts the floor of the mouth while held. No lasting hyoid change shown', 'None'],
      ['Chin tucks', 'Fixes forward head posture', 'Improves posture with practice', 'None'],
      ['Submental liposuction and fat-dissolving injections', 'Removes the double chin', 'Established when fat is the cause', 'Nerve injury, uneven result'],
      ['Neck lift', 'Tightens skin and muscle', 'Established, mostly in older patients', 'Scars']
    ] },

  { id: 'forum-frame-2', title: 'Framemaxxing', cat: 'methods',
    what: 'The forum\'s framemaxxing guide aims to widen the clavicles and scapulae with stretches and loading.',
    head: HEAD,
    rows: [
      ['Wide-grip dead hangs', 'Stretch and widen the clavicles and shoulder blades', 'Improves shoulder mobility. No measured bone widening in adults', 'Shoulder strain'],
      ['Reeves deadlifts and shrugs', 'Load the clavicles to widen them', 'Builds traps and grip. Bone width unmeasured', 'Back strain if heavy'],
      ['Side delt and upper back training', 'Wider shoulders', 'Supported. See [[train-frame]]', 'None'],
      ['HGH before the clavicle plate closes', 'Lengthen the collarbone', 'Untested. See [[forum-frame]]', 'See [[hgh]]']
    ] }
];

// rows added to the existing eye-area page
export const EYE_ROWS = [
  ['Upper-lid filler', 'The best fix for upper eyelid exposure. Lasts about 2 years per the forum guide', 'Used by eyelid specialists. Hyaluronic acid lasts longer in the lid than elsewhere', 'Lumps, a puffy look, vessel blockage'],
  ['Fat grafting for hooded eyes', 'Permanent hooding', 'Done by surgeons. Forum members report it', 'Lumps, partial reabsorption'],
  ['Aegyo sal filler', 'The puffy under-lash roll for a softer look', 'Small filler under the lower lashes', 'Lumps, blue tint if too shallow'],
  ['Oral minoxidil for lashes', 'Very effective for lashes and brows', 'Body-wide hair growth is a known effect', 'Water retention. See [[minoxidil]]'],
  ['Latisse (bimatoprost)', 'Longer, darker lashes', 'Licensed and works', 'Darker lid skin, browning of light irises, fat loss around the eye'],
  ['Castor oil', 'Grows lashes and brows', 'No evidence it grows hair', 'None'],
  ['Lash lift, tint, extensions', 'Instant lash upgrade', 'Cosmetic', 'Lash loss from extensions'],
  ['Brow lamination and tint', 'Fuller, set brows', 'Cosmetic', 'Irritation'],
  ['Lumify (brimonidine) drops', 'Whiter sclera for about 8 hours', 'Shrinks surface vessels. The forum guide warns not to overuse', 'Rebound redness'],
  ['Sleep, hydration, screen breaks', 'Whiter, clearer eyes', 'Supported', 'None'],
  ['Eye-colour laser (Stroma) and pigment tattoo', 'Change brown eyes to blue', 'Laser method is unproven in published trials. Corneal pigment tattooing exists', 'Glaucoma, inflammation, vision loss'],
  ['Infraorbital rim implants', 'Better under-eye support', 'See [[eye-surgery]]', 'Infection, shifting']
];
