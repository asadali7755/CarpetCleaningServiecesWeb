// Single source of truth for emirate coverage — used by /locations hub,
// /locations/[slug] pages, homepage coverage strip and sitemap.

export interface Faq { q: string; a: string }

export interface Location {
  slug: string;
  name: string;
  ar: string;
  image: string;
  h1: string;
  intro: string;
  metaDesc: string; // meta description, max 155 characters
  body: string[];
  areas: string[];
  cityCount: number;
  faqs: Faq[];
  // Link text used when other pages link here. Default: "Carpet Cleaning {name}".
  // Dubai uses its own so "carpet cleaning dubai" stays with the home page.
  anchor?: string;
  // Extra internal links shown at the top of the page body.
  seeAlso?: { before: string; label: string; href: string }[];
}

export function locationAnchor(l: Location): string {
  return l.anchor ?? `Carpet Cleaning ${l.name}`;
}

export const LOCATIONS: Location[] = [
  {
    slug: "dubai", name: "Dubai", ar: "دبي", image: "/emirates/dubai.webp",
    metaDesc: "Carpet and rug cleaning at homes, villas and offices across Dubai: Marina, JLT, Jumeirah, Business Bay, Deira and more. Free quote on WhatsApp.",
    h1: "Dubai Areas We Cover — Marina, JLT, Jumeirah, Deira & More",
    anchor: "Dubai Areas We Cover",
    seeAlso: [
      { before: "For an overview of the service, see", label: "carpet cleaning in Dubai", href: "/" },
      { before: "Want your carpets washed at home? See", label: "carpet washing in Dubai", href: "/services/carpet-cleaning" },
      { before: "Choosing a carpet cleaner? Read", label: "how to choose a carpet cleaning company", href: "/guides/how-to-choose-carpet-cleaning-company-dubai" },
      { before: "For Persian, wool and silk rugs, see", label: "rug cleaning in Dubai", href: "/services/rug-cleaning" },
      { before: "In a Marina or JBR tower? See", label: "carpet cleaning in Dubai Marina", href: "/locations/dubai/dubai-marina" },
      { before: "Near the Sharjah border? See", label: "carpet cleaning in Al Qusais", href: "/locations/dubai/al-qusais" },
      { before: "In Karama or Mankhool? See", label: "carpet cleaning in Bur Dubai", href: "/locations/dubai/bur-dubai" },
      { before: "In a Downtown tower? See", label: "carpet cleaning in Downtown Dubai", href: "/locations/dubai/downtown-dubai" },
      { before: "Villa near Mall of the Emirates? See", label: "carpet cleaning in Al Barsha", href: "/locations/dubai/al-barsha" },
      { before: "Family villa in Mirdif? See", label: "carpet cleaning in Mirdif", href: "/locations/dubai/mirdif" },
    ],
    intro: "Our trained, background-checked team cleans carpets and rugs at homes, villas and offices in every part of Dubai, from Marina and JLT towers to Jumeirah villas, Business Bay offices and Deira apartments. Here is what each area usually needs.",
    body: [
      "Each part of Dubai brings its own carpet problems: closed windows and cooking smells in Marina and JLT towers, large rugs and majlis seating in Jumeirah and Al Barsha villas, heavy foot traffic in Business Bay offices, and sand and dust from building sites near Deira and Al Qusais. We plan each visit around the area and the home, and we use eco-friendly products that are safe for children and pets.",
      "Newer communities such as JVC, Motor City, Silicon Oasis and The Springs have many family villas and townhouses, with fitted carpet in the bedrooms and rugs in the living room. Children and pets mean more spills and more dust, so we treat stains first and then deep shampoo the whole carpet.",
      "Dubai Marina and JBR tower apartments present specific carpet cleaning challenges. High-rise buildings mean carpets are rarely exposed to fresh air, trapping cooking odors and dust in the fibres over time. Compact apartment layouts mean furniture sits on carpets continuously, creating compression marks and hidden soiling underneath. Our technicians are experienced with tower apartment logistics — we bring all equipment in portable units and work efficiently in smaller spaces.",
      "Jumeirah, Al Barsha, and Arabian Ranches villas often have large statement rugs, wall-to-wall fitted carpets, and extensive majlis seating areas. Villa cleaning typically requires longer appointments and more equipment. We plan villa visits so every room gets proper attention, and Persian or handmade rugs are checked first and cleaned with a method that suits their fibre.",
      "Business Bay, DIFC, and Downtown Dubai offices are among the busiest commercial spaces in the UAE. High foot traffic, daily sand ingress, and regular coffee and food spills mean office carpets degrade faster than residential ones. We agree the visit time with each office so the cleaning fits around the working day.",
      "Deira, Bur Dubai, and Al Qusais residential areas have a high concentration of apartments with wall-to-wall fitted carpets. These carpets accumulate sand and dust rapidly due to proximity to construction zones and main roads. Our deep shampoo extraction process is particularly effective for fitted carpets that cannot be removed for cleaning — we clean them in place and extract the dirty water with our machines.",
      "For any Dubai job, send a photo and the rough size of the carpet on WhatsApp and we reply with a free quote. Our trained, background-checked team brings the cleaning equipment to your home or office.",
    ],
    areas: ["Dubai Marina", "Downtown Dubai", "Jumeirah", "Business Bay", "Deira", "Al Barsha", "JBR", "Palm Jumeirah", "Arabian Ranches", "Al Qusais", "Bur Dubai", "DIFC", "Motor City", "Silicon Oasis", "JVC", "Springs"],
    cityCount: 16,
    faqs: [
      { q: "Which Dubai areas do you cover?", a: "All of Dubai, including Marina, JLT, Downtown, Jumeirah, Business Bay, Deira, Al Barsha, JVC, Motor City and Silicon Oasis. Our team comes to your home or office and cleans on site." },
      { q: "Do you offer carpet cleaning for Dubai Marina apartments?", a: "Yes. Our technicians bring all equipment in portable units designed for high-rise buildings. We work efficiently in compact apartment spaces and handle building access logistics including parking and elevator coordination." },
      { q: "Is same-day carpet cleaning available in Dubai?", a: "Same-day slots are often available across Dubai. Message us on WhatsApp in the morning with a photo of the carpet and we tell you the first free time. For a large villa or office, booking a day ahead gives you more choice of times." },
      { q: "Do you clean office carpets in Business Bay and DIFC?", a: "Yes. We clean office carpets in Business Bay, DIFC, Downtown and other Dubai business districts, and agree the visit time with you so the work fits around office hours." },
      { q: "Can you clean Persian rugs in Jumeirah villas?", a: "Yes. We clean Persian and Oriental rugs in Jumeirah, Arabian Ranches and other villa communities. Each rug is checked first, its colours are tested, and it is cleaned with a gentle method that suits the fibre." },
    ],
  },
  {
    slug: "sharjah", name: "Sharjah", ar: "الشارقة", image: "/emirates/sharjah.webp",
    metaDesc: "Carpet cleaning in Sharjah at your home or office: carpet shampoo, rugs and Persian carpets in Al Nahda, Al Taawun, Al Majaz, Muwaileh. Free WhatsApp quote.",
    h1: "Carpet Cleaning Sharjah — Homes, Villas & Offices",
    seeAlso: [
      { before: "For Persian and handmade rugs, see", label: "Persian carpet cleaning", href: "/services/persian-rug-cleaning-dubai" },
      { before: "For coffee, karak and pet stains, see", label: "carpet stain removal", href: "/services/stain-removal" },
      { before: "In an Al Nahda tower? See", label: "carpet cleaning in Al Nahda", href: "/locations/sharjah/al-nahda" },
      { before: "Near University City? See", label: "carpet cleaning in Muwaileh", href: "/locations/sharjah/muwaileh" },
      { before: "On Al Taawun Street or in Al Khan? See", label: "carpet cleaning in Al Taawun", href: "/locations/sharjah/al-taawun" },
      { before: "By Khalid Lagoon? See", label: "carpet cleaning in Al Majaz", href: "/locations/sharjah/al-majaz" },
    ],
    intro: "Carpet cleaning in Sharjah — fitted carpets, rugs, Persian carpets and majlis carpets — done at your home or office. Our trained, background-checked team covers Al Nahda, Al Taawun, Al Khan, Al Majaz, Al Qasimia, Muwaileh and the rest of Sharjah, with eco-friendly products that are safe for children and pets. Same-day slots are often available.",
    body: [
      "Looking for carpet cleaning in Sharjah? Send a photo and the rough size of the carpet on WhatsApp and we reply with a free quote and the first free time. Our team comes to you with the machines and cleans everything on site: fitted carpets, rugs, majlis carpets and office carpet tiles.",
      "Sharjah homes see a lot of fine sand from the desert and dust from main roads like Al Wahda Street and Al Ittihad Road, while the coast adds humidity. With the AC running most of the year, that mix settles deep into the carpet pile. A vacuum lifts the surface dust; a deep shampoo and extraction takes out what is packed into the fibres, together with stains and stale smells.",
      "Rug cleaning in Sharjah is the other job we are asked for most. Living-room rugs collect sand in their base that cuts the fibres every time someone walks on them, and food and karak spills soak in. We vacuum both sides of the rug, test the colours, then clean it with a method that suits the fibre — wool, viscose, machine-made or a handmade Persian.",
      "Al Nahda, Al Taawun and Al Khan are busy residential areas full of apartments and family flats close to the Dubai border. Carpets here get heavy daily use from children and guests, and many flats have light carpet in the bedrooms that shows every mark. Same-day slots are often available in these areas.",
      "Muwaileh and University City have newer apartment buildings and student housing, often with light-coloured carpet. We treat stains first and then deep clean the whole carpet, so the cleaned spot does not stand out from the rest of the room.",
      "Al Majaz, Al Qasimia and the older parts of central Sharjah have traditional homes with large majlis rooms and handmade rugs. Majlis carpets are cleaned on site, and Persian or handmade rugs are checked first and cleaned with a gentle method that suits the fibre.",
      "We also clean carpets for offices, shops, clinics and schools in Sharjah. Tell us your opening hours and which rooms matter most, and we agree a visit time that keeps the work out of your way.",
    ],
    areas: ["Al Nahda", "Al Taawun", "Al Khan", "Al Majaz", "Al Qasimia", "Muwaileh", "University City", "Al Mujarrah", "Al Gharb", "Al Ramla", "Abu Shagara", "Al Butina", "Industrial Area", "Khor Fakkan"],
    cityCount: 14,
    faqs: [
      { q: "Do you offer carpet cleaning in Sharjah at home?", a: "Yes. Our team comes to your home, villa or office anywhere in Sharjah and cleans carpets and rugs on site. You do not need to take anything anywhere." },
      { q: "Do you clean rugs and Persian carpets in Sharjah?", a: "Yes. We clean wool, viscose, machine-made and handmade Persian rugs at homes across Sharjah. Handmade rugs get a dye test first and a gentle low-moisture wash. Send a photo of the rug on WhatsApp for a free quote." },
      { q: "Does Al Haya offer same-day carpet cleaning in Sharjah?", a: "Yes. Same-day slots are often available across Sharjah, including Al Nahda, Al Taawun, Al Khan and Al Majaz. Message us on WhatsApp with a photo of the carpet and we tell you the first free time." },
      { q: "Do you clean majlis carpets in Sharjah?", a: "Yes. Majlis carpets and rugs are cleaned on site, and handmade and Persian rugs are cleaned with a gentle method that suits the fibre." },
      { q: "Are your products safe for children in Sharjah apartments?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets. Let the carpet dry fully before children play on it again." },
      { q: "Which areas of Sharjah do you cover?", a: "All of Sharjah, including Al Nahda, Al Taawun, Al Khan, Al Majaz, Al Qasimia, Muwaileh, University City, Al Mujarrah, Abu Shagara, Al Butina and the Industrial Area, as well as Khor Fakkan on the east coast." },
    ],
  },
  {
    slug: "ajman", name: "Ajman", ar: "عجمان", image: "/emirates/ajman.webp",
    metaDesc: "Carpet cleaning at your home in Ajman: fitted carpets, rugs and Persian carpets in Al Nuaimiya, Al Rashidiya, Al Jurf and the villas. Free WhatsApp quote.",
    h1: "Carpet Cleaning Ajman — Homes, Flats & Villas",
    seeAlso: [
      { before: "For Persian and handmade rugs, see", label: "Persian carpet cleaning", href: "/services/persian-rug-cleaning-dubai" },
      { before: "For coffee, karak and pet stains, see", label: "carpet stain removal", href: "/services/stain-removal" },
      { before: "In Al Nuaimiya? See", label: "carpet cleaning in Al Nuaimiya", href: "/locations/ajman/al-nuaimiya" },
      { before: "Near the Corniche? See", label: "carpet cleaning in Al Rashidiya", href: "/locations/ajman/al-rashidiya" },
      { before: "Near City Centre? See", label: "carpet cleaning in Al Jurf", href: "/locations/ajman/al-jurf" },
    ],
    intro: "Carpet cleaning service at home in Ajman — fitted carpets, rugs, Persian and majlis carpets. Our trained, background-checked team comes to apartments in Al Nuaimiya, Al Rashidiya and the Corniche towers, and to villas in Al Rawda, Al Yasmeen, Al Helio and Al Mowaihat, with eco-friendly products that are safe for children and pets. Same-day slots are often available.",
    body: [
      "Looking for carpet cleaning in Ajman? Send a photo and the rough size of the carpet on WhatsApp and we reply with a free quote and the first free time. Our team comes to your home with the machines and cleans everything on site — fitted carpets, rugs and majlis carpets — so you do not need to take anything anywhere.",
      "Ajman has some of the busiest apartment buildings in the UAE. In Al Nuaimiya, Al Rashidiya and along the Corniche, families live in compact flats where the same carpet is walked on all day by children and guests. Most of these carpets are wall-to-wall fitted, so they are cleaned in place: we vacuum out the sand, treat stains first, then deep shampoo and extract the dirty water with our machines.",
      "Stains are the most common reason families in Ajman call us: coffee, karak, food and children's spills on light carpet, and pet accidents that soak into the backing. We treat each stain with a product that suits it, then deep shampoo and extract the whole carpet so the cleaned spot does not stand out from the rest of the room.",
      "Ajman's villa areas — Al Rawda, Al Yasmeen, Al Helio, Al Mowaihat and Al Zorah — have bigger rooms, large living-room rugs and majlis seating. These homes, on the edge of the city, collect a lot of fine desert sand. Rugs are vacuumed on both sides and cleaned with a method that suits their fibre, and majlis carpets are cleaned on site.",
      "Al Jurf and Al Hamidiya, around Ajman City Centre, mix apartments with townhouses, and Emirates City and Garden City have newer towers with light-coloured carpet. Whatever the home, send a photo of each room on WhatsApp and we quote for the whole job — whether it is one rug or a full villa.",
    ],
    areas: ["Al Nuaimiya", "Al Rashidiya", "Al Jurf", "Al Hamidiya", "Ajman Corniche", "Al Rumailah", "Al Rawda", "Al Yasmeen", "Al Helio", "Al Mowaihat", "Al Zorah", "Emirates City", "Garden City", "Al Tallah"],
    cityCount: 14,
    faqs: [
      { q: "Do you offer carpet cleaning service at home in Ajman?", a: "Yes. Our team comes to your flat, villa or office anywhere in Ajman and cleans carpets and rugs on site. You do not need to take anything anywhere." },
      { q: "Do you clean rugs and Persian carpets in Ajman?", a: "Yes. We clean wool, viscose, machine-made and handmade Persian rugs at homes across Ajman. Handmade rugs get a dye test first and a gentle low-moisture wash. Send a photo of the rug on WhatsApp for a free quote." },
      { q: "Is carpet cleaning available in Al Nuaimiya and Al Rashidiya?", a: "Yes. We clean fitted carpets and rugs in the apartment towers of Al Nuaimiya and Al Rashidiya, and across the rest of Ajman — Al Jurf, Al Hamidiya, the Corniche, Al Rawda, Al Yasmeen, Al Helio, Al Mowaihat, Emirates City and Garden City." },
      { q: "Can I book carpet cleaning in Ajman for the same day?", a: "Same-day slots are often available. Message us on WhatsApp with your area and a photo of the carpet, and we tell you the first free time." },
      { q: "How long does carpet cleaning take in an Ajman apartment?", a: "It depends on how many rooms and rugs there are and how dirty they are. Send photos on WhatsApp and we tell you how long the visit will take along with your free quote. Drying time depends on the carpet and on the AC and airflow in the room." },
      { q: "Are your products safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets. Let the carpet dry fully before children play on it again." },
    ],
  },
  {
    slug: "abu-dhabi", name: "Abu Dhabi", ar: "أبوظبي", image: "/emirates/abu-dhabi.webp",
    metaDesc: "Carpet cleaning company in Abu Dhabi: carpet washing, deep shampoo and rug cleaning at your home or office — Khalifa City, Reem, Mussafah. Free quote.",
    h1: "Carpet Cleaning Company Abu Dhabi — Homes, Villas & Offices",
    seeAlso: [
      { before: "Villa in Khalifa City? See", label: "carpet cleaning in Khalifa City", href: "/locations/abu-dhabi/khalifa-city" },
      { before: "In Mussafah or Musaffah Shabiya? See", label: "carpet cleaning in Mussafah", href: "/locations/abu-dhabi/mussafah" },
      { before: "For Persian and handmade rugs, see", label: "Persian carpet cleaning", href: "/services/persian-rug-cleaning-dubai" },
    ],
    intro: "Carpet cleaning services in Abu Dhabi, done at your home or office: carpet washing and deep shampoo, rug and Persian carpet cleaning, and stain and odour removal. Our trained, background-checked team covers Khalifa City, Mohamed Bin Zayed City, Al Reem, Yas, Saadiyat, the city centre, Mussafah and Al Ain, with eco-friendly products that are safe for children and pets.",
    body: [
      "Looking for a carpet cleaning company in Abu Dhabi? Send a photo and the rough size of the carpet or rug on WhatsApp and we reply with a free quote and the first free time. Our team brings the machines to you and cleans on site — fitted carpets in bedrooms and offices, living-room rugs, majlis carpets and office carpet tiles — so nothing has to leave your home.",
      "Carpet washing in Abu Dhabi is a deep shampoo followed by a rinse: we vacuum out the sand, pre-treat stains and busy walkways, work a cleaning shampoo into the pile with a rotary machine, then extract the dirty water. That is what brings a grey, packed-down carpet back to its colour, not a surface vacuum.",
      "Rug cleaning in Abu Dhabi depends on the rug. Wool and machine-made rugs take a full shampoo and rinse; viscose and silk-look rugs need very little water; handmade Persian rugs get a dye test on a hidden corner and a gentle, low-moisture wash with the fringe combed straight. We check the fibre first and choose the method for each rug.",
      "Villa areas — Khalifa City, Mohamed Bin Zayed City, Shakhbout City, Al Raha Gardens and Al Reef — have big rooms, large rugs and carpeted majlis, and being further inland they collect a lot of fine desert sand. Tower apartments on Al Reem, Yas and Saadiyat islands and in the city centre (Al Khalidiya, Al Muroor, Tourist Club Area) have smaller, heavily used carpets and humid air from the sea, so stains and musty smells are the usual problem.",
      "Mussafah and the industrial areas have office, showroom and warehouse-office carpets, and staff accommodation where carpets are used day and night. We agree the visit time with each business so the cleaning does not get in the way of work.",
      "Al Ain, part of Abu Dhabi emirate, is hotter and drier than the coast, so carpets there collect desert dust faster and benefit from a regular deep clean. Send a photo on WhatsApp for a free quote for Al Ain too.",
    ],
    areas: ["Khalifa City", "Mohamed Bin Zayed City", "Shakhbout City", "Al Raha Gardens", "Al Reef", "Al Reem Island", "Yas Island", "Saadiyat Island", "Al Khalidiya", "Al Muroor", "Tourist Club Area", "Corniche", "Mussafah", "Al Ain"],
    cityCount: 14,
    faqs: [
      { q: "Do you offer carpet cleaning services in Abu Dhabi at home?", a: "Yes. Our team comes to your villa, flat or office anywhere in Abu Dhabi and cleans carpets and rugs on site, so nothing has to leave your home." },
      { q: "Do you do rug cleaning in Abu Dhabi?", a: "Yes. We clean wool, viscose, machine-made and handmade Persian rugs. Handmade rugs get a dye test first and a gentle low-moisture wash. Send a photo of the rug on WhatsApp for a free quote." },
      { q: "What is carpet washing, and do you do it in Abu Dhabi?", a: "Carpet washing means deep shampooing the carpet and rinsing the dirt out with an extraction machine, not just vacuuming the surface. Yes, we do it at homes and offices across Abu Dhabi." },
      { q: "How far in advance should I book carpet cleaning in Abu Dhabi?", a: "Message us on WhatsApp with your area and a photo of the carpet, and we tell you the first free time. Same-day slots are often available; for a large office or villa, booking a few days ahead gives you more choice of times." },
      { q: "Which areas of Abu Dhabi do you cover?", a: "All of Abu Dhabi, including Khalifa City, Mohamed Bin Zayed City, Shakhbout City, Al Raha Gardens, Al Reef, Al Reem, Yas and Saadiyat islands, Al Khalidiya, Al Muroor, the Tourist Club Area, the Corniche, Mussafah and Al Ain." },
      { q: "Is commercial carpet cleaning available in Mussafah?", a: "Yes. We clean office, showroom and warehouse-office carpets in Mussafah and the industrial areas, as well as staff accommodation, and agree the visit time with you. Our Mussafah page has the details." },
    ],
  },
  {
    slug: "ras-al-khaimah", name: "Ras Al Khaimah", ar: "رأس الخيمة", image: "/emirates/ras-al-khaimah2.webp",
    metaDesc: "Carpet and rug cleaning for villas, apartments and offices across Ras Al Khaimah. Eco-friendly products. Free quote on WhatsApp.",
    h1: "Carpet Cleaning Ras Al Khaimah (RAK)",
    intro: "Carpet and rug cleaning across Ras Al Khaimah — villas, apartments and resorts. Deep cleaning with eco-friendly products and a free quote on WhatsApp.",
    body: [
      "Our complete service range is available in RAK: carpet deep shampoo cleaning, rug and Persian carpet cleaning, and carpet stain and odour removal. Message us on WhatsApp with a photo for a free quote and the first free time.",
      "Ras Al Khaimah has a growing residential population, with new villa communities and apartment developments expanding across the emirate. Al Hamra Village and Mina Al Arab are popular waterfront communities where humidity from the coast can contribute to musty carpet odors. Our odor removal treatment addresses this specific issue, which is common in RAK's coastal properties.",
      "Hotels, resorts and holiday homes along the coast and near Jebel Jais welcome guests year-round, and their carpets need to look right every day. We clean hospitality carpets too and plan the visit around guest check-in and check-out.",
      "Al Nakheel and RAK City centre have established residential areas with a mix of villas and apartments. Families in these areas benefit from the same quality of service we provide in Dubai and Sharjah — the same equipment, products, and trained technicians. Every RAK job starts with a free quote on WhatsApp.",
      "RAK customers get the same cleaning process, eco-friendly products and trained, background-checked team as customers in Dubai and Sharjah.",
    ],
    areas: ["RAK City", "Al Hamra", "Mina Al Arab", "Al Nakheel", "Al Marjan Island", "Khuzam", "Julfar", "Al Dhait"],
    cityCount: 8,
    faqs: [
      { q: "How soon can you clean carpets in Ras Al Khaimah?", a: "Message us on WhatsApp with your area and a photo of the carpet, and we tell you the first free time along with a free quote." },
      { q: "Do you clean hotel carpets in RAK?", a: "Yes. We clean carpets for hotels and resorts along the RAK coast and near Jebel Jais, and plan the visit around guest check-in and check-out." },
    ],
  },
  {
    slug: "umm-al-quwain", name: "Umm Al Quwain", ar: "أم القيوين", image: "/emirates/umm-al-quwain.webp",
    metaDesc: "Carpet and rug cleaning at homes and offices across Umm Al Quwain. Eco-friendly products, safe for kids and pets. Free quote.",
    h1: "Carpet Cleaning Umm Al Quwain (UAQ)",
    intro: "Professional carpet and rug cleaning across Umm Al Quwain. Deep cleaning for fitted carpets, rugs and Persian carpets with eco-friendly products, safe for kids and pets.",
    body: [
      "All Al Haya services are available in UAQ: carpet deep shampoo cleaning, rug and Persian carpet cleaning, and carpet stain and odour removal. Send a photo on WhatsApp for a free quote.",
      "Umm Al Quwain is a quieter emirate with a mix of established residential areas and newer developments. UAQ City and Al Salamah have family homes with traditional carpets and majlis seating that benefit from regular professional cleaning. The relatively lower humidity compared to coastal Dubai means carpets in UAQ homes tend to accumulate dry sand and dust rather than moisture-related odors.",
      "Al Raas, Al Haditha, and the waterfront areas have properties ranging from traditional villas to modern apartments. Carpet cleaning needs in these areas are similar to other northern emirates — removing accumulated desert sand, treating food and beverage stains, and sanitising carpets for families with children. Our eco-friendly products, safe for children and pets, are valued by families who worry about harsh chemicals.",
      "Commercial properties in UAQ, including offices, clinics, and retail spaces, have access to the same professional carpet cleaning we provide across the UAE. We agree the visit time with each business.",
      "Despite being one of the smaller emirates, UAQ residents receive the same quality of service, equipment, and trained technicians as our Dubai and Abu Dhabi customers. There are no compromises on product quality or cleaning thoroughness — every job follows the same process regardless of location.",
    ],
    areas: ["UAQ City", "Al Salamah", "Al Raas", "Al Haditha", "UAQ Marina", "Al Riqqah", "Old Town", "Al Abraq"],
    cityCount: 8,
    faqs: [
      { q: "Does Al Haya serve Umm Al Quwain regularly?", a: "Yes. We clean carpets and rugs across Umm Al Quwain, including UAQ City, Al Salamah, Al Raas and Al Haditha. Message us on WhatsApp for a free quote and the first free time." },
      { q: "Are the same products and equipment used as in Dubai?", a: "Yes. UAQ residents receive the same quality of service, equipment, products, and trained technicians as our Dubai and Abu Dhabi customers. There are no compromises on product quality or cleaning thoroughness regardless of location." },
    ],
  },
  {
    slug: "fujairah", name: "Fujairah", ar: "الفجيرة", image: "/emirates/fujairah.webp",
    metaDesc: "Carpet and rug cleaning in Fujairah and on the east coast, at homes, villas and offices. Free quote on WhatsApp.",
    h1: "Carpet Cleaning Fujairah — East Coast Service",
    intro: "Carpet and rug cleaning across Fujairah and the east coast — homes, villas and resorts. Deep cleaning with eco-friendly products and a free quote on WhatsApp.",
    body: [
      "Every Al Haya service is available in Fujairah: carpet deep shampoo cleaning, rug and Persian carpet cleaning, and carpet stain and odour removal. Message us on WhatsApp with a photo for a free quote and the first free time.",
      "Fujairah's east coast location gives it a different climate profile from the western emirates. Higher humidity from the Indian Ocean, combined with the mountainous terrain that traps moisture, means carpets in Fujairah homes are particularly susceptible to musty odors and mildew growth in the fibres. Our antimicrobial treatment addresses this specific east coast challenge, neutralising mildew at the source.",
      "Fujairah City and Dibba are the main residential centres where we serve families with carpet and rug cleaning. Al Faseel and Sakamkam have growing residential developments with modern apartments and villas that need regular carpet maintenance. Our deep shampoo process handles both the sand ingress common to all UAE locations and the humidity-related issues specific to the east coast.",
      "Khor Fakkan and Kalba, while technically in Sharjah emirate, are geographically on the east coast and are covered too, with the same service as Fujairah City.",
      "The east coast hotel and resort industry relies on consistently clean carpets for guest satisfaction. We clean lobby, corridor and room carpets for hospitality properties across Fujairah and plan the visit around guest check-in and check-out.",
    ],
    areas: ["Fujairah City", "Dibba", "Al Faseel", "Sakamkam", "Khor Fakkan", "Kalba", "Masafi", "Bidiyah"],
    cityCount: 8,
    faqs: [
      { q: "Does Al Haya cover the Fujairah east coast?", a: "Yes. We serve all east coast locations including Fujairah City, Dibba, Al Faseel, Sakamkam, and Bidiyah. Khor Fakkan and Kalba, while technically in Sharjah emirate, are also covered." },
      { q: "How does east coast humidity affect carpet cleaning?", a: "Fujairah's higher humidity from the Indian Ocean can cause musty odors and mildew growth in carpet fibres. Our antimicrobial treatment addresses this specific east coast challenge, neutralising mildew at the source rather than masking it with fragrances." },
      { q: "Do you offer carpet cleaning for east coast resorts?", a: "Yes. We clean lobby, corridor and room carpets for hotels and resorts on the east coast and plan the visit around guest check-in and check-out." },
    ],
  },
  {
    slug: "dibba", name: "Dibba", ar: "دبا", image: "/emirates/dibba.webp",
    metaDesc: "Carpet and rug cleaning in Dibba, on the UAE east coast, at homes and villas. Eco-friendly products. Free quote on WhatsApp.",
    h1: "Carpet Cleaning Dibba — East Coast Town, Two Emirates",
    intro: "Carpet and rug cleaning in Dibba — the UAE's east-coast town split across Fujairah and Sharjah. Deep steam cleaning with eco-friendly products, covering both Dibba Al-Fujairah and Dibba Al-Hisn.",
    body: [
      "Every Al Haya service is available in Dibba: carpet deep shampoo cleaning, rug and Persian carpet cleaning, and carpet stain and odour removal. Message us on WhatsApp with a photo for a free quote and the first free time.",
      "Dibba is unusual among UAE towns in that it sits across three jurisdictions — Dibba Al-Fujairah, Dibba Al-Hisn in Sharjah, and Dibba Bay'ah across the border in Oman's Musandam. We serve the UAE side of town, both Dibba Al-Fujairah and Dibba Al-Hisn, as one service area, with the same booking process on either side.",
      "Like the rest of the east coast, Dibba's coastal humidity and mountain backdrop mean carpets and rugs are more prone to trapping moisture and dust than in the drier western emirates. Our deep extraction process removes embedded sand and treats musty odors at the source rather than masking them.",
      "Dibba's homes range from established villas near the town centre to newer coastal properties and holiday homes along the corniche. We bring the same equipment and trained technicians used across all seven emirates, and every Dibba job starts with a free quote on WhatsApp.",
    ],
    areas: ["Dibba Al-Fujairah", "Dibba Al-Hisn", "Dibba Port", "Al Aqah"],
    cityCount: 4,
    faqs: [
      { q: "Do you serve both Dibba Al-Fujairah and Dibba Al-Hisn?", a: "Yes. We cover both sides of Dibba — Dibba Al-Fujairah and Dibba Al-Hisn in Sharjah — as one service area." },
      { q: "How soon can you clean carpets in Dibba?", a: "Message us on WhatsApp with your location in Dibba and a photo of the carpet, and we tell you the first free time along with a free quote. For a large villa, booking a day or two ahead gives you more choice of times." },
      { q: "Do you clean carpets in Dibba's holiday homes and coastal villas?", a: "Yes. Dibba's coastal properties and holiday homes are prone to trapping moisture from the sea air — our deep extraction and odor-removal process is well suited to this, and we bring all equipment so nothing needs preparing in advance." },
    ],
  },
];

/**
 * "carpet cleaning <emirate> price/cost" is searched for every emirate, so each
 * page answers it (without a figure: quotes depend on the carpet).
 */
function withPriceFaq(l: Location): Location {
  if (l.faqs.some((f) => /\b(cost|price|pricing)\b/i.test(f.q))) return l;
  return {
    ...l,
    faqs: [
      {
        q: `How much does carpet cleaning cost in ${l.name}?`,
        a: `It depends on the carpet's size, its fibre (wool, silk or synthetic) and how stained or dusty it is. Send a photo and the rough size on WhatsApp and we reply with a free quote for your carpets in ${l.name}.`,
      },
      ...l.faqs,
    ],
  };
}

export function getLocation(slug: string): Location | undefined {
  const l = LOCATIONS.find((x) => x.slug === slug);
  return l ? withPriceFaq(l) : undefined;
}
