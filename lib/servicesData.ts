// Single source of truth for services — used by the /services hub, the
// dynamic /services/[slug] pages, the homepage grid, footer and sitemap.
// Server-safe (no "use client").

export interface Feat { t: string; d: string; }
export interface Faq { q: string; a: string; }

export interface ServiceDetail {
  num: string;
  slug: string;
  name: string;   // short label
  h2: string;     // page H1 / heading
  icon: string;   // Icons.tsx key
  kw: string;     // comma-ready keywords (· separated)
  img: string;    // hero/preview image
  cardImg: string; // card thumbnail for grids
  images: string[]; // additional inline images for detail page
  intro: string;
  metaDesc: string; // meta description, max 155 characters
  body: string[];
  feat: Feat[];
  faqs: Faq[];
  /** Contextual link to the sister sofa specialist site (sofa service only). */
  specialist?: { lead: string; label: string; href: string; links: { label: string; href: string }[] };
  /** A narrower page under another service: left out of the 6-card grids (home, emirate pages). */
  sub?: boolean;
}

/** The main services, for the card grids. */
export const mainServices = () => SERVICES.filter((s) => !s.sub);

export const SERVICES: ServiceDetail[] = [
  {
    num: "01", slug: "carpet-cleaning", name: "Carpet Deep Shampoo", h2: "Carpet Deep Shampoo Cleaning Dubai & UAE",
    metaDesc: "Carpet deep shampoo cleaning at your home or office in Dubai and across the UAE. Lifts sand, dust and grime from the pile. Free quote on WhatsApp.",
    icon: "carpet", kw: "carpet deep shampoo cleaning · carpet shampooing services Dubai · professional carpet cleaning UAE",
    img: "/images/gallery/professional-carpet-cleaning-technician-dubai.webp",
    cardImg: "/images/services/carpet-deep-shampoo-cleaning-card-dubai.webp",
    images: ["/images/services/carpet-deep-cleaning-process-uae.webp", "/images/gallery/carpet-shampoo-deep-cleaning-dubai.webp"],
    intro: "Our signature carpet deep shampoo cleaning process penetrates deep into the pile to break down compacted grime, dust mites, and allergens — essential for maintaining indoor air quality in the UAE.",
    body: [
      "Our carpet deep shampoo cleaning process penetrates deep into the pile to break down compacted grime, dust mites, and allergens. This service is essential for maintaining indoor air quality in the UAE, where fine sand particles constantly settle into indoor fabrics. We lift the pile, revive fading colors, and leave your carpets feeling soft and thoroughly sanitized.",
      "Most of the water is taken out during the rinse, so the carpet is left damp, not soaked. Drying time depends on the carpet and on the AC and airflow in the room. We use eco-friendly cleaning products that are safe for children and pets.",
      "The UAE desert climate presents unique challenges for carpet care. Fine sand, carried indoors by wind and foot traffic, works its way into the base of carpet fibres where regular vacuuming cannot reach. Over time, this abrasive grit wears down individual fibres, dulling colours and weakening the weave. Our deep shampoo process uses controlled agitation at the correct temperature for your carpet type to loosen and suspend these particles before the extraction machine rinses them out.",
      "We begin every job with a thorough pre-inspection. Our technicians assess the fibre type, dye stability, existing damage, and the specific stains or problem areas you want addressed. This step determines the exact shampoo concentration, water temperature, and dwell time for your carpet. A one-size-fits-all approach risks shrinkage on wool, colour bleeding on silk blends, or incomplete cleaning on high-traffic synthetic surfaces — so we tailor the method to every carpet.",
      "Once the assessment is complete, we pre-treat high-traffic zones and visible stains with targeted solutions before the main shampoo pass. The deep shampoo is applied with rotary or oscillating machines that work the cleaning agent into every layer of the pile. After sufficient dwell time, the extraction machine rinses and vacuums at the same time, pulling out dissolved dirt along with the vast majority of moisture.",
      "After extraction, we perform a post-clean inspection under bright light to confirm stain removal and pile uniformity. If any spots need additional treatment, we address them immediately. The result is a carpet that looks refreshed, feels softer underfoot, and is free from the allergens and bacteria that accumulate between professional cleans.",
      "We serve residential and commercial clients across all seven Emirates. Whether you need a single bedroom carpet cleaned in a Dubai Marina apartment or an entire floor of office carpeting in Business Bay, our teams arrive with the same equipment and follow the same process. Send a photo on WhatsApp and we reply with a free quote.",
    ],
    feat: [
      { t: "Thorough Rinse", d: "The extraction machine rinses and vacuums at the same time, taking out dirt and most of the water." },
      { t: "At Your Place", d: "Our trained, background-checked team cleans the carpet where it lies." },
      { t: "Eco-Friendly Products", d: "Eco-friendly cleaning products that are safe for children and pets." },
      { t: "All Fibre Types", d: "Wool, synthetic, shaggy, deep pile — every carpet type handled safely." },
    ],
    faqs: [
      { q: "How long does carpet deep shampoo cleaning take?", a: "It depends on the size of the carpet and how dirty it is. Send photos on WhatsApp and we tell you how long the visit will take along with your free quote. Drying time depends on the carpet and on the AC and airflow in the room." },
      { q: "Is carpet deep shampoo cleaning safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets. Let the carpet dry fully before children and pets use the room again." },
      { q: "How often should I get my carpet professionally cleaned in Dubai?", a: "For homes in the UAE, we recommend professional deep shampoo cleaning every 3 to 6 months. High-traffic areas, homes with pets, or carpets exposed to heavy sand ingress may benefit from quarterly cleaning. Office carpets in busy environments should be cleaned every 2 to 3 months." },
      { q: "Can you clean wall-to-wall fitted carpets?", a: "Yes, we clean wall-to-wall fitted carpets on-site using our portable extraction equipment. The process is the same as for loose carpets — pre-treatment, deep shampoo, extraction, and drying — all done in your home or office without removing the carpet." },
      { q: "Do I need to move furniture before the cleaning?", a: "We recommend clearing small items from the carpeted area. Our technicians can work around larger furniture if needed, though moving it allows for a more thorough clean." },
      { q: "What is the difference between carpet shampooing and steam cleaning?", a: "Carpet shampooing uses a cleaning solution agitated into the fibres followed by extraction, which is effective for heavy soiling and stain removal. Steam cleaning (hot water extraction) uses heated water under pressure. We use a combination of both techniques depending on the carpet type and condition for the best results." },
      { q: "Is steam cleaning alone enough for a dirty carpet?", a: "For a lightly soiled carpet it can be. For a heavily soiled carpet, set-in stains, or a carpet that has not been professionally cleaned for over a year, a deep shampoo before the steam gives a much better result." },
    ],
  },
  {
    num: "02", slug: "stain-removal", name: "Stain Removal", h2: "Professional Carpet Stain Removal UAE",
    metaDesc: "Carpet stain removal in Dubai and the UAE: coffee, tea, karak, ink, grease and pet stains treated at your home or office. Free quote on WhatsApp.",
    icon: "spray", kw: "stubborn carpet stain removal UAE · carpet stain removing · coffee tea stain removal carpet",
    img: "/images/services/professional-stain-removal-service-dubai.webp",
    cardImg: "/images/services/professional-stain-removal-service-dubai.webp",
    images: ["/images/services/carpet-stain-treatment-process-dubai.webp", "/images/services/carpet-stain-removal-results-uae.webp"],
    intro: "Don't let accidental spills ruin your expensive flooring. We specialize in stubborn carpet stain removal UAE, successfully treating difficult spots such as coffee, tea, Karak, ink, grease, cosmetics, and pet messes.",
    body: [
      "Our technicians analyze the fabric type first, applying specialized, color-safe pre-treatment solutions to dissolve the stain without damaging the delicate underlying fibers. We treat each stain individually with enzyme-based and pH-neutral solutions tailored to the specific type of spill.",
      "From accidental coffee and Karak spills to ink, grease, cosmetics, and pet messes — our stubborn carpet stain removal UAE service restores your carpet to its original condition. Combined with our deep shampoo process, stains are lifted from the root, not just masked.",
      "Stain removal success depends on acting correctly from the start. Many homeowners in the UAE unknowingly set stains permanently by scrubbing with hot water or applying bleach-based household cleaners. Once a stain is heat-set or chemically altered, even professional treatment becomes difficult. Our advice: blot the spill immediately with a clean white cloth — never rub — and call us as soon as possible. Fresh stains have the highest removal rate.",
      "Different stain types require different chemistry. Tannin-based stains from coffee, tea, and Karak respond to oxidizing agents. Protein-based stains from food, blood, or pet accidents need enzyme solutions that break down organic matter. Oil and grease stains require solvent-based pre-sprays. Ink and dye stains often need reducing agents applied carefully to avoid spreading. Our technicians carry a full range of treatment solutions and select the right one based on the stain composition and carpet fibre.",
      "For older, set-in stains that have been present for weeks or months, we use a multi-step process: initial pre-spray to soften and re-activate the stain, followed by agitation, dwell time, and extraction. Stubborn marks may require a second treatment cycle. We are honest about outcomes — some very old or previously treated stains may lighten significantly but not disappear completely. We will tell you what to expect before we begin.",
      "Our stain removal service is available as a standalone treatment or combined with our full carpet deep shampoo cleaning for a complete refresh. Combining both services is the most cost-effective approach when your carpet has multiple stained areas alongside general soiling.",
    ],
    feat: [
      { t: "Fabric-First Analysis", d: "Technicians assess your carpet's fibre type before choosing the treatment." },
      { t: "Color-Safe Solutions", d: "Pre-treatment dissolves stains without damaging delicate underlying fibers." },
      { t: "All Stain Types", d: "Coffee, Karak, ink, grease, cosmetics, pet messes and more." },
      { t: "Root-Level Removal", d: "Stains lifted from the base of the fibre, not just surface-masked." },
    ],
    faqs: [
      { q: "Can you remove old, set-in carpet stains?", a: "In most cases, yes. Old stains that have been present for weeks or months can be significantly reduced or fully removed using our multi-step treatment process. However, some very old stains or those previously treated with household chemicals may lighten but not disappear entirely. We assess each stain before starting and give you an honest expectation." },
      { q: "What types of carpet stains can you treat?", a: "We treat all common stain types found in UAE homes: coffee, tea, Karak chai, red wine, ink, grease, cosmetics, food spills, blood, pet urine, pet vomit, henna, paint, and mud. Each stain type requires a different treatment approach, which our technicians select based on the stain composition." },
      { q: "Will stain removal damage my carpet's colour?", a: "No. We use colour-safe, pH-neutral solutions and always test on a small hidden area first. Our technicians are trained to match the treatment to your carpet's dye type, whether it is a synthetic dye, vegetable dye, or natural colour. We never use bleach on carpets." },
      { q: "How much does carpet stain removal cost?", a: "It depends on the number of stains, their size and the type of carpet fibre. Send a photo on WhatsApp and we reply with a free quote. Where there are many stains, treating them together with a full carpet deep shampoo often gives the best result." },
      { q: "Should I try to clean a stain myself before calling you?", a: "We recommend blotting the spill immediately with a clean white cloth to absorb as much liquid as possible. Do not rub or scrub, as this pushes the stain deeper. Avoid using household bleach, vinegar, or hot water on the stain, as these can set it permanently. Call us as soon as possible — fresh stains have the highest success rate." },
      { q: "What should I do in the first few minutes after a spill?", a: "Blot it straight away with a clean white cloth, working from the outside of the stain inwards so it does not spread. Use cold water only, and do not rub or scrub: hot water and rubbing push many stains deeper and can set them for good." },
      { q: "Should I use a store-bought carpet stain remover?", a: "Be careful. Many shop products contain bleaching agents or strong chemicals that can fade carpet dyes or damage the fibres, which makes a professional clean harder afterwards. For a fresh spill, cold-water blotting is safer. For a set-in stain, send us a photo on WhatsApp first." },
      { q: "Which carpet stains are hardest to remove?", a: "Karak and coffee (tannins plus milk and sugar), red wine, henna, turmeric and ink are the toughest, along with any stain that was already treated with bleach or a harsh cleaner. Old pet stains also leave crystals in the backing that keep smelling until they are treated." },
    ],
  },
  {
    num: "03", slug: "odor-removal", name: "Odor Removal", h2: "Deep Carpet Odor Removing Services Dubai",
    metaDesc: "Carpet odour removal in Dubai: musty, damp, pet and food smells treated at the source, at your home or office. Eco-friendly products. Free quote.",
    icon: "wind", kw: "carpet odor removing · carpet smell removal Dubai · musty carpet cleaning UAE",
    img: "/images/services/carpet-odor-removal-service-dubai.webp",
    cardImg: "/images/services/carpet-odor-removal-service-dubai.webp",
    images: ["/images/services/carpet-odor-removal-treatment-dubai.webp", "/images/services/carpet-odor-removal-cleaning-uae.webp"],
    intro: "High indoor humidity combined with continuous AC usage can trap sour, musty smells inside your floor coverings. Our targeted carpet odor removing service neutralizes odor-causing bacteria at a molecular level.",
    body: [
      "Our carpet odor removing service does not just mask unpleasant scents with artificial perfumes. We use advanced antimicrobial and enzyme-based formulas that neutralize odor-causing bacteria at a molecular level, completely eliminating pet odors and staleness.",
      "In the UAE climate, high indoor humidity combined with continuous AC usage creates the perfect conditions for trapped odors. Closed-environment living — where windows rarely open due to heat — means that smells from cooking, pets, and daily life accumulate in soft furnishings faster than in temperate climates. Our process treats the root cause, not the symptom, leaving your carpets genuinely fresh and clean-smelling.",
      "Pet odors are among the most persistent carpet problems we encounter in Dubai homes. Dog and cat urine penetrates through the carpet pile into the backing and sometimes into the underpad or subfloor beneath. Surface cleaning removes the visible stain but leaves the odor source untouched. Our treatment uses enzyme-based solutions that break down uric acid crystals — the actual source of the persistent smell — rather than covering them with fragrance.",
      "Musty and mildew odors are common in UAE apartments where carpets are laid over concrete in buildings with high ambient humidity. When AC condensation or minor water leaks introduce moisture beneath the carpet, bacterial growth produces that characteristic sour smell. We treat these cases with antimicrobial solutions applied to the carpet base, combined with thorough extraction to remove as much moisture as possible. In severe cases, we may recommend lifting the carpet to treat the underside directly.",
      "Smoke odor, cooking smells, and general staleness respond well to our deep shampoo and extraction process combined with a final antimicrobial rinse. The extraction removes the particles carrying the odor, while the antimicrobial treatment prevents bacterial regrowth. After treatment, carpets smell clean — not perfumed, not chemically treated — just genuinely clean.",
      "We recommend combining odor removal with our deep shampoo cleaning service for the most complete result. Odor-causing bacteria are embedded in the same grime and organic matter that our deep cleaning process removes. Treating both together is more effective and more economical than addressing them separately.",
    ],
    feat: [
      { t: "Molecular Neutralization", d: "Enzyme-based formulas destroy odor-causing bacteria at the source." },
      { t: "No Artificial Masking", d: "We eliminate odors, not cover them with perfume." },
      { t: "Pet Odor Specialist", d: "Completely removes pet urine and animal odors from carpet fibres." },
      { t: "Anti-Microbial Treatment", d: "Prevents odor bacteria from returning after cleaning." },
    ],
    faqs: [
      { q: "Can you remove pet urine smell from carpet?", a: "Yes. Pet urine odor is caused by uric acid crystals that remain in the carpet fibre and backing even after the visible stain is cleaned. Our enzyme-based treatment breaks down these crystals at a molecular level, eliminating the odor permanently rather than masking it with fragrance." },
      { q: "Why does my carpet smell worse after I clean it myself?", a: "This commonly happens when too much water is used without proper extraction. The moisture reactivates bacteria and organic matter trapped in the carpet backing, producing a strong musty smell. It can also occur when cleaning solutions are not fully rinsed out. Our extraction machines take out the moisture that causes this problem." },
      { q: "How long does carpet odor removal take?", a: "It depends on the size of the area and how strong the smell is; severe pet or mildew odours can need more than one treatment. Send photos on WhatsApp and we tell you what to expect along with your free quote. Drying time depends on the carpet and on the AC and airflow in the room." },
      { q: "Is the odor removal treatment safe for my family?", a: "Yes. We use eco-friendly products that are safe for children and pets. Let the carpet dry fully before they use the room again." },
      { q: "Will the smell come back after treatment?", a: "If the source of the odor is fully treated, no. Our enzyme solutions break down the organic matter causing the smell, and our antimicrobial treatment prevents bacterial regrowth. However, if the source is ongoing — such as a pet that continues to urinate on the carpet — the odor will return and the area will need retreatment." },
    ],
  },
  {
    num: "04", slug: "rug-cleaning", name: "Rug Cleaning", h2: "Rug Cleaning Dubai — Wool, Shaggy, Silk & Synthetic Rugs",
    metaDesc: "Rug cleaning in Dubai, Sharjah and Ajman for wool, shaggy, silk and synthetic rugs, with a method chosen for each fibre. Free quote on WhatsApp.",
    icon: "rug", kw: "rug cleaning Dubai · wool rug cleaning · shaggy rug cleaning UAE · rug cleaning Sharjah",
    img: "/images/services/specialized-rug-care-service-dubai.webp",
    cardImg: "/images/services/specialized-rug-care-service-dubai.webp",
    images: ["/images/gallery/professional-carpet-cleaning-team-dubai.webp", "/images/gallery/carpet-steam-extraction-cleaning-uae.webp"],
    intro: "Different weaves require precise care. We are fully equipped to handle a wide range of specialized fabrics and rug styles safely — from antique Persian to modern synthetic.",
    body: [
      "Persian and Oriental Rugs: Antique and handmade treasures require a low-moisture, pH-neutral hand wash approach to prevent delicate vegetable dyes from bleeding. We inspect the fringe, selvedge edges, and backing for any existing damage before cleaning. Hand-knotted rugs are cleaned flat, never folded or agitated aggressively, to protect the weave structure and preserve the rug's value.",
      "Wool Carpets: Natural wool fibers naturally trap oils and moisture, and they are sensitive to both temperature and pH. We use low-temperature extraction combined with wool-safe, pH-neutral cleaning agents to prevent shrinkage, felting, or fiber distortion. Wool requires careful drying — too much heat causes permanent damage, so we control airflow and temperature throughout the process.",
      "Shaggy and Deep Pile Rugs: Long fibers hold onto incredible amounts of hidden sand, dust, and pet hair that regular vacuuming leaves behind. Our deep agitation process uses specialized tools that reach the absolute base of the rug, pulling debris out from beneath the long pile without tangling or damaging the fibers. These rugs often look dramatically different after cleaning because of how much hidden dirt they accumulate.",
      "Synthetic Carpets (Nylon and Polyester): Commonly found in UAE offices, hotel rooms, and modern apartments, these resilient fibers handle more aggressive cleaning methods well. We use high-pressure deep shampoo extraction at higher temperatures than we would for natural fibres, achieving maximum stain and soil removal. Synthetic carpets usually dry faster than natural fibres.",
      "Silk and Silk-Blend Rugs: Silk is the most delicate fibre we work with. It requires very low moisture, cold water, and extremely gentle agitation. We clean silk rugs by hand using silk-safe solutions and let them dry flat. Colour testing is mandatory before any cleaning begins on silk, as some dyes are more reactive than others.",
      "Regardless of the rug type, every job begins with a detailed inspection and fibre identification. We photograph existing damage, test dye fastness on a hidden area, and discuss the cleaning plan with you before we start. This transparency ensures you know exactly what to expect and that your rug receives the correct treatment for its specific material.",
    ],
    feat: [
      { t: "Persian & Oriental", d: "Low-moisture, pH-neutral hand wash protects vegetable dyes from bleeding." },
      { t: "Wool Carpets", d: "Low-temperature extraction prevents shrinkage or fiber distortion." },
      { t: "Shaggy & Deep Pile", d: "Deep agitation pulls sand and pet hair from the base of the rug." },
      { t: "Synthetic (Nylon/Poly)", d: "High-pressure deep shampoo extraction for maximum stain removal." },
    ],
    specialist: {
      lead: "Have a Persian, Kashan, Tabriz or other hand-knotted rug? Handmade rugs with natural dyes get their own careful process.",
      label: "Persian rug cleaning",
      href: "/services/persian-rug-cleaning-dubai",
      links: [],
    },
    faqs: [
      { q: "How much does rug cleaning cost in Dubai?", a: "It depends on the rug's size, its material (wool, silk, Persian or synthetic) and how soiled or stained it is. Send a photo and the rough size on WhatsApp and we reply with a free quote for that rug." },
      { q: "How do you clean a shaggy rug without damaging the pile?", a: "We use specialized tools designed for deep pile that reach the base of the rug without tangling the long fibres. The process involves careful agitation from the base up, loosening trapped sand and dirt, followed by extraction. The result is usually dramatic because shaggy rugs hide a surprising amount of debris." },
      { q: "Do you clean rugs at my home?", a: "Yes. Our team cleans rugs at your home or office, so you do not need to take them anywhere. We check the fibre and colours first and choose the method to suit the rug." },
      { q: "How long does rug cleaning take?", a: "It depends on the size, fibre and condition of the rug. Send photos on WhatsApp and we tell you how long the visit will take along with your free quote. Thick wool rugs take longer to dry than thin synthetic ones." },
      { q: "Can you repair rug fringe or edges during cleaning?", a: "Minor fringe combing and straightening is included with every rug cleaning. For significant fringe damage, reweaving, or edge repair, we can recommend specialized rug repair services. We document any existing damage before cleaning so you have a clear record." },
    ],
  },
  {
    num: "05", slug: "persian-rug-cleaning-dubai", sub: true, name: "Persian Rug Cleaning", h2: "Persian Carpet Cleaning Dubai — Handmade & Silk Rugs",
    metaDesc: "Persian and handmade carpet cleaning at your home in Dubai, Sharjah and Ajman: dye test, gentle low-moisture wash, fringe care. Free WhatsApp quote.",
    icon: "rug", kw: "persian carpet cleaning dubai · persian rug cleaning · handmade carpet cleaning dubai · silk carpet cleaning dubai",
    img: "/media/rug-shampoo-lather-dubai.jpg",
    cardImg: "/media/rug-shampoo-lather-dubai.jpg",
    images: ["/media/rug-shampoo-lather-dubai.jpg"],
    intro: "Persian, Kashan, Tabriz, Isfahan, Kashmir and other hand-knotted carpets, cleaned at your home in Dubai, Sharjah and Ajman. We test the dyes first, use a gentle low-moisture wash and look after the fringe, so the colours and the weave stay as they should.",
    body: [
      "A Persian carpet is not cleaned like a fitted carpet. It is knotted by hand from wool or silk on a cotton foundation, and many are coloured with natural dyes. Too much water makes those dyes run, turns light areas brown as the cotton wicks dirty water up, and can shrink the rug unevenly. Strong, alkaline cleaners strip the natural lanolin from wool and leave it dry and brittle. That is why we use a slower, low-moisture method with wool-safe products.",
      "How to tell if your rug is handmade: turn a corner over. On a hand-knotted rug the pattern on the back mirrors the front and you can see each knot. The fringe is the end of the warp threads running through the rug, not a strip sewn on afterwards. Small irregularities in the pattern are normal. Machine-made rugs usually have a glued or mesh backing and a sewn-on fringe — they can take a stronger clean.",
      "Every Persian rug job starts with a check. We look at the fibre, the fringe and the edges, note any existing wear or old damage, and test the dyes on a hidden corner with a damp white cloth. If a colour runs, we change the method before the rug gets wet.",
      "Then we vacuum both sides of the rug, because sand and grit trapped at the base act like sandpaper on the fibres every time someone walks on it. The rug is cleaned with a wool-safe solution and gentle hand work on delicate areas, rinsed and extracted so the dirt comes out instead of soaking into the foundation. The fringe is washed and combed straight, and the rug is left to dry flat with good airflow before furniture goes back on it.",
      "Silk and silk-look rugs need even more care. Real silk is cleaned with very little water and no rubbing. Viscose (often sold as art silk or bamboo silk) loses its shine and can turn brown or yellow if it gets too wet, so we check which one you have before we start.",
      "Common problems we see on Persian rugs in UAE homes: fine sand packed into the base, faded patches near windows, dry fibres from constant AC, karak and coffee spills, and pet accidents that soak through to the foundation. Rotating the rug every six months, vacuuming without a beater bar, using a rug pad and blotting spills straight away all help it last for generations.",
      "We clean Persian and handmade rugs at homes and villas across Dubai — Jumeirah, Al Barsha, Arabian Ranches, Mirdif, Marina apartments — and in Sharjah (Al Majaz, Al Khan, Muwaileh, Al Nahda) and Ajman. Send a photo of the rug, a photo of the back corner and the rough size on WhatsApp for a free quote.",
    ],
    feat: [
      { t: "Dye Test First", d: "Colours are tested on a hidden corner before the rug gets wet." },
      { t: "Low-Moisture Wash", d: "Wool-safe products and gentle hand work protect natural dyes." },
      { t: "Fringe Care", d: "The fringe is washed and combed straight, not left grey." },
      { t: "At Your Home", d: "Our trained, background-checked team cleans the rug on site." },
    ],
    faqs: [
      { q: "How much does Persian carpet cleaning cost in Dubai?", a: "It depends on the rug's size, whether it is wool or silk, and how dirty or stained it is. Send a photo of the rug, a photo of the back corner and the rough size on WhatsApp, and we reply with a free quote." },
      { q: "Can you clean antique Persian rugs safely?", a: "Yes. We use a low-moisture, pH-neutral hand wash technique specifically designed for handmade rugs with vegetable dyes. We inspect the fringe, selvedge, and backing for existing damage before cleaning, and we test dye fastness on a hidden area before applying any solution. Our process is gentle enough for antique pieces." },
      { q: "Do you clean silk Persian rugs?", a: "Yes, with very little water and no rubbing, after a dye test. If the rug is viscose (art silk) rather than real silk we use an even gentler method, because viscose can turn brown when it gets too wet." },
      { q: "How do I know if my rug is handmade or machine-made?", a: "Turn a corner over. A hand-knotted rug shows the same pattern on the back as on the front, with each knot visible, and the fringe is part of the rug's warp threads. A machine-made rug usually has a glued or mesh backing and a fringe sewn on afterwards." },
      { q: "Can I steam clean a Persian rug at home?", a: "No. Steam uses too much water and heat for handmade rugs with natural dyes: wool can felt (mat together for good) and the dyes can bleed. Persian and Oriental rugs need a low-moisture, pH-neutral hand clean after a dye test on a hidden corner." },
      { q: "How often should a Persian rug be professionally cleaned?", a: "Every 12 to 24 months for a rug in daily use; a decorative rug that is rarely walked on can go longer. When the colours look dull or the pile feels packed down, dirt has built up in the fibres and it is time for a clean." },
      { q: "What should I do if I spill something on a handmade rug?", a: "Blot it at once with a clean white cloth. Do not pour water on it, do not use any cleaning product and do not scrub. Then send us a photo on WhatsApp so we can tell you the safest next step." },
      { q: "Do you clean Persian rugs in Sharjah and Ajman?", a: "Yes. We clean Persian and handmade rugs at homes in Sharjah — Al Majaz, Al Khan, Muwaileh, Al Nahda and other areas — and across Ajman, as well as in Dubai and Abu Dhabi." },
    ],
  },
  {
    num: "06", slug: "commercial-carpet-cleaning", name: "Commercial Cleaning", h2: "Commercial & Office Carpet Cleaning UAE",
    metaDesc: "Office and commercial carpet cleaning across the UAE: offices, shops, clinics and hotels, cleaned at times that suit your business. Free quote.",
    icon: "office", kw: "office carpet cleaning service UAE · commercial carpet cleaning · residential and commercial carpet cleaning",
    img: "/images/gallery/commercial-carpet-cleaning-technician-uae.webp",
    cardImg: "/images/carpet/commercial-office-carpet-cleaning-uae.webp",
    images: ["/images/gallery/industrial-carpet-cleaning-machine-dubai.webp", "/images/gallery/carpet-steam-extraction-cleaning-uae.webp"],
    intro: "Designed for high-traffic environments including corporate offices, hotel corridors, retail showrooms, clinics, and nurseries. We agree the visit time with you so the cleaning fits around your working day.",
    body: [
      "Commercial carpets face a level of wear that residential carpets simply do not experience. Hundreds of shoes crossing the same paths daily grind sand and grit into the fibre base, creating visible traffic lanes and accelerating carpet aging. Our commercial carpet cleaning service is designed to reverse this damage and extend the useful life of your office or commercial carpeting.",
      "We understand that business cannot stop for carpet cleaning. We agree the visit time with you, and large offices that need to stay partly open can be cleaned zone by zone.",
      "Office buildings, hotels, and retail spaces in the UAE deal with unique challenges. Fine desert sand tracked in by visitors is highly abrasive and accumulates rapidly in entryway carpets. Air conditioning systems circulate dust that settles into carpet fibres. Coffee and food spills in break rooms and meeting areas create stain patterns. We address all of these with a combination of pre-treatment, deep shampoo extraction, and targeted spot treatment.",
      "Regular cleaning matters more for offices than for homes. Waiting until carpets look visibly dirty lets the grit cause fibre damage that cannot be reversed, so busy offices are best cleaned on a regular schedule that matches their foot traffic.",
      "We serve a wide range of commercial environments across all seven Emirates: corporate offices and co-working spaces, hotel lobbies and guest room corridors, retail showrooms and boutiques, medical clinics and dental offices, nurseries and daycare centres, gyms and fitness studios, restaurants and cafes. Each environment has specific cleaning requirements, and our technicians adjust the process accordingly.",
      "Send photos of the area and the rough size on WhatsApp and we reply with a free quote.",
    ],
    feat: [
      { t: "Fits Your Day", d: "We agree the visit time with you so the cleaning fits around work." },
      { t: "All Property Types", d: "Offices, hotels, clinics, retail showrooms, nurseries, villas." },
      { t: "Residential Care", d: "Safe and hygienic cleaning for homes with children and pets." },
      { t: "Nationwide Coverage", d: "Available across all seven Emirates of the UAE." },
    ],
    faqs: [
      { q: "When can you clean our office carpets?", a: "We agree the visit time with you so the cleaning fits around your working day. Tell us your office hours and which areas matter most when you ask for a quote." },
      { q: "How often should office carpets be professionally cleaned?", a: "For most offices, we recommend professional deep cleaning every 2 to 3 months. High-traffic areas like lobbies, corridors, and meeting rooms may need monthly cleaning. We can set up a regular maintenance schedule based on your specific foot traffic and carpet condition." },
      { q: "Can we book regular office carpet cleaning?", a: "Yes. Tell us how often you would like the carpets cleaned and we arrange the visits with you. As a guide, reception areas need cleaning more often than quiet private offices." },
      { q: "Can you clean carpets in a busy office without disrupting work?", a: "Yes. For large offices that cannot shut down entirely, we offer zone-by-zone cleaning. We clean one section at a time while the rest of the office remains in use." },
      { q: "What commercial spaces do you service?", a: "We serve corporate offices, co-working spaces, hotel lobbies and corridors, retail showrooms, medical clinics, dental offices, nurseries, gyms, fitness studios, restaurants, and cafes across all seven UAE Emirates. Each environment receives a cleaning approach tailored to its specific carpet type and usage pattern." },
      { q: "Which office areas need professional cleaning most often?", a: "Plan by foot traffic, not by how the carpet looks: reception and lobby areas about monthly, busy corridors and meeting rooms every two months, general office areas every three months, and quiet private offices every six months. Daily vacuuming should carry on in between." },
    ],
  },
  {
    num: "07", slug: "sofa-upholstery-cleaning", name: "Sofa & Upholstery", h2: "Sofa & Upholstery Cleaning Dubai",
    metaDesc: "Sofa and upholstery cleaning in Dubai and the UAE: fabric sofas, armchairs, majlis seating and dining chairs cleaned at your home. Free quote.",
    icon: "sofa", kw: "sofa cleaning Dubai · upholstery cleaning UAE · furniture deep cleaning",
    img: "/images/services/sofa-upholstery-cleaning-service-dubai.webp",
    cardImg: "/images/services/sofa-upholstery-cleaning-service-dubai.webp",
    images: ["/images/gallery/clean-carpet-after-professional-cleaning-dubai.webp", "/images/gallery/deep-carpet-cleaning-process-uae.webp"],
    intro: "Gentle yet effective deep cleaning for sofas, armchairs, majlis seating, cushions and dining chairs — removing stains, dust and odors for a fresh, sanitized living space.",
    body: [
      "We use fabric-specific methods: low-moisture extraction for delicate upholstery, steam sanitization for synthetic fabrics, and conditioning treatment for leather. Every job removes body oils, food spills, dust and the allergens that build up in soft furnishings over months of daily use.",
      "Sofa and upholstery cleaning is available on-site at your home or office, and same-day slots are often available. Combined with our carpet cleaning, it is a full home refresh that covers every soft surface in your living space.",
      "UAE homes and offices present specific challenges for upholstery. Air conditioning runs continuously, circulating dust that settles into fabric pores. Body oils and sweat from warm temperatures transfer to sofa arms and headrests. Food and drink spills — especially coffee, tea, and Karak — are daily occurrences. Without regular professional cleaning, these substances build up layer by layer, eventually changing the colour and texture of the fabric.",
      "Majlis seating is a significant part of Emirati and Gulf culture, and we treat these pieces with particular care. Traditional majlis cushions are often large, densely stuffed, and upholstered in decorative fabrics that require gentle handling. We clean majlis seating on-site, applying low-moisture methods that protect embroidery, patterns, and fabric integrity while thoroughly removing the dust and body oils that accumulate from regular use.",
      "Leather sofas require a completely different approach from fabric upholstery. We clean leather with pH-balanced leather cleaning solutions that remove dirt and body oils without stripping the protective finish. After cleaning, we apply a leather conditioning treatment that restores moisture and flexibility, preventing the cracking and drying that is common in the UAE's air-conditioned indoor environments.",
      "Our upholstery cleaning process begins with a thorough vacuum to remove loose dust, crumbs, and debris from cushions, crevices, and seams. We then pre-treat any visible stains, apply the appropriate cleaning method for the fabric type, extract moisture and dissolved soil, and finish with a final inspection. Drying time depends on the fabric and on the AC and airflow in the room.",
    ],
    feat: [
      { t: "Fabric & Leather Safe", d: "Tailored method for every material — no shrinkage or fading." },
      { t: "Stain & Odor Removal", d: "Lifts food, drink, body-oil and pet marks at the source." },
      { t: "Deep Sanitization", d: "Removes dust mites and bacteria from cushions and seams." },
      { t: "On-Site, Same-Day", d: "We clean in place — ready to use within hours." },
    ],
    specialist: {
      lead: "Booking a sofa clean on its own? Our sofa team has a dedicated site with before-and-after photos, short videos and a guide for each sofa type.",
      label: "Sofa shampooing & cleaning in Dubai",
      href: "https://sofashampooingdubai.com/",
      links: [
        { label: "Leather sofa cleaning", href: "https://sofashampooingdubai.com/leather-sofa-cleaning" },
        { label: "Sofa steam cleaning", href: "https://sofashampooingdubai.com/sofa-steam-cleaning" },
      ],
    },
    faqs: [
      { q: "How long does sofa cleaning take?", a: "It depends on the size of the set, the fabric and how dirty it is. Send photos on WhatsApp and we tell you how long the visit will take along with your free quote. Drying time depends on the fabric and on the AC and airflow in the room." },
      { q: "Can you clean leather sofas?", a: "Yes. We use pH-balanced leather cleaning solutions that remove dirt and body oils without damaging the protective finish. After cleaning, we apply a conditioning treatment that restores moisture and prevents the cracking and drying that commonly occurs in air-conditioned environments." },
      { q: "Do you clean majlis seating?", a: "Yes. We have extensive experience cleaning traditional majlis cushions and seating. We use low-moisture methods that protect decorative fabrics, embroidery, and patterns while thoroughly removing dust and body oils. All majlis cleaning is done on-site." },
      { q: "Is sofa cleaning safe for my pets and children?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets. Let the sofa dry fully before they sit on it again." },
      { q: "Can you remove pet hair from sofas?", a: "Yes. Our pre-cleaning vacuum process uses upholstery-specific attachments that extract pet hair from fabric pores, crevices, and seams. This is followed by the deep cleaning process which removes any remaining hair along with dander and allergens." },
      { q: "How should a velvet sofa be cleaned?", a: "Velvet needs a low-moisture clean and brushing in the direction of the pile, so it keeps its sheen and the pile is not crushed. We test a hidden area first and use gentle products." },
      { q: "How often should a sofa be professionally cleaned?", a: "About once a year for a small household without pets. With children or pets, every six months is better, because spills, hair and body oils build up faster. Weekly vacuuming with an upholstery tool helps in between." },
    ],
  },
];

export function getService(slug: string): ServiceDetail | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
