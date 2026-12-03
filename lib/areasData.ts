// Area pages: one page per high-demand neighbourhood inside an emirate,
// served at /locations/{parent}/{slug}. Add an area only when Search Console
// shows real demand for it, and write its text from scratch: each area page
// needs its own content, not the emirate page with the name swapped.
//
// Business facts allowed here (confirmed by the owner): work is done at the
// customer's place, trained and background-checked team, eco-friendly products
// safe for kids and pets, same-day slots, free quote on WhatsApp. Do not add
// prices, guarantees, response times, pickup or drying times.
import type { Faq } from "@/lib/locationsData";

// Paragraphs may hold internal links written as [text](/path).
// fig: a real job photo shown beside the chapter (keys of FRAMES in lib/media.ts).
export interface AreaSection { h2: string; paras: string[]; fig?: "strip" | "office" | "rug" }

export interface Area {
  slug: string;
  parent: string; // slug of the emirate in lib/locationsData.ts
  name: string;
  altNames?: string[]; // other spellings people search for
  title: string; // <title>, max 60 characters
  metaDesc: string; // max 155 characters
  h1: string;
  intro: string;
  chips: string[]; // short tags under the hero buttons
  highlights: { t: string; d: string }[];
  // Links shown above the chapters, after the link back to the emirate page.
  seeAlso: { before: string; label: string; href: string }[];
  sections: AreaSection[];
  // Hero media: a real job clip (keys of CLIPS in lib/media.ts). Give each
  // area page its own clip, or set heroPair to show a real before/after.
  clip: "rug" | "fitted" | "office" | "hallway" | "rugClose" | "rugRoom" | "rugWide" | "stairs" | "greyRotary" | "rugLounge" | "stairClose";
  heroPair?: "extraction" | "shampoo" | "spot" | "deep";
  pairs: ("extraction" | "shampoo" | "spot" | "deep")[];
  nearby: string[];
  faqs: Faq[];
  updated: string; // YYYY-MM-DD, for the sitemap
}

export const AREAS: Area[] = [
  {
    slug: "mussafah",
    parent: "abu-dhabi",
    name: "Mussafah",
    altNames: ["Musaffah"],
    title: "Carpet Cleaning Mussafah, Abu Dhabi | Homes & Offices",
    metaDesc: "Carpet and rug cleaning in Mussafah (Musaffah), Abu Dhabi: Shabiya homes, industrial-area offices and staff housing. Free quote on WhatsApp.",
    h1: "Carpet Cleaning in Mussafah, Abu Dhabi",
    intro: "Carpet and rug cleaning in Mussafah (Musaffah) — at family homes in Shabiya, offices and showrooms in the industrial area, and staff accommodation. Our trained, background-checked team comes to you and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Homes", "Offices & showrooms", "Staff accommodation", "Same-day slots"],
    seeAlso: [
      { before: "For offices and warehouses, see", label: "Commercial carpet cleaning", href: "/services/commercial-carpet-cleaning" },
    ],
    highlights: [
      { t: "We come to you", d: "Homes, offices, showrooms and staff housing anywhere in Mussafah. The carpet is cleaned where it lies." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home or workplace." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products, so families in Shabiya can use the room again with peace of mind." },
      { t: "Free quote on WhatsApp", d: "Send a photo and the rough size. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Carpet cleaning for Mussafah homes",
        fig: "strip",
        paras: [
          "Mussafah is not only an industrial area. Shabiya — the residential sectors ME-9 to ME-12 — is full of family villas and apartment buildings, and that is where most of our home carpet cleaning in Mussafah happens. Typical jobs are fitted carpet in the bedrooms, a large rug in the living room and a majlis with floor seating that gets used every day.",
          "Living next to an industrial zone has one clear effect on carpets: fine dust. Trucks, workshops and building sites around the M sectors send dust into the air, and it settles deep in the carpet pile where a home vacuum cannot reach. Over a few months a light carpet turns grey, the walkways darken first, and the room starts to smell stale even after it is cleaned.",
          "A deep clean fixes this. We vacuum out the loose dust first, [treat stains and spots](/services/stain-removal), then shampoo the carpet and extract the dirty water with our machines, so the dust comes out instead of being pushed further down. Rugs and majlis carpets get the same care in the same visit.",
        ],
      },
      {
        h2: "Office, showroom and warehouse carpets in the industrial area",
        fig: "office",
        paras: [
          "Offices in the Mussafah industrial area have a harder life than offices in the city. Staff and customers walk in from workshops, garages and loading bays, and they bring oil, grease and grit with them. Carpet tiles near the entrance and in the corridors wear out first, and coffee and food spills add to it in meeting rooms and staff rooms.",
          "We clean office, showroom and warehouse-office carpets on site. Tell us your working hours and which rooms matter most, and we agree a visit time that keeps the work out of your way. For larger premises see our [commercial carpet cleaning service](/services/commercial-carpet-cleaning).",
        ],
      },
      {
        h2: "Staff accommodation and shared rooms",
        paras: [
          "Mussafah has many staff accommodation buildings. Where several people share a room, carpets are used all day and night, and dust, sweat and food quickly turn into odours. Simply spraying air freshener does not help for long.",
          "For shared accommodation we combine deep shampoo cleaning with [odour treatment](/services/odor-removal), working room by room so the building stays in use. Companies managing several buildings can send us the list of rooms on WhatsApp for one quote.",
        ],
      },
      {
        h2: "Rug cleaning in Mussafah",
        fig: "rug",
        paras: [
          "Many Mussafah homes have wool, Persian-style or machine-made rugs that need gentler handling than fitted carpet. We check the fibre and colours before cleaning and choose the method to suit the rug — more on our [rug cleaning](/services/rug-cleaning) page.",
        ],
      },
    ],
    clip: "office",
    pairs: ["deep", "shampoo", "spot"],
    nearby: ["Mohamed Bin Zayed City", "Khalifa City", "Shakhbout City", "Al Shamkha", "Baniyas", "Abu Dhabi City"],
    faqs: [
      { q: "Do you offer carpet cleaning in Mussafah, Abu Dhabi?", a: "Yes. We clean carpets and rugs at homes in Mussafah Shabiya, at offices, showrooms and warehouse offices in the industrial area, and in staff accommodation. Our team comes to your place and cleans on site." },
      { q: "How much does carpet cleaning cost in Mussafah?", a: "It depends on the size of the carpet, its fibre and how dusty or stained it is. Send a photo and the rough size on WhatsApp and we reply with a free quote for your carpet in Mussafah." },
      { q: "Can you clean office carpets in the Mussafah industrial area?", a: "Yes. We clean office, showroom and warehouse-office carpets, including carpet tiles with oil and grease tracked in from workshops. Tell us your working hours and we agree a visit time that suits you." },
      { q: "Do you clean rugs in Mussafah as well?", a: "Yes. Wool, viscose, machine-made and Persian rugs can be cleaned in the same visit as your carpets." },
      { q: "Can I book carpet cleaning in Mussafah for the same day?", a: "Same-day slots are often available. Message us on WhatsApp with your location in Mussafah and a photo of the carpet, and we tell you the first free time." },
      { q: "Are your cleaning products safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets." },
    ],
    updated: "2026-12-04",
  },
  {
    slug: "dubai-marina",
    parent: "dubai",
    name: "Dubai Marina",
    title: "Carpet Cleaning Dubai Marina | Apartments & Holiday Homes",
    metaDesc: "Carpet and rug cleaning in Dubai Marina and JBR towers: apartments, holiday homes and offices, cleaned on site. Free quote on WhatsApp.",
    h1: "Carpet Cleaning in Dubai Marina",
    intro: "Carpet and rug cleaning in Dubai Marina and JBR — tower apartments, furnished holiday homes and offices. Our trained, background-checked team comes up to your flat and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Tower apartments", "Holiday homes", "Move-out cleaning", "Same-day slots"],
    seeAlso: [
      { before: "For Persian, wool and viscose rugs, see", label: "Rug cleaning in Dubai", href: "/services/rug-cleaning" },
    ],
    highlights: [
      { t: "We come up to you", d: "Our machines are portable, so the carpet is cleaned in your flat — nothing has to leave the building." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products that are safe for children and pets." },
      { t: "Free quote on WhatsApp", d: "Send a photo and the rough size. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Carpet cleaning in Marina tower apartments",
        fig: "strip",
        paras: [
          "Most homes in Dubai Marina and JBR are apartments high above the canal, and that shapes how carpets get dirty. Windows stay closed for most of the year, the AC recirculates the same air, and cooking smells and dust settle into the carpet instead of leaving the flat. Fine sand still gets in through balcony doors and on shoes, and the sea air adds humidity, which keeps odours in the fibres.",
          "Marina layouts are compact, so beds, furniture and rugs sit in the same place on the carpet all year. The walkway from the door to the kitchen and balcony goes grey first, and the carpet under the furniture hides dust you only see when the room is moved around.",
          "We vacuum out the loose sand first, [treat stains and spots](/services/stain-removal), then deep shampoo the carpet and rinse it with our extraction machine so the dirt and most of the water come out together. Bedrooms with fitted carpet and a living-room rug can be done in the same visit.",
        ],
      },
      {
        h2: "Getting into your building",
        paras: [
          "Marina towers have their own rules for contractors: which entrance and service lift to use, where the van can park, and in some buildings an access permit from the building management. When you book, tell us the building name and anything the management has asked for, and we plan the visit around it.",
          "Our machines are portable and go up in the service lift, so nothing needs to be carried out of the building. All you need to do is clear small items and breakables off the carpet before the team arrives.",
        ],
      },
      {
        h2: "Holiday homes and rented apartments",
        paras: [
          "Dubai Marina and JBR have a large number of furnished holiday homes and rented flats. Carpets and rugs in these homes get far more use than in a family home, and every new guest notices a stain or a smell. Between bookings, a deep carpet clean keeps the flat looking the way it does in the photos.",
          "Tenants moving out often need the carpets cleaned before handing the keys back, and landlords before new tenants move in. For smoke, pet or damp smells we add [odour treatment](/services/odor-removal). Property managers with several units can send the list on WhatsApp for one quote.",
        ],
      },
      {
        h2: "Rugs in Dubai Marina",
        fig: "rug",
        paras: [
          "Marina apartments often have a statement rug in the living room — wool, Persian-style or viscose, which looks like silk. Viscose rugs lose their shine and can turn brown if they get too wet, so we check the fibre and colours before cleaning and choose a gentle method for each rug. More on our [rug cleaning](/services/rug-cleaning) page.",
        ],
      },
    ],
    clip: "fitted",
    pairs: ["extraction", "spot", "shampoo"],
    nearby: ["JBR", "JLT", "Dubai Media City", "Dubai Internet City", "Al Sufouh", "Palm Jumeirah", "Bluewaters Island", "Emirates Hills"],
    faqs: [
      { q: "Do you offer carpet cleaning in Dubai Marina?", a: "Yes. We clean carpets and rugs in Dubai Marina and JBR apartments, holiday homes and offices. Our team comes up to your flat and cleans on site." },
      { q: "How much does carpet cleaning cost in Dubai Marina?", a: "It depends on the size of the carpet, its fibre and how dirty or stained it is. Send a photo and the rough size on WhatsApp and we reply with a free quote for your flat in Dubai Marina." },
      { q: "Can your team get into my Marina tower?", a: "Tell us the building name when you book, along with any rules the management has for contractors, such as the service lift, parking or an access permit. We plan the visit around them. Our machines are portable and go up in the service lift." },
      { q: "Do you clean holiday homes and rented flats between guests or tenants?", a: "Yes. We deep clean carpets and rugs in holiday homes between bookings, and in rented flats before move-out or move-in. Property managers can send the list of units on WhatsApp for one quote." },
      { q: "Can I book carpet cleaning in Dubai Marina for the same day?", a: "Same-day slots are often available. Message us on WhatsApp with your building name and a photo of the carpet, and we tell you the first free time." },
      { q: "Can you clean a viscose rug?", a: "Yes, with care. Viscose (art silk) rugs lose their shine and can turn brown if they get too wet, so we check the fibre first and use a gentle method that suits the rug." },
    ],
    updated: "2026-12-04",
  },
  {
    slug: "al-nahda",
    parent: "sharjah",
    name: "Al Nahda",
    title: "Carpet Cleaning Al Nahda Sharjah | At Your Home",
    metaDesc: "Carpet and rug cleaning in Al Nahda, Sharjah: apartments and family flats near Sahara Centre, cleaned at your home. Free quote on WhatsApp.",
    h1: "Carpet Cleaning in Al Nahda, Sharjah",
    intro: "Carpet and rug cleaning in Al Nahda, Sharjah — the tower apartments and family flats around Sahara Centre and the Dubai border. Our trained, background-checked team comes up to your flat and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Apartments", "Family flats", "Carpets & rugs", "Same-day slots"],
    seeAlso: [
      { before: "For coffee, karak and pet stains, see", label: "Carpet stain removal", href: "/services/stain-removal" },
    ],
    highlights: [
      { t: "We come up to you", d: "Portable machines go up in the lift, so carpets and rugs are cleaned in your flat." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products that are safe for children and pets." },
      { t: "Free quote on WhatsApp", d: "Send a photo and the rough size. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Carpet cleaning in Al Nahda apartments",
        fig: "strip",
        paras: [
          "Al Nahda in Sharjah is mostly tall residential towers along Al Nahda Street and around Sahara Centre, right next to the Dubai border. Many of the flats are home to families, often with more people than rooms, so carpets in the bedrooms and the living room get walked on all day.",
          "Dust from the busy roads and the building sites nearby comes in through balconies and on shoes, and with the AC running most of the year it settles deep in the carpet. The walkway from the door to the kitchen turns grey first, and spills from cooking and tea leave dark spots that a home vacuum cannot lift.",
          "We vacuum out the loose dust first, [treat stains and spots](/services/stain-removal), then deep shampoo the carpet and rinse it with our extraction machine so the dirt and most of the water come out together.",
        ],
      },
      {
        h2: "Carpet stains in Al Nahda family flats",
        paras: [
          "In a busy family flat the carpet takes everything — tea and karak spills, food from meals on the floor, children's drinks and pet accidents. Left alone, these soak into the backing and come back as dark patches even after a home clean.",
          "We treat each stain with a product that suits it, test the colours first on a hidden spot, and then deep shampoo and extract the whole carpet so the cleaned area does not stand out. More on our [carpet stain removal](/services/stain-removal) page.",
        ],
      },
      {
        h2: "Rugs, odours and moving out",
        fig: "rug",
        paras: [
          "Many Al Nahda homes have a large rug in the living room. We check the fibre and colours first and choose a gentle method for wool, viscose or Persian-style rugs — see [rug cleaning](/services/rug-cleaning).",
          "Cooking, smoke and damp smells stay in carpets in closed-up flats; for these we add [odour treatment](/services/odor-removal). Tenants moving out of an Al Nahda flat, and landlords getting one ready for new tenants, can send photos of each room on WhatsApp for one quote.",
        ],
      },
    ],
    clip: "hallway",
    pairs: ["shampoo", "spot", "extraction"],
    nearby: ["Al Taawun", "Al Khan", "Al Qasimia", "Muwaileh", "Al Nahda (Dubai)", "Al Qusais", "Al Mamzar"],
    faqs: [
      { q: "Do you offer carpet cleaning in Al Nahda, Sharjah?", a: "Yes. We clean carpets and rugs in apartments and family flats across Al Nahda, Sharjah, including the towers around Sahara Centre. Our team comes up to your flat and cleans on site." },
      { q: "How much does carpet cleaning cost in Al Nahda?", a: "It depends on the size of the carpet, its fibre and how dirty or stained it is. Send a photo on WhatsApp and we reply with a free quote for your flat in Al Nahda." },
      { q: "Can you clean all my carpets and rugs in one visit?", a: "Yes. Fitted carpets in every room and all your rugs can be cleaned in the same visit to your Al Nahda flat." },
      { q: "Can I book for the same day in Al Nahda?", a: "Same-day slots are often available. Message us on WhatsApp with your building name and a photo, and we tell you the first free time." },
      { q: "Do you also cover Al Nahda in Dubai?", a: "Yes. We clean in both Al Nahda Sharjah and Al Nahda Dubai, as well as nearby Al Qusais, Al Taawun and Al Khan." },
      { q: "Are your cleaning products safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets." },
    ],
    updated: "2026-12-04",
  },
  {
    slug: "muwaileh",
    parent: "sharjah",
    name: "Muwaileh",
    title: "Carpet Cleaning Muwaileh Sharjah | Apartments & Villas",
    metaDesc: "Carpet and rug cleaning in Muwaileh, Sharjah: apartments near University City, Muwaileh villas and Al Zahia homes, cleaned on site. Free quote.",
    h1: "Carpet Cleaning in Muwaileh, Sharjah",
    intro: "Carpet and rug cleaning in Muwaileh, Sharjah — newer apartment buildings near University City, villas in Muwaileh Suburb and family homes towards Al Zahia. Our trained, background-checked team comes to you and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Apartments", "Villas", "Student flats", "Same-day slots"],
    seeAlso: [
      { before: "For Persian and handmade rugs, see", label: "Persian carpet cleaning", href: "/services/persian-rug-cleaning-dubai" },
    ],
    highlights: [
      { t: "We come to you", d: "Flats, villas and townhouses in Muwaileh — the carpet is cleaned where it lies." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products, safe for children and pets." },
      { t: "Free quote on WhatsApp", d: "Send a photo and the rough size. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Carpet cleaning in Muwaileh apartments",
        fig: "strip",
        paras: [
          "Muwaileh Commercial has grown fast, with newer apartment buildings close to University City and the main roads out of Sharjah. Many of these flats have light-coloured fitted carpet that shows every mark, and many are shared by students or young families who move in and out often.",
          "Light carpet needs care: if you clean only the stain, the cleaned spot can end up brighter than the rest of the room. We [treat stains and spots](/services/stain-removal) first and then deep shampoo and extract the whole carpet, so the colour stays even from wall to wall.",
        ],
      },
      {
        h2: "Villas, rugs and majlis in Muwaileh Suburb",
        fig: "rug",
        paras: [
          "Muwaileh Suburb and the newer communities towards Al Zahia have family villas and townhouses with bigger rooms, large living-room rugs and often a carpeted majlis. These homes see a lot of fine desert sand, because the area is on the edge of the city.",
          "We vacuum both sides of rugs to get the sand out of the base, then clean each rug with a method that suits its fibre — wool, viscose, machine-made or a handmade Persian, which gets a dye test and a gentle low-moisture wash ([Persian carpet cleaning](/services/persian-rug-cleaning-dubai)). Majlis carpets are cleaned on site in the same visit.",
        ],
      },
      {
        h2: "Moving in or out of a Muwaileh flat",
        paras: [
          "With so many rented flats and student homes, a lot of our Muwaileh jobs are at move-out or move-in. A deep carpet clean before handing back the keys, or before your furniture arrives, removes the previous tenant's dust, stains and smells. For pet or smoke smells we add [odour treatment](/services/odor-removal).",
        ],
      },
    ],
    clip: "rugRoom",
    pairs: ["spot", "shampoo", "deep"],
    nearby: ["University City", "Al Zahia", "Al Rahmaniya", "Al Nahda", "Al Taawun", "Industrial Area"],
    faqs: [
      { q: "Do you offer carpet cleaning in Muwaileh, Sharjah?", a: "Yes. We clean carpets and rugs in apartments in Muwaileh Commercial, villas in Muwaileh Suburb and homes towards Al Zahia and University City. Our team comes to you and cleans on site." },
      { q: "How much does carpet cleaning cost in Muwaileh?", a: "It depends on the size of the carpet, its fibre and how dirty or stained it is. Send a photo and the rough size on WhatsApp and we reply with a free quote." },
      { q: "Do you clean carpets before moving in or out?", a: "Yes. Send photos of each room on WhatsApp and we quote for the whole flat or villa, so the carpets are clean before you hand back the keys or move your furniture in." },
      { q: "Can you clean light-coloured carpet without leaving patches?", a: "Yes. We treat the stains first and then clean the whole carpet, so the cleaned areas do not stand out from the rest of the room." },
      { q: "Can I book for the same day in Muwaileh?", a: "Same-day slots are often available. Message us on WhatsApp with your location and a photo, and we tell you the first free time." },
      { q: "Are your cleaning products safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets." },
    ],
    updated: "2026-12-04",
  },
  {
    slug: "al-nuaimiya",
    parent: "ajman",
    name: "Al Nuaimiya",
    altNames: ["Al Nuaimia", "Nuaimiya"],
    title: "Carpet Cleaning Al Nuaimiya Ajman | At Home",
    metaDesc: "Carpet and rug cleaning in Al Nuaimiya, Ajman: Nuaimiya Towers and family flats near the Sharjah border, cleaned at your home. Free WhatsApp quote.",
    h1: "Carpet Cleaning in Al Nuaimiya, Ajman",
    intro: "Carpet and rug cleaning in Al Nuaimiya, Ajman — the Nuaimiya Towers, family flats and low-rise buildings close to the Sharjah border. Our trained, background-checked team comes up to your flat and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Apartments", "Family flats", "Carpets & rugs", "Same-day slots"],
    seeAlso: [
      { before: "For coffee, karak and pet stains, see", label: "Carpet stain removal", href: "/services/stain-removal" },
    ],
    highlights: [
      { t: "We come up to you", d: "Portable machines go up in the lift, so carpets and rugs are cleaned in your flat." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products that are safe for children and pets." },
      { t: "Free quote on WhatsApp", d: "Send a photo and the rough size. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Carpet cleaning in Al Nuaimiya flats",
        fig: "strip",
        paras: [
          "Al Nuaimiya is one of Ajman's most crowded residential areas: the Nuaimiya Towers, rows of family buildings and older low-rise blocks, right next to the Sharjah border. Many flats are home to large families, so the same fitted carpet is walked on by children, guests and everyone coming in from the street.",
          "Sand from the open plots and dust from the main roads come in on shoes and through balcony doors, and with the AC on most of the year it sinks deep into the pile. The result is grey walkways, dark spots from cooking and tea, and a stale smell that comes back even after vacuuming.",
          "We vacuum out the loose sand first, [treat stains and spots](/services/stain-removal), then deep shampoo the fitted carpet in place and rinse it with our extraction machine, so the dirt and most of the water come out together.",
        ],
      },
      {
        h2: "Carpet stains in Al Nuaimiya flats",
        paras: [
          "In a busy family flat the carpet is also the dining spot and the children's play area. Tea, karak and food spills, children's drinks and pet accidents soak into the backing and leave dark patches.",
          "We treat each stain with a product that suits it, then deep shampoo and extract the whole carpet so the cleaned spot does not stand out — see [carpet stain removal](/services/stain-removal).",
        ],
      },
      {
        h2: "Rugs, odours and moving out",
        fig: "rug",
        paras: [
          "Living-room rugs are checked for fibre and colour first and cleaned with a method that suits them — more on our [rug cleaning](/services/rug-cleaning) page. For cooking, smoke or damp smells in closed-up flats we add [odour treatment](/services/odor-removal).",
          "Moving out of an Al Nuaimiya flat, or getting one ready for new tenants? Send photos of each room on WhatsApp and we quote for the whole flat in one go.",
        ],
      },
    ],
    clip: "stairs",
    pairs: ["shampoo", "spot", "extraction"],
    nearby: ["Al Rashidiya", "Al Jurf", "Al Rumailah", "Ajman Corniche", "Al Nahda (Sharjah)", "Al Khan (Sharjah)"],
    faqs: [
      { q: "Do you offer carpet cleaning in Al Nuaimiya, Ajman?", a: "Yes. We clean fitted carpets and rugs in the Nuaimiya Towers and the family buildings across Al Nuaimiya. Our team comes up to your flat and cleans on site." },
      { q: "How much does carpet cleaning cost in Al Nuaimiya?", a: "It depends on the size of the carpet, its fibre and how dirty or stained it is. Send a photo on WhatsApp and we reply with a free quote for your flat." },
      { q: "Can you clean all my carpets and rugs in one visit?", a: "Yes. Fitted carpets in every room and all your rugs can be cleaned in the same visit." },
      { q: "Can I book for the same day in Al Nuaimiya?", a: "Same-day slots are often available. Message us on WhatsApp with your building name and a photo, and we tell you the first free time." },
      { q: "Are your cleaning products safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets." },
    ],
    updated: "2026-12-04",
  },
  {
    slug: "al-rashidiya",
    parent: "ajman",
    name: "Al Rashidiya",
    altNames: ["Rashidiya", "Al Rashidiya Ajman"],
    title: "Carpet Cleaning Al Rashidiya Ajman | At Home",
    metaDesc: "Carpet and rug cleaning in Al Rashidiya, Ajman: Rashidiya Towers and flats near the Corniche, cleaned at your home. Same-day slots, free quote.",
    h1: "Carpet Cleaning in Al Rashidiya, Ajman",
    intro: "Carpet and rug cleaning in Al Rashidiya, Ajman — the Rashidiya Towers and apartment buildings between the Corniche and the city centre. Our trained, background-checked team comes up to your flat and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Tower apartments", "Near the Corniche", "Carpets & rugs", "Same-day slots"],
    seeAlso: [
      { before: "For Persian and handmade rugs, see", label: "Persian carpet cleaning", href: "/services/persian-rug-cleaning-dubai" },
    ],
    highlights: [
      { t: "We come up to you", d: "Our machines are portable, so nothing has to leave your building." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products that are safe for children and pets." },
      { t: "Free quote on WhatsApp", d: "Send a photo and the rough size. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Carpet cleaning in Rashidiya tower flats",
        fig: "strip",
        paras: [
          "Al Rashidiya is full of tall apartment buildings, including the Rashidiya Towers, close to the Ajman Corniche. Being near the sea, these flats deal with humid air on top of the usual sand and dust, and with windows kept closed and the AC running, moisture and smells stay trapped in the carpet.",
          "Compact layouts mean beds, furniture and rugs sit in the same place all year, so the carpet around them packs down and the walkways go grey. We vacuum the sand out first, [treat stains](/services/stain-removal), then deep shampoo and extract the carpet in place so it is clean down to the base, not just on the surface.",
        ],
      },
      {
        h2: "Rugs and damp smells",
        fig: "rug",
        paras: [
          "Wool, viscose or Persian-style rugs get a fibre and colour check first and a gentle method that suits them.",
          "Musty, damp smells are common in sea-side flats. Where a carpet smells even after cleaning, we add [odour treatment](/services/odor-removal) to deal with the source rather than cover it with perfume.",
        ],
      },
      {
        h2: "Getting into your building",
        paras: [
          "Tell us the building name when you book, and anything the building management asks of contractors, such as which lift to use or where to park. Our machines are portable and go up in the lift; all you need to do is clear small items off the carpet before the team arrives.",
        ],
      },
    ],
    clip: "fitted",
    heroPair: "extraction",
    pairs: ["spot", "deep"],
    nearby: ["Ajman Corniche", "Al Nuaimiya", "Al Rumailah", "Al Bustan", "Al Nakhil", "Al Jurf"],
    faqs: [
      { q: "Do you offer carpet cleaning in Al Rashidiya, Ajman?", a: "Yes. We clean carpets and rugs in the Rashidiya Towers and the other apartment buildings across Al Rashidiya. Our team comes up to your flat and cleans on site." },
      { q: "How much does carpet cleaning cost in Al Rashidiya?", a: "It depends on the size of the carpet, its fibre and how dirty or stained it is. Send a photo and the rough size on WhatsApp and we reply with a free quote." },
      { q: "My carpet smells damp — can you fix it?", a: "Usually, yes. We deep clean and extract the carpet and add odour treatment where the smell comes from moisture, food or pets. Send a photo and tell us about the smell on WhatsApp." },
      { q: "Can I book for the same day in Al Rashidiya?", a: "Same-day slots are often available. Message us on WhatsApp with your building name and a photo, and we tell you the first free time." },
      { q: "Are your cleaning products safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets." },
    ],
    updated: "2026-12-04",
  },
  {
    slug: "al-taawun",
    parent: "sharjah",
    name: "Al Taawun",
    altNames: ["Al Taawun & Al Khan", "Al Tawun"],
    title: "Carpet Cleaning Al Taawun & Al Khan Sharjah",
    metaDesc: "Carpet and rug cleaning in Al Taawun and Al Khan, Sharjah: tower flats by the Expo Centre and the lagoon, cleaned at your home. Free WhatsApp quote.",
    h1: "Carpet Cleaning in Al Taawun & Al Khan, Sharjah",
    intro: "Carpet and rug cleaning in Al Taawun and Al Khan, Sharjah — the tower apartments along Al Taawun Street, around Expo Centre Sharjah and the Al Khan lagoon. Our trained, background-checked team comes up to your flat and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Tower apartments", "Al Khan lagoon", "Carpets & rugs", "Same-day slots"],
    seeAlso: [
      { before: "For coffee, karak and pet stains, see", label: "Carpet stain removal", href: "/services/stain-removal" },
    ],
    highlights: [
      { t: "We come up to you", d: "Portable machines go up in the lift, so carpets and rugs are cleaned in your flat." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products that are safe for children and pets." },
      { t: "Free quote on WhatsApp", d: "Send a photo and the rough size. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Carpet cleaning in Al Taawun towers",
        fig: "strip",
        paras: [
          "Al Taawun is a line of high-rise residential towers along Al Taawun Street, from Expo Centre Sharjah towards the Dubai border. Many flats have fitted carpet in the bedrooms and a big rug in the living room, and many families moved here for the space and the lagoon views.",
          "Being next to the water, these flats get humid air as well as sand from the roads and building sites. With windows closed and the AC on, damp and cooking smells settle into the carpet and the walkways go grey. We vacuum out the sand, [treat stains and spots](/services/stain-removal), then deep shampoo and extract the carpet in place so the dirt comes out with the water.",
        ],
      },
      {
        h2: "Al Khan flats and the lagoon side",
        paras: [
          "Al Khan, between the old fishing village and the lagoon, mixes newer towers with older buildings. Sea air here is even closer, so musty smells are a common complaint. Where a carpet still smells after cleaning, we add [odour treatment](/services/odor-removal) to deal with the source instead of covering it with perfume.",
          "Tell us the building name when you book, and anything the building management asks of contractors, such as which lift to use or where to park. Our machines are portable, so nothing has to be carried out of the building.",
        ],
      },
      {
        h2: "Rugs in Al Taawun and Al Khan",
        fig: "rug",
        paras: [
          "Living-room rugs get a fibre and colour check first and a gentle method that suits them, including handmade and Persian rugs ([Persian carpet cleaning](/services/persian-rug-cleaning-dubai)).",
        ],
      },
    ],
    clip: "greyRotary",
    pairs: ["extraction", "shampoo", "spot"],
    nearby: ["Al Nahda", "Al Majaz", "Al Qasimia", "Al Mamzar (Dubai)", "Al Nahda (Dubai)", "Muwaileh"],
    faqs: [
      { q: "Do you offer carpet cleaning in Al Taawun, Sharjah?", a: "Yes. We clean carpets and rugs in the towers along Al Taawun Street and around Expo Centre Sharjah. Our team comes up to your flat and cleans on site." },
      { q: "Do you also cover Al Khan?", a: "Yes. We clean carpets and rugs in Al Khan flats and towers too, as well as nearby Al Majaz, Al Qasimia and Al Nahda." },
      { q: "How much does carpet cleaning cost in Al Taawun?", a: "It depends on the size of the carpet, its fibre and how dirty or stained it is. Send a photo on WhatsApp and we reply with a free quote." },
      { q: "My carpet smells damp — can you fix it?", a: "Usually, yes. We deep clean and extract the carpet and add odour treatment where the smell comes from moisture, food or pets. Send a photo and tell us about the smell on WhatsApp." },
      { q: "Can I book for the same day in Al Taawun or Al Khan?", a: "Same-day slots are often available. Message us on WhatsApp with your building name and a photo, and we tell you the first free time." },
    ],
    updated: "2026-12-04",
  },
  {
    slug: "al-majaz",
    parent: "sharjah",
    name: "Al Majaz",
    altNames: ["Al Majaz 1", "Al Majaz 2", "Al Majaz 3"],
    title: "Carpet Cleaning Al Majaz Sharjah | At Your Home",
    metaDesc: "Carpet, rug and majlis carpet cleaning in Al Majaz, Sharjah: flats by Khalid Lagoon and the Majaz Waterfront, cleaned at your home. Free WhatsApp quote.",
    h1: "Carpet Cleaning in Al Majaz, Sharjah",
    intro: "Carpet, rug and majlis carpet cleaning in Al Majaz, Sharjah — the apartment buildings around Khalid Lagoon and the Al Majaz Waterfront, and the family homes towards Al Qasimia. Our trained, background-checked team comes to you and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Apartments", "Family homes", "Majlis & rugs", "Same-day slots"],
    seeAlso: [
      { before: "For Persian and handmade rugs, see", label: "Persian carpet cleaning", href: "/services/persian-rug-cleaning-dubai" },
    ],
    highlights: [
      { t: "We come to you", d: "Flats and family homes across Al Majaz 1, 2 and 3 — the carpet is cleaned where it lies." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products that are safe for children and pets." },
      { t: "Free quote on WhatsApp", d: "Send a photo and the rough size. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Carpet cleaning in Al Majaz apartments",
        fig: "strip",
        paras: [
          "Al Majaz wraps around Khalid Lagoon and the Majaz Waterfront, with apartment buildings of every age across Al Majaz 1, 2 and 3. Older buildings often have fitted carpet that has been there for years; newer ones have light carpet that shows every mark.",
          "Years of sand, dust and spills pack down into an old carpet until it looks flat and grey. A deep shampoo and extraction lifts the pile and brings the colour back — we vacuum the sand out first, [treat stains and spots](/services/stain-removal), then clean and rinse the carpet in place.",
        ],
      },
      {
        h2: "Majlis carpets, rugs and family homes",
        fig: "rug",
        paras: [
          "Al Majaz and neighbouring Al Qasimia have many family homes with a majlis room, floor cushions and handmade rugs. Majlis carpets and the rugs under the floor seating are cleaned on site.",
          "Handmade and Persian rugs get a dye test on a hidden corner and a gentle, low-moisture wash with the fringe combed straight ([Persian carpet cleaning](/services/persian-rug-cleaning-dubai)). Machine-made, wool and viscose rugs are cleaned with the method that suits each one ([rug cleaning](/services/rug-cleaning)).",
        ],
      },
      {
        h2: "Carpet odours in Al Majaz flats",
        paras: [
          "Flats close to Khalid Lagoon and the waterfront get humid air, and with windows closed and the AC on, damp, cooking and pet smells settle into the carpet. Where a carpet still smells after a deep clean, we add [odour treatment](/services/odor-removal) to deal with the source instead of covering it with perfume.",
        ],
      },
    ],
    clip: "rugClose",
    pairs: ["deep", "shampoo", "spot"],
    nearby: ["Al Qasimia", "Al Taawun", "Al Khan", "Al Nahda", "Abu Shagara", "Al Butina"],
    faqs: [
      { q: "Do you offer carpet cleaning in Al Majaz, Sharjah?", a: "Yes. We clean carpets, rugs and majlis carpets in flats and family homes across Al Majaz 1, 2 and 3. Our team comes to you and cleans on site." },
      { q: "Do you clean majlis carpets in Al Majaz?", a: "Yes. Majlis carpets and the rugs under the floor seating are cleaned on site." },
      { q: "Can you clean a Persian rug at my home in Al Majaz?", a: "Yes. We test the dyes on a hidden corner first, then clean the rug with a gentle low-moisture method and comb the fringe straight." },
      { q: "How much does carpet cleaning cost in Al Majaz?", a: "It depends on the size of the carpet, its fibre and how dirty or stained it is. Send a photo and the rough size on WhatsApp and we reply with a free quote." },
      { q: "Can I book for the same day in Al Majaz?", a: "Same-day slots are often available. Message us on WhatsApp with your location and a photo, and we tell you the first free time." },
    ],
    updated: "2026-12-04",
  },
  {
    slug: "khalifa-city",
    parent: "abu-dhabi",
    name: "Khalifa City",
    altNames: ["Khalifa City A", "Madinat Khalifa"],
    title: "Carpet Cleaning Khalifa City Abu Dhabi | Villas & Rugs",
    metaDesc: "Carpet and rug cleaning in Khalifa City, Abu Dhabi: villa carpets, big rugs, Persian and majlis carpets, cleaned at your home. Free quote on WhatsApp.",
    h1: "Carpet Cleaning in Khalifa City, Abu Dhabi",
    intro: "Carpet and rug cleaning in Khalifa City, Abu Dhabi — family villas with large living-room rugs, carpeted majlis rooms and fitted carpet in the bedrooms. Our trained, background-checked team comes to your villa and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Villas", "Large rugs", "Majlis carpets", "Same-day slots"],
    seeAlso: [
      { before: "For Persian and handmade rugs, see", label: "Persian carpet cleaning", href: "/services/persian-rug-cleaning-dubai" },
    ],
    highlights: [
      { t: "We come to your villa", d: "Every room in one visit — the carpets are cleaned where they lie." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products that are safe for children and pets." },
      { t: "Free quote on WhatsApp", d: "Send photos of each room. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Carpet cleaning in Khalifa City villas",
        fig: "strip",
        paras: [
          "Khalifa City is mostly family villas, close to the airport road, Al Raha and Masdar City. Villas here have more carpet than a flat: fitted carpet in the bedrooms and on the stairs, a big rug in the living room and often a carpeted majlis for guests.",
          "Being further inland, Khalifa City gets a lot of fine desert sand. It blows in through doors and on shoes, and settles deep in the pile where a home vacuum cannot reach it; the carpet packs down, the walkways go grey and the colours look dull.",
          "We vacuum out the loose sand first, [treat stains and spots](/services/stain-removal), then deep shampoo and rinse every carpet with our extraction machine so the sand and dirt come out with the water. Stairs and landings are done by hand.",
        ],
      },
      {
        h2: "Large rugs and Persian carpets",
        fig: "rug",
        paras: [
          "Many Khalifa City homes have large wool or handmade rugs. Sand trapped at the base of a rug cuts the fibres every time someone walks on it, so we vacuum both sides before cleaning.",
          "Machine-made and wool rugs get a full shampoo and rinse. Handmade Persian rugs get a dye test on a hidden corner, a gentle low-moisture wash and the fringe combed straight ([Persian carpet cleaning](/services/persian-rug-cleaning-dubai)). Viscose rugs, which brown if they get too wet, are cleaned with very little water.",
        ],
      },
      {
        h2: "Majlis carpets, kids and pets",
        paras: [
          "The majlis carpet sees guests, coffee and food; children's rooms see spills and pets bring accidents and smells. We treat each stain with a product that suits it and add [odour treatment](/services/odor-removal) where a smell has soaked into the backing, using eco-friendly products that are safe for children and pets.",
        ],
      },
    ],
    clip: "rugWide",
    pairs: ["extraction", "deep", "spot"],
    nearby: ["Shakhbout City", "Mohamed Bin Zayed City", "Al Raha Gardens", "Al Reef", "Masdar City", "Mussafah", "Yas Island"],
    faqs: [
      { q: "Do you offer carpet cleaning in Khalifa City, Abu Dhabi?", a: "Yes. We clean fitted carpets, stairs, large rugs, Persian rugs and majlis carpets at villas across Khalifa City. Our team comes to your villa and cleans on site." },
      { q: "Can you clean all the carpets in a villa in one visit?", a: "Yes. Send photos of each room on WhatsApp and we quote for the whole villa, then clean every room, the stairs and the rugs in the same visit." },
      { q: "Can you clean a Persian rug at my villa?", a: "Yes. We test the dyes on a hidden corner first, then clean the rug with a gentle low-moisture method and comb the fringe straight." },
      { q: "How much does carpet cleaning cost in Khalifa City?", a: "It depends on how many rooms and rugs there are, the fibre and how dirty they are. Send photos on WhatsApp and we reply with a free quote." },
      { q: "Do you also cover Shakhbout City and MBZ City?", a: "Yes. We clean carpets in Shakhbout City (Khalifa City B), Mohamed Bin Zayed City, Al Raha Gardens, Al Reef and the rest of Abu Dhabi." },
    ],
    updated: "2026-12-04",
  },
  {
    slug: "al-qusais",
    parent: "dubai",
    name: "Al Qusais",
    altNames: ["Qusais", "Al Qusais 1", "Al Qusais 2"],
    title: "Carpet Cleaning Al Qusais Dubai | Flats & Villas",
    metaDesc: "Carpet and rug cleaning in Al Qusais, Dubai: family flats near the metro and villas in the residential sectors, cleaned at your home. Free WhatsApp quote.",
    h1: "Carpet Cleaning in Al Qusais, Dubai",
    intro: "Carpet and rug cleaning in Al Qusais, Dubai — family flats along Damascus Street and near the metro, and villas in the residential sectors close to the Sharjah border. Our trained, background-checked team comes to you and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Family flats", "Villas", "Rugs", "Same-day slots"],
    seeAlso: [
      { before: "For coffee, karak and pet stains, see", label: "Carpet stain removal", href: "/services/stain-removal" },
    ],
    highlights: [
      { t: "We come to you", d: "Flats and villas across Al Qusais — the carpet is cleaned where it lies." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products that are safe for children and pets." },
      { t: "Free quote on WhatsApp", d: "Send a photo and the rough size. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Carpet cleaning in Al Qusais flats",
        fig: "strip",
        paras: [
          "Al Qusais is one of Dubai's busiest family areas, with apartment buildings along Damascus Street and Amman Street, near the metro stations and right next to Al Nahda and the Sharjah border. Many flats have fitted carpet in the bedrooms that is walked on all day by children and guests.",
          "Dust from the main roads, the Al Qusais industrial area and nearby building sites settles deep into the pile. We vacuum out the loose sand, [treat stains and spots](/services/stain-removal), then deep shampoo and rinse the carpet with our extraction machine so the dirt comes out with the water.",
        ],
      },
      {
        h2: "Villas and rugs in the residential sectors",
        fig: "rug",
        paras: [
          "The residential parts of Al Qusais and nearby Muhaisnah and Al Twar have family villas with large living-room rugs and carpeted majlis rooms. Rugs are vacuumed on both sides to get the sand out of the base, then cleaned with a method that suits the fibre — see [rug cleaning](/services/rug-cleaning) and, for handmade rugs, [Persian carpet cleaning](/services/persian-rug-cleaning-dubai).",
        ],
      },
      {
        h2: "Odours and moving out",
        paras: [
          "Cooking, pet and damp smells settle into carpets in closed-up flats; for these we add [odour treatment](/services/odor-removal). Moving out of an Al Qusais flat, or getting one ready for new tenants? Send photos of each room on WhatsApp for one quote.",
        ],
      },
    ],
    clip: "fitted",
    heroPair: "shampoo",
    pairs: ["spot", "extraction"],
    nearby: ["Al Nahda (Dubai)", "Muhaisnah", "Al Twar", "Mirdif", "Al Nahda (Sharjah)", "Deira"],
    faqs: [
      { q: "Do you offer carpet cleaning in Al Qusais, Dubai?", a: "Yes. We clean carpets and rugs in flats and villas across Al Qusais, Muhaisnah and Al Twar. Our team comes to you and cleans on site." },
      { q: "How much does carpet cleaning cost in Al Qusais?", a: "It depends on the size of the carpet, its fibre and how dirty or stained it is. Send a photo and the rough size on WhatsApp and we reply with a free quote." },
      { q: "Can I book for the same day in Al Qusais?", a: "Same-day slots are often available. Message us on WhatsApp with your building name and a photo, and we tell you the first free time." },
      { q: "Do you clean rugs in Al Qusais villas?", a: "Yes. Wool, viscose, machine-made and handmade Persian rugs are cleaned at your villa with a method that suits each one." },
      { q: "Are your cleaning products safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets." },
    ],
    updated: "2026-12-04",
  },
  {
    slug: "bur-dubai",
    parent: "dubai",
    name: "Bur Dubai",
    altNames: ["Al Karama", "Mankhool", "Al Raffa"],
    title: "Carpet Cleaning Bur Dubai & Karama | At Your Home",
    metaDesc: "Carpet and rug cleaning in Bur Dubai, Karama, Mankhool and Al Raffa: older flats, fitted carpet and rugs, cleaned at your home. Free quote on WhatsApp.",
    h1: "Carpet Cleaning in Bur Dubai & Karama",
    intro: "Carpet and rug cleaning in Bur Dubai — Al Raffa, Mankhool, Al Karama, Oud Metha and the streets around Al Fahidi. Our trained, background-checked team comes up to your flat and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Older buildings", "Family flats", "Rugs", "Same-day slots"],
    seeAlso: [
      { before: "Want your carpets washed at home? See", label: "Carpet washing in Dubai", href: "/services/carpet-cleaning" },
    ],
    highlights: [
      { t: "We come up to you", d: "Portable machines go up in the lift or stairs — nothing leaves the building." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products that are safe for children and pets." },
      { t: "Free quote on WhatsApp", d: "Send a photo and the rough size. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Old fitted carpet in Bur Dubai flats",
        fig: "strip",
        paras: [
          "Bur Dubai, Karama and Mankhool have many older apartment buildings where the same fitted carpet has been down for years and through several tenants. Years of sand, dust and spills pack the pile flat, the walkways turn dark grey, and the carpet smells stale even after vacuuming.",
          "A deep shampoo and rinse brings much of that back. We vacuum out the sand, [treat stains and spots](/services/stain-removal), work a cleaning shampoo into the pile with a rotary machine, then extract the dirty water so the carpet is clean down to the base.",
        ],
      },
      {
        h2: "Busy streets, dust and smells",
        paras: [
          "These are some of the busiest streets in the city: traffic, shops and restaurants on the ground floor mean dust and cooking smells find their way into the flats above. Where a carpet still smells after a deep clean, we add [odour treatment](/services/odor-removal) to deal with the source.",
          "Older buildings sometimes have narrow stairs or small lifts. Our machines are portable, so we can reach most flats; tell us the building and floor when you book.",
        ],
      },
      {
        h2: "Rugs and moving out",
        fig: "rug",
        paras: [
          "Living-room and prayer rugs are checked for fibre and colour first and cleaned with a method that suits them ([rug cleaning](/services/rug-cleaning)). Tenants moving out of a Bur Dubai or Karama flat can send photos of each room on WhatsApp for one quote before handing back the keys.",
        ],
      },
    ],
    clip: "fitted",
    heroPair: "deep",
    pairs: ["shampoo", "spot"],
    nearby: ["Al Karama", "Mankhool", "Al Raffa", "Oud Metha", "Al Jafiliya", "Deira"],
    faqs: [
      { q: "Do you offer carpet cleaning in Bur Dubai?", a: "Yes. We clean carpets and rugs in flats across Bur Dubai, Al Raffa, Mankhool, Al Karama and Oud Metha. Our team comes up to your flat and cleans on site." },
      { q: "Can you clean an old, very dirty carpet?", a: "Usually it improves a lot. A deep shampoo and extraction lifts packed-down dirt and brings back much of the colour; we tell you honestly from the photos what to expect." },
      { q: "How much does carpet cleaning cost in Bur Dubai or Karama?", a: "It depends on the size of the carpet, its fibre and how dirty it is. Send a photo and the rough size on WhatsApp and we reply with a free quote." },
      { q: "My building has no big lift — can you still come?", a: "Usually yes. Our machines are portable. Tell us the building and floor when you book and we plan the visit." },
      { q: "Can I book for the same day in Bur Dubai?", a: "Same-day slots are often available. Message us on WhatsApp with your area and a photo, and we tell you the first free time." },
    ],
    updated: "2026-12-04",
  },
  {
    slug: "downtown-dubai",
    parent: "dubai",
    name: "Downtown Dubai",
    altNames: ["Downtown", "Business Bay"],
    title: "Carpet Cleaning Downtown Dubai & Business Bay",
    metaDesc: "Carpet and rug cleaning in Downtown Dubai and Business Bay: tower apartments, designer rugs and office carpets, cleaned on site. Free quote on WhatsApp.",
    h1: "Carpet Cleaning in Downtown Dubai & Business Bay",
    intro: "Carpet and rug cleaning in Downtown Dubai and Business Bay — high-rise apartments around the Burj Khalifa and Dubai Mall, designer and silk-look rugs, and office carpets in the Business Bay towers. Our trained, background-checked team comes up to you and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Tower apartments", "Designer rugs", "Offices", "Same-day slots"],
    seeAlso: [
      { before: "For offices and carpet tiles, see", label: "Office carpet cleaning", href: "/services/commercial-carpet-cleaning" },
    ],
    highlights: [
      { t: "We come up to you", d: "Portable machines go up in the service lift — nothing leaves the building." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home or office." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products that are safe for children and pets." },
      { t: "Free quote on WhatsApp", d: "Send a photo and the rough size. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Carpets and rugs in Downtown apartments",
        fig: "rug",
        paras: [
          "Most Downtown homes are tower apartments with hard floors and one or two statement rugs, plus fitted carpet in some bedrooms. Many of these rugs are viscose or silk-look, which lose their shine and can turn brown if they get too wet, so we check the fibre first and use very little water on them.",
          "Wool, machine-made and handmade Persian rugs each get their own method — see [rug cleaning](/services/rug-cleaning) and [Persian carpet cleaning](/services/persian-rug-cleaning-dubai). Fitted carpets are vacuumed, stain-treated and deep shampooed in place.",
        ],
      },
      {
        h2: "Building access in the towers",
        paras: [
          "Downtown and Business Bay towers have rules for contractors — the service lift, loading bay, parking and sometimes an access permit from building management. Tell us the building name and its rules when you book and we plan the visit around them.",
        ],
      },
      {
        h2: "Office carpets in Business Bay",
        fig: "office",
        paras: [
          "Business Bay offices have carpet tiles that get grey traffic lanes from reception to the meeting rooms, and coffee spills by the pantry. We clean office carpets on site and agree the visit time so it fits around your working day — see [office carpet cleaning](/services/commercial-carpet-cleaning).",
        ],
      },
    ],
    clip: "rug",
    pairs: ["spot", "extraction", "deep"],
    nearby: ["Business Bay", "DIFC", "Al Wasl", "City Walk", "Jumeirah", "Al Quoz"],
    faqs: [
      { q: "Do you offer carpet cleaning in Downtown Dubai?", a: "Yes. We clean carpets and rugs in Downtown Dubai and Business Bay apartments and offices. Our team comes up to you and cleans on site." },
      { q: "Can you clean a viscose or silk-look rug?", a: "Yes, with care. Viscose loses its shine and can brown if it gets too wet, so we check the fibre first and use a gentle, low-moisture method." },
      { q: "Do you clean office carpets in Business Bay?", a: "Yes. We clean office carpet tiles and agree the visit time with you so the work fits around your working day." },
      { q: "Can your team get into my tower?", a: "Tell us the building name and any rules for contractors, such as the service lift, parking or an access permit. We plan the visit around them; our machines are portable." },
      { q: "How much does carpet cleaning cost in Downtown Dubai?", a: "It depends on the size of the carpet or rug, its fibre and how dirty it is. Send a photo on WhatsApp and we reply with a free quote." },
    ],
    updated: "2026-12-04",
  },
  {
    slug: "al-jurf",
    parent: "ajman",
    name: "Al Jurf",
    altNames: ["Al Jurf 1", "Al Jurf 2", "Al Jurf 3", "Al Jurf Industrial"],
    title: "Carpet Cleaning Al Jurf Ajman | Flats, Villas & Offices",
    metaDesc: "Carpet and rug cleaning in Al Jurf, Ajman: apartments, townhouses, villas and offices near Ajman City Centre, cleaned at your place. Free WhatsApp quote.",
    h1: "Carpet Cleaning in Al Jurf, Ajman",
    intro: "Carpet and rug cleaning in Al Jurf, Ajman — apartment buildings, townhouses and villas near Ajman City Centre, plus offices and staff accommodation in the commercial blocks. Our trained, background-checked team comes to you and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Flats & townhouses", "Villas", "Offices", "Same-day slots"],
    seeAlso: [
      { before: "For offices and shops, see", label: "Office carpet cleaning", href: "/services/commercial-carpet-cleaning" },
    ],
    highlights: [
      { t: "We come to you", d: "Flats, townhouses, villas and offices across Al Jurf — the carpet is cleaned where it lies." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home or office." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products that are safe for children and pets." },
      { t: "Free quote on WhatsApp", d: "Send a photo and the rough size. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Carpet cleaning in Al Jurf homes",
        fig: "strip",
        paras: [
          "Al Jurf mixes apartment buildings, townhouses and villas, close to Ajman City Centre and the main roads towards Sharjah and Umm Al Quwain. That means more space than a tower flat: carpet in the bedrooms, a big rug in the lounge and often a carpeted majlis.",
          "Open plots and road works nearby send fine sand in through doors and on shoes, and with the AC running most of the year it settles deep in the pile. We vacuum out the loose sand first, [treat stains and spots](/services/stain-removal), then deep shampoo and rinse every carpet with our extraction machine so the dirt comes out with the water.",
        ],
      },
      {
        h2: "Rugs and majlis carpets",
        fig: "rug",
        paras: [
          "Rugs are vacuumed on both sides to get the sand out of the base, then cleaned with a method that suits the fibre — wool, viscose, machine-made or handmade Persian ([rug cleaning](/services/rug-cleaning), [Persian carpet cleaning](/services/persian-rug-cleaning-dubai)). Handmade rugs get a dye test and a gentle low-moisture wash.",
        ],
      },
      {
        h2: "Offices and staff accommodation",
        paras: [
          "Al Jurf also has commercial blocks with offices, shops and staff housing, where carpet is used all day. We agree the visit time with you so the cleaning fits around your working day, and clean room by room in shared accommodation. See [office carpet cleaning](/services/commercial-carpet-cleaning).",
        ],
      },
    ],
    clip: "stairClose",
    pairs: ["extraction", "shampoo", "deep"],
    nearby: ["Al Hamidiya", "Al Nuaimiya", "Al Rashidiya", "Al Rawda", "Emirates City", "Ajman City Centre area"],
    faqs: [
      { q: "Do you offer carpet cleaning in Al Jurf, Ajman?", a: "Yes. We clean fitted carpets, rugs and majlis carpets in flats, townhouses, villas and offices across Al Jurf. Our team comes to you and cleans on site." },
      { q: "How much does carpet cleaning cost in Al Jurf?", a: "It depends on the size of the carpet, its fibre and how dirty it is. Send a photo and the rough size on WhatsApp and we reply with a free quote." },
      { q: "Can you clean office carpets in Al Jurf?", a: "Yes. We clean office carpets and agree the visit time with you so the work fits around your working day." },
      { q: "Can I book for the same day?", a: "Same-day slots are often available. Message us on WhatsApp with your location and a photo, and we tell you the first free time." },
      { q: "Are your cleaning products safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets." },
    ],
    updated: "2026-12-04",
  },
  {
    slug: "al-barsha",
    parent: "dubai",
    name: "Al Barsha",
    altNames: ["Barsha Heights", "Al Barsha South", "Al Barsha 1", "Al Barsha 2", "Al Barsha 3"],
    title: "Carpet Cleaning Al Barsha Dubai | Villas, Flats & Rugs",
    metaDesc: "Carpet and rug cleaning in Al Barsha, Dubai: villas, Barsha Heights flats and Al Barsha South homes near Mall of the Emirates. Free WhatsApp quote.",
    h1: "Carpet Cleaning in Al Barsha, Dubai",
    intro: "Carpet and rug cleaning in Al Barsha, Dubai — the villas of Al Barsha 1, 2 and 3, the family flats of Barsha Heights and the homes of Al Barsha South, around Mall of the Emirates. Our trained, background-checked team comes to you and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Villas", "Barsha Heights flats", "Large rugs", "Same-day slots"],
    seeAlso: [
      { before: "Want your carpets washed at home? See", label: "Carpet washing in Dubai", href: "/services/carpet-cleaning" },
    ],
    highlights: [
      { t: "We come to you", d: "Villas, townhouses and flats across Al Barsha — every room in one visit." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products that are safe for children and pets." },
      { t: "Free quote on WhatsApp", d: "Send photos of each room. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Villa carpets in Al Barsha 1, 2 and 3",
        fig: "strip",
        paras: [
          "Al Barsha is one of Dubai's established villa areas, with family homes on quiet streets close to Mall of the Emirates and Sheikh Zayed Road. Villas here have far more carpet than a flat: fitted carpet in the bedrooms and on the stairs, a large rug in the living room and often a carpeted majlis.",
          "Children, guests and pets mean stains and packed-down walkways. We vacuum out the sand first, [treat stains and spots](/services/stain-removal), then deep shampoo each carpet and rinse it with our extraction machine so the dirt comes out with the water. Stairs and landings are done by hand, and every room can be done in one visit.",
        ],
      },
      {
        h2: "Barsha Heights and Al Barsha South flats",
        paras: [
          "Barsha Heights towers and the newer buildings of Al Barsha South have compact flats where the same carpet is used every day. Cooking smells and humid air stay in the pile with the windows closed; where a carpet still smells after cleaning, we add [odour treatment](/services/odor-removal) to deal with the source.",
          "Tell us the building name when you book, and anything the management asks of contractors, such as which lift to use or where to park. Our machines are portable and go up in the lift.",
        ],
      },
      {
        h2: "Large rugs and Persian carpets",
        fig: "rug",
        paras: [
          "Many Barsha villas have big wool or handmade rugs. We vacuum both sides so the sand at the base is out, then clean each rug with a method that suits its fibre. Handmade Persian rugs get a dye test on a hidden corner and a gentle low-moisture wash ([Persian carpet cleaning](/services/persian-rug-cleaning-dubai)); viscose rugs, which brown if they get too wet, are cleaned with very little water.",
        ],
      },
    ],
    clip: "rugLounge",
    pairs: ["spot", "shampoo", "extraction"],
    nearby: ["Al Sufouh", "Umm Suqeim", "Dubai Internet City", "Al Quoz", "Jumeirah", "Dubai Marina"],
    faqs: [
      { q: "Do you offer carpet cleaning in Al Barsha, Dubai?", a: "Yes. We clean fitted carpets, stairs, large rugs, Persian rugs and majlis carpets in villas, townhouses and flats across Al Barsha 1, 2 and 3, Al Barsha South and Barsha Heights." },
      { q: "Can you clean all the carpets in a villa in one visit?", a: "Yes. Send photos of each room on WhatsApp and we quote for the whole villa, then clean every room, the stairs and the rugs in the same visit." },
      { q: "How much does carpet cleaning cost in Al Barsha?", a: "It depends on how many rooms and rugs there are, the fibre and how dirty they are. Send photos on WhatsApp and we reply with a free quote." },
      { q: "Can your team get into my Barsha Heights building?", a: "Tell us the building name and any rules for contractors when you book. We plan the visit around them; our machines are portable." },
      { q: "Can I book for the same day in Al Barsha?", a: "Same-day slots are often available. Message us on WhatsApp with your location and a photo, and we tell you the first free time." },
    ],
    updated: "2026-12-04",
  },
  {
    slug: "mirdif",
    parent: "dubai",
    name: "Mirdif",
    altNames: ["Uptown Mirdif", "Mirdif Hills", "Al Mizhar"],
    title: "Carpet Cleaning Mirdif Dubai | Villas, Majlis & Rugs",
    metaDesc: "Carpet and rug cleaning in Mirdif, Dubai: family villas, majlis carpets and big rugs in Mirdif, Uptown Mirdif and Al Mizhar, at your home. Free quote.",
    h1: "Carpet Cleaning in Mirdif, Dubai",
    intro: "Carpet and rug cleaning in Mirdif, Dubai — the family villas of Mirdif, Uptown Mirdif and Al Mizhar, with big living-room rugs, carpeted majlis rooms and fitted carpet in the bedrooms. Our trained, background-checked team comes to your villa and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Family villas", "Majlis carpets", "Large rugs", "Same-day slots"],
    seeAlso: [
      { before: "For Persian and handmade rugs, see", label: "Persian carpet cleaning", href: "/services/persian-rug-cleaning-dubai" },
    ],
    highlights: [
      { t: "We come to your villa", d: "Every room in one visit — the carpets are cleaned where they lie." },
      { t: "Trained, checked team", d: "Every cleaner is trained and background-checked before they enter your home." },
      { t: "Safe for kids & pets", d: "Eco-friendly cleaning products that are safe for children and pets." },
      { t: "Free quote on WhatsApp", d: "Send photos of each room. Same-day slots are often available." },
    ],
    sections: [
      {
        h2: "Carpet cleaning in Mirdif villas",
        fig: "strip",
        paras: [
          "Mirdif is a family area of villas and townhouses east of Dubai International Airport, where many homes have three or four bedrooms, a lounge and a majlis. The result is a lot of carpet used by children, relatives and guests all week.",
          "Fine sand and dust from the nearby open land and roads settle deep in the pile and the walkways go grey. We vacuum out the sand, [treat stains and spots](/services/stain-removal), then deep shampoo each carpet and extract the dirty water so it comes out clean down to the base. Stairs and landings are done by hand.",
        ],
      },
      {
        h2: "Majlis carpets and large rugs",
        fig: "rug",
        paras: [
          "The majlis carpet sees guests, coffee and food, and living-room rugs are large and heavy. Rugs are vacuumed on both sides, then cleaned with a method that suits the fibre — wool, viscose, machine-made or handmade Persian. Handmade rugs get a dye test and a gentle low-moisture wash; see [rug cleaning](/services/rug-cleaning).",
        ],
      },
      {
        h2: "Children, pets and Ramadan",
        paras: [
          "Children's drinks and pet accidents leave stains that come back as dark patches if they are not treated at the source; we treat each stain with a product that suits it and add [odour treatment](/services/odor-removal) where a smell has soaked into the backing. Many Mirdif families book a whole-home carpet clean before Ramadan or before guests arrive — send photos of each room on WhatsApp for one quote.",
        ],
      },
    ],
    clip: "fitted",
    heroPair: "spot",
    pairs: ["deep", "shampoo", "extraction"],
    nearby: ["Uptown Mirdif", "Mirdif Hills", "Al Mizhar", "Al Warqa", "Al Qusais", "Muhaisnah"],
    faqs: [
      { q: "Do you offer carpet cleaning in Mirdif, Dubai?", a: "Yes. We clean fitted carpets, stairs, large rugs, Persian rugs and majlis carpets in villas and townhouses across Mirdif, Uptown Mirdif and Al Mizhar. Our team comes to your villa and cleans on site." },
      { q: "Can you clean all the carpets in my villa in one visit?", a: "Yes. Send photos of each room on WhatsApp and we quote for the whole villa, then clean every room, the stairs and the rugs in the same visit." },
      { q: "How much does carpet cleaning cost in Mirdif?", a: "It depends on how many rooms and rugs there are, the fibre and how dirty they are. Send photos on WhatsApp and we reply with a free quote." },
      { q: "Can I book for the same day in Mirdif?", a: "Same-day slots are often available. Message us on WhatsApp with your location and a photo, and we tell you the first free time." },
      { q: "Are your cleaning products safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets." },
    ],
    updated: "2026-12-04",
  },
];

export function getArea(parent: string, slug: string): Area | undefined {
  return AREAS.find((a) => a.parent === parent && a.slug === slug);
}

export function areasFor(parent: string): Area[] {
  return AREAS.filter((a) => a.parent === parent);
}

export function areaPath(a: Area): string {
  return `/locations/${a.parent}/${a.slug}`;
}
