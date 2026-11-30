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
  clip: "rug" | "fitted" | "office";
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
    metaDesc: "Carpet, rug and sofa cleaning in Mussafah (Musaffah), Abu Dhabi: Shabiya homes, industrial-area offices and staff housing. Free quote on WhatsApp.",
    h1: "Carpet Cleaning in Mussafah, Abu Dhabi",
    intro: "Carpet, rug and sofa cleaning in Mussafah (Musaffah) — at family homes in Shabiya, offices and showrooms in the industrial area, and staff accommodation. Our trained, background-checked team comes to you and cleans on site with eco-friendly products that are safe for children and pets.",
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
          "A deep clean fixes this. We vacuum out the loose dust first, [treat stains and spots](/services/stain-removal), then shampoo the carpet and extract the dirty water with our machines, so the dust comes out instead of being pushed further down. Rugs get the same care, and we can clean the sofa or majlis cushions in the same visit.",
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
          "Mussafah has many staff accommodation buildings. Where several people share a room, carpets and sofas are used all day and night, and dust, sweat and food quickly turn into odours. Simply spraying air freshener does not help for long.",
          "For shared accommodation we combine deep shampoo cleaning with [odour treatment](/services/odor-removal), working room by room so the building stays in use. Companies managing several buildings can send us the list of rooms on WhatsApp for one quote.",
        ],
      },
      {
        h2: "Rug and sofa cleaning in Mussafah",
        fig: "rug",
        paras: [
          "Many Mussafah homes have wool, Persian-style or machine-made rugs that need gentler handling than fitted carpet. We check the fibre and colours before cleaning and choose the method to suit the rug — more on our [rug cleaning](/services/rug-cleaning) page. Fabric sofas, dining chairs and majlis seating are cleaned on site with upholstery tools (see [sofa and upholstery cleaning](/services/sofa-upholstery-cleaning)).",
        ],
      },
    ],
    clip: "office",
    pairs: ["deep", "shampoo", "spot"],
    nearby: ["Mohamed Bin Zayed City", "Khalifa City", "Shakhbout City", "Al Shamkha", "Baniyas", "Abu Dhabi City"],
    faqs: [
      { q: "Do you offer carpet cleaning in Mussafah, Abu Dhabi?", a: "Yes. We clean carpets, rugs and sofas at homes in Mussafah Shabiya, at offices, showrooms and warehouse offices in the industrial area, and in staff accommodation. Our team comes to your place and cleans on site." },
      { q: "How much does carpet cleaning cost in Mussafah?", a: "It depends on the size of the carpet, its fibre and how dusty or stained it is. Send a photo and the rough size on WhatsApp and we reply with a free quote for your carpet in Mussafah." },
      { q: "Can you clean office carpets in the Mussafah industrial area?", a: "Yes. We clean office, showroom and warehouse-office carpets, including carpet tiles with oil and grease tracked in from workshops. Tell us your working hours and we agree a visit time that suits you." },
      { q: "Do you clean sofas and rugs in Mussafah as well?", a: "Yes. Rugs, fabric sofas, dining chairs and majlis seating can be cleaned in the same visit as your carpets." },
      { q: "Can I book carpet cleaning in Mussafah for the same day?", a: "Same-day slots are often available. Message us on WhatsApp with your location in Mussafah and a photo of the carpet, and we tell you the first free time." },
      { q: "Are your cleaning products safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets." },
    ],
    updated: "2026-11-25",
  },
  {
    slug: "dubai-marina",
    parent: "dubai",
    name: "Dubai Marina",
    title: "Carpet Cleaning Dubai Marina | Apartments & Holiday Homes",
    metaDesc: "Carpet, rug and sofa cleaning in Dubai Marina and JBR towers: apartments, holiday homes and offices, cleaned on site. Free quote on WhatsApp.",
    h1: "Carpet Cleaning in Dubai Marina",
    intro: "Carpet, rug and sofa cleaning in Dubai Marina and JBR — tower apartments, furnished holiday homes and offices. Our trained, background-checked team comes up to your flat and cleans on site with eco-friendly products that are safe for children and pets.",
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
          "Marina layouts are compact, so sofas, beds and rugs sit in the same place on the carpet all year. The walkway from the door to the kitchen and balcony goes grey first, and the carpet under the furniture hides dust you only see when the room is moved around.",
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
          "Dubai Marina and JBR have a large number of furnished holiday homes and rented flats. Carpets and sofas in these homes get far more use than in a family home, and every new guest notices a stain or a smell. Between bookings, a deep clean of the carpets and sofa keeps the flat looking the way it does in the photos.",
          "Tenants moving out often need the carpets cleaned before handing the keys back, and landlords before new tenants move in. For smoke, pet or damp smells we add [odour treatment](/services/odor-removal). Property managers with several units can send the list on WhatsApp for one quote.",
        ],
      },
      {
        h2: "Rugs and sofas in Dubai Marina",
        fig: "rug",
        paras: [
          "Marina apartments often have a statement rug in the living room — wool, Persian-style or viscose, which looks like silk. Viscose rugs lose their shine and can turn brown if they get too wet, so we check the fibre and colours before cleaning and choose a gentle method for each rug. More on our [rug cleaning](/services/rug-cleaning) page.",
          "Fabric sofas, dining chairs and cushions are cleaned on site in the same visit (see [sofa and upholstery cleaning](/services/sofa-upholstery-cleaning)).",
        ],
      },
    ],
    clip: "fitted",
    pairs: ["extraction", "spot", "shampoo"],
    nearby: ["JBR", "JLT", "Dubai Media City", "Dubai Internet City", "Al Sufouh", "Palm Jumeirah", "Bluewaters Island", "Emirates Hills"],
    faqs: [
      { q: "Do you offer carpet cleaning in Dubai Marina?", a: "Yes. We clean carpets, rugs and sofas in Dubai Marina and JBR apartments, holiday homes and offices. Our team comes up to your flat and cleans on site." },
      { q: "How much does carpet cleaning cost in Dubai Marina?", a: "It depends on the size of the carpet, its fibre and how dirty or stained it is. Send a photo and the rough size on WhatsApp and we reply with a free quote for your flat in Dubai Marina." },
      { q: "Can your team get into my Marina tower?", a: "Tell us the building name when you book, along with any rules the management has for contractors, such as the service lift, parking or an access permit. We plan the visit around them. Our machines are portable and go up in the service lift." },
      { q: "Do you clean holiday homes and rented flats between guests or tenants?", a: "Yes. We deep clean carpets and sofas in holiday homes between bookings, and in rented flats before move-out or move-in. Property managers can send the list of units on WhatsApp for one quote." },
      { q: "Can I book carpet cleaning in Dubai Marina for the same day?", a: "Same-day slots are often available. Message us on WhatsApp with your building name and a photo of the carpet, and we tell you the first free time." },
      { q: "Can you clean a viscose rug?", a: "Yes, with care. Viscose (art silk) rugs lose their shine and can turn brown if they get too wet, so we check the fibre first and use a gentle method that suits the rug." },
    ],
    updated: "2026-11-26",
  },
  {
    slug: "al-nahda",
    parent: "sharjah",
    name: "Al Nahda",
    title: "Carpet & Sofa Cleaning Al Nahda Sharjah | At Your Home",
    metaDesc: "Carpet, sofa and rug cleaning in Al Nahda, Sharjah: apartments and family flats near Sahara Centre, cleaned at your home. Free quote on WhatsApp.",
    h1: "Carpet & Sofa Cleaning in Al Nahda, Sharjah",
    intro: "Carpet, sofa and rug cleaning in Al Nahda, Sharjah — the tower apartments and family flats around Sahara Centre and the Dubai border. Our trained, background-checked team comes up to your flat and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Apartments", "Family flats", "Sofas & carpets", "Same-day slots"],
    seeAlso: [
      { before: "For sofas, armchairs and majlis seating, see", label: "Sofa and upholstery cleaning", href: "/services/sofa-upholstery-cleaning" },
    ],
    highlights: [
      { t: "We come up to you", d: "Portable machines go up in the lift, so carpets and sofas are cleaned in your flat." },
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
        h2: "Sofa cleaning in Al Nahda",
        paras: [
          "In a busy family flat the sofa is used for everything — eating, sleeping, guests and children playing. Fabric sofas collect body oil on the arms and headrests, food and karak spills on the seats, and dust in the seams, and light fabrics turn dull within months.",
          "We clean fabric sofas, armchairs and dining chairs at your home: the cushions and crevices are vacuumed, stains are treated first, then the fabric is cleaned with upholstery tools and the dirty water is taken back out. The carpets and the sofa can be done in the same visit. More on our [sofa and upholstery cleaning](/services/sofa-upholstery-cleaning) page.",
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
    clip: "fitted",
    pairs: ["shampoo", "spot", "extraction"],
    nearby: ["Al Taawun", "Al Khan", "Al Qasimia", "Muwaileh", "Al Nahda (Dubai)", "Al Qusais", "Al Mamzar"],
    faqs: [
      { q: "Do you offer carpet cleaning in Al Nahda, Sharjah?", a: "Yes. We clean carpets, rugs and sofas in apartments and family flats across Al Nahda, Sharjah, including the towers around Sahara Centre. Our team comes up to your flat and cleans on site." },
      { q: "How much does carpet or sofa cleaning cost in Al Nahda?", a: "It depends on the size of the carpet or sofa, the fabric and how dirty or stained it is. Send a photo on WhatsApp and we reply with a free quote for your flat in Al Nahda." },
      { q: "Can you clean my sofa and carpets in one visit?", a: "Yes. Carpets, rugs, sofas and dining chairs can all be cleaned in the same visit to your Al Nahda flat." },
      { q: "Can I book for the same day in Al Nahda?", a: "Same-day slots are often available. Message us on WhatsApp with your building name and a photo, and we tell you the first free time." },
      { q: "Do you also cover Al Nahda in Dubai?", a: "Yes. We clean in both Al Nahda Sharjah and Al Nahda Dubai, as well as nearby Al Qusais, Al Taawun and Al Khan." },
      { q: "Are your cleaning products safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets." },
    ],
    updated: "2026-11-30",
  },
  {
    slug: "muwaileh",
    parent: "sharjah",
    name: "Muwaileh",
    title: "Carpet Cleaning Muwaileh Sharjah | Apartments & Villas",
    metaDesc: "Carpet, rug and sofa cleaning in Muwaileh, Sharjah: apartments near University City, Muwaileh villas and Al Zahia homes, cleaned on site. Free quote.",
    h1: "Carpet Cleaning in Muwaileh, Sharjah",
    intro: "Carpet, rug and sofa cleaning in Muwaileh, Sharjah — newer apartment buildings near University City, villas in Muwaileh Suburb and family homes towards Al Zahia. Our trained, background-checked team comes to you and cleans on site with eco-friendly products that are safe for children and pets.",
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
          "Muwaileh Suburb and the newer communities towards Al Zahia have family villas and townhouses with bigger rooms, large living-room rugs and often a majlis with floor seating. These homes see a lot of fine desert sand, because the area is on the edge of the city.",
          "We vacuum both sides of rugs to get the sand out of the base, then clean each rug with a method that suits its fibre — wool, viscose, machine-made or a handmade Persian, which gets a dye test and a gentle low-moisture wash ([Persian carpet cleaning](/services/persian-rug-cleaning-dubai)). Majlis cushions and sofas are cleaned on site in the same visit.",
        ],
      },
      {
        h2: "Moving in or out of a Muwaileh flat",
        paras: [
          "With so many rented flats and student homes, a lot of our Muwaileh jobs are at move-out or move-in. A deep carpet clean before handing back the keys, or before your furniture arrives, removes the previous tenant's dust, stains and smells. For pet or smoke smells we add [odour treatment](/services/odor-removal).",
        ],
      },
    ],
    clip: "rug",
    pairs: ["spot", "shampoo", "deep"],
    nearby: ["University City", "Al Zahia", "Al Rahmaniya", "Al Nahda", "Al Taawun", "Industrial Area"],
    faqs: [
      { q: "Do you offer carpet cleaning in Muwaileh, Sharjah?", a: "Yes. We clean carpets, rugs and sofas in apartments in Muwaileh Commercial, villas in Muwaileh Suburb and homes towards Al Zahia and University City. Our team comes to you and cleans on site." },
      { q: "How much does carpet cleaning cost in Muwaileh?", a: "It depends on the size of the carpet, its fibre and how dirty or stained it is. Send a photo and the rough size on WhatsApp and we reply with a free quote." },
      { q: "Do you clean carpets before moving in or out?", a: "Yes. Send photos of each room on WhatsApp and we quote for the whole flat or villa, so the carpets are clean before you hand back the keys or move your furniture in." },
      { q: "Can you clean light-coloured carpet without leaving patches?", a: "Yes. We treat the stains first and then clean the whole carpet, so the cleaned areas do not stand out from the rest of the room." },
      { q: "Can I book for the same day in Muwaileh?", a: "Same-day slots are often available. Message us on WhatsApp with your location and a photo, and we tell you the first free time." },
      { q: "Are your cleaning products safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets." },
    ],
    updated: "2026-11-30",
  },
  {
    slug: "al-nuaimiya",
    parent: "ajman",
    name: "Al Nuaimiya",
    altNames: ["Al Nuaimia", "Nuaimiya"],
    title: "Carpet & Sofa Cleaning Al Nuaimiya Ajman | At Home",
    metaDesc: "Carpet, sofa and rug cleaning in Al Nuaimiya, Ajman: Nuaimiya Towers and family flats near the Sharjah border, cleaned at your home. Free WhatsApp quote.",
    h1: "Carpet & Sofa Cleaning in Al Nuaimiya, Ajman",
    intro: "Carpet, sofa and rug cleaning in Al Nuaimiya, Ajman — the Nuaimiya Towers, family flats and low-rise buildings close to the Sharjah border. Our trained, background-checked team comes up to your flat and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Apartments", "Family flats", "Sofas & carpets", "Same-day slots"],
    seeAlso: [
      { before: "For sofas, armchairs and majlis seating, see", label: "Sofa and upholstery cleaning", href: "/services/sofa-upholstery-cleaning" },
    ],
    highlights: [
      { t: "We come up to you", d: "Portable machines go up in the lift, so carpets and sofas are cleaned in your flat." },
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
        h2: "Sofa cleaning in Al Nuaimiya",
        paras: [
          "In a busy family flat the sofa is also the dining spot, the guest bed and the children's play area. Fabric sofas collect body oil on the arms, food and karak spills on the seats and dust in the seams.",
          "We clean fabric sofas, armchairs and dining chairs at your home: cushions and crevices are vacuumed, stains are treated first, then the fabric is cleaned with upholstery tools and the dirty water is taken back out. Carpets and sofa can be done in the same visit — see [sofa and upholstery cleaning](/services/sofa-upholstery-cleaning).",
        ],
      },
      {
        h2: "Rugs, mattresses and moving out",
        fig: "rug",
        paras: [
          "Living-room rugs are checked for fibre and colour first and cleaned with a method that suits them — more on our [rug cleaning](/services/rug-cleaning) page. For cooking, smoke or damp smells in closed-up flats we add [odour treatment](/services/odor-removal).",
          "Moving out of an Al Nuaimiya flat, or getting one ready for new tenants? Send photos of each room on WhatsApp and we quote for the whole flat in one go.",
        ],
      },
    ],
    clip: "fitted",
    pairs: ["shampoo", "spot", "extraction"],
    nearby: ["Al Rashidiya", "Al Jurf", "Al Rumailah", "Ajman Corniche", "Al Nahda (Sharjah)", "Al Khan (Sharjah)"],
    faqs: [
      { q: "Do you offer carpet cleaning in Al Nuaimiya, Ajman?", a: "Yes. We clean fitted carpets, rugs and sofas in the Nuaimiya Towers and the family buildings across Al Nuaimiya. Our team comes up to your flat and cleans on site." },
      { q: "How much does carpet or sofa cleaning cost in Al Nuaimiya?", a: "It depends on the size of the carpet or sofa, the fabric and how dirty or stained it is. Send a photo on WhatsApp and we reply with a free quote for your flat." },
      { q: "Can you clean my sofa and carpets in one visit?", a: "Yes. Carpets, rugs, sofas and dining chairs can all be cleaned in the same visit." },
      { q: "Can I book for the same day in Al Nuaimiya?", a: "Same-day slots are often available. Message us on WhatsApp with your building name and a photo, and we tell you the first free time." },
      { q: "Are your cleaning products safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets." },
    ],
    updated: "2026-11-30",
  },
  {
    slug: "al-rashidiya",
    parent: "ajman",
    name: "Al Rashidiya",
    altNames: ["Rashidiya", "Al Rashidiya Ajman"],
    title: "Carpet & Sofa Cleaning Al Rashidiya Ajman | At Home",
    metaDesc: "Carpet, sofa and rug cleaning in Al Rashidiya, Ajman: Rashidiya Towers and flats near the Corniche, cleaned at your home. Same-day slots, free quote.",
    h1: "Carpet & Sofa Cleaning in Al Rashidiya, Ajman",
    intro: "Carpet, sofa and rug cleaning in Al Rashidiya, Ajman — the Rashidiya Towers and apartment buildings between the Corniche and the city centre. Our trained, background-checked team comes up to your flat and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Tower apartments", "Near the Corniche", "Sofas & carpets", "Same-day slots"],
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
          "Compact layouts mean beds, sofas and rugs sit in the same place all year, so the carpet around them packs down and the walkways go grey. We vacuum the sand out first, [treat stains](/services/stain-removal), then deep shampoo and extract the carpet in place so it is clean down to the base, not just on the surface.",
        ],
      },
      {
        h2: "Sofas, rugs and damp smells",
        fig: "rug",
        paras: [
          "Fabric sofas and dining chairs are cleaned on site with upholstery tools, in the same visit as the carpets ([sofa and upholstery cleaning](/services/sofa-upholstery-cleaning)). Wool, viscose or Persian-style rugs get a fibre and colour check first and a gentle method that suits them.",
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
    pairs: ["extraction", "spot", "deep"],
    nearby: ["Ajman Corniche", "Al Nuaimiya", "Al Rumailah", "Al Bustan", "Al Nakhil", "Al Jurf"],
    faqs: [
      { q: "Do you offer carpet cleaning in Al Rashidiya, Ajman?", a: "Yes. We clean carpets, rugs and sofas in the Rashidiya Towers and the other apartment buildings across Al Rashidiya. Our team comes up to your flat and cleans on site." },
      { q: "How much does carpet cleaning cost in Al Rashidiya?", a: "It depends on the size of the carpet, its fibre and how dirty or stained it is. Send a photo and the rough size on WhatsApp and we reply with a free quote." },
      { q: "My carpet smells damp — can you fix it?", a: "Usually, yes. We deep clean and extract the carpet and add odour treatment where the smell comes from moisture, food or pets. Send a photo and tell us about the smell on WhatsApp." },
      { q: "Can I book for the same day in Al Rashidiya?", a: "Same-day slots are often available. Message us on WhatsApp with your building name and a photo, and we tell you the first free time." },
      { q: "Are your cleaning products safe for children and pets?", a: "Yes. We use eco-friendly cleaning products that are safe for children and pets." },
    ],
    updated: "2026-11-30",
  },
  {
    slug: "al-taawun",
    parent: "sharjah",
    name: "Al Taawun",
    altNames: ["Al Taawun & Al Khan", "Al Tawun"],
    title: "Carpet & Sofa Cleaning Al Taawun & Al Khan Sharjah",
    metaDesc: "Carpet, sofa and rug cleaning in Al Taawun and Al Khan, Sharjah: tower flats by the Expo Centre and the lagoon, cleaned at your home. Free WhatsApp quote.",
    h1: "Carpet & Sofa Cleaning in Al Taawun & Al Khan, Sharjah",
    intro: "Carpet, sofa and rug cleaning in Al Taawun and Al Khan, Sharjah — the tower apartments along Al Taawun Street, around Expo Centre Sharjah and the Al Khan lagoon. Our trained, background-checked team comes up to your flat and cleans on site with eco-friendly products that are safe for children and pets.",
    chips: ["Tower apartments", "Al Khan lagoon", "Sofas & carpets", "Same-day slots"],
    seeAlso: [
      { before: "For sofas, armchairs and majlis seating, see", label: "Sofa and upholstery cleaning", href: "/services/sofa-upholstery-cleaning" },
    ],
    highlights: [
      { t: "We come up to you", d: "Portable machines go up in the lift, so carpets and sofas are cleaned in your flat." },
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
        h2: "Sofas and rugs in Al Taawun and Al Khan",
        fig: "rug",
        paras: [
          "Fabric sofas, armchairs and dining chairs are cleaned at your home with upholstery tools, in the same visit as the carpets — see [sofa and upholstery cleaning](/services/sofa-upholstery-cleaning). Living-room rugs get a fibre and colour check first and a gentle method that suits them, including handmade and Persian rugs ([Persian carpet cleaning](/services/persian-rug-cleaning-dubai)).",
        ],
      },
    ],
    clip: "fitted",
    pairs: ["extraction", "shampoo", "spot"],
    nearby: ["Al Nahda", "Al Majaz", "Al Qasimia", "Al Mamzar (Dubai)", "Al Nahda (Dubai)", "Muwaileh"],
    faqs: [
      { q: "Do you offer carpet cleaning in Al Taawun, Sharjah?", a: "Yes. We clean carpets, rugs and sofas in the towers along Al Taawun Street and around Expo Centre Sharjah. Our team comes up to your flat and cleans on site." },
      { q: "Do you also cover Al Khan?", a: "Yes. We clean carpets, sofas and rugs in Al Khan flats and towers too, as well as nearby Al Majaz, Al Qasimia and Al Nahda." },
      { q: "How much does carpet or sofa cleaning cost in Al Taawun?", a: "It depends on the size of the carpet or sofa, the fabric and how dirty or stained it is. Send a photo on WhatsApp and we reply with a free quote." },
      { q: "My carpet smells damp — can you fix it?", a: "Usually, yes. We deep clean and extract the carpet and add odour treatment where the smell comes from moisture, food or pets. Send a photo and tell us about the smell on WhatsApp." },
      { q: "Can I book for the same day in Al Taawun or Al Khan?", a: "Same-day slots are often available. Message us on WhatsApp with your building name and a photo, and we tell you the first free time." },
    ],
    updated: "2026-11-30",
  },
  {
    slug: "al-majaz",
    parent: "sharjah",
    name: "Al Majaz",
    altNames: ["Al Majaz 1", "Al Majaz 2", "Al Majaz 3"],
    title: "Carpet & Sofa Cleaning Al Majaz Sharjah | At Your Home",
    metaDesc: "Carpet, sofa, rug and majlis cleaning in Al Majaz, Sharjah: flats by Khalid Lagoon and the Majaz Waterfront, cleaned at your home. Free WhatsApp quote.",
    h1: "Carpet & Sofa Cleaning in Al Majaz, Sharjah",
    intro: "Carpet, sofa, rug and majlis cleaning in Al Majaz, Sharjah — the apartment buildings around Khalid Lagoon and the Al Majaz Waterfront, and the family homes towards Al Qasimia. Our trained, background-checked team comes to you and cleans on site with eco-friendly products that are safe for children and pets.",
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
        h2: "Majlis, rugs and family homes",
        fig: "rug",
        paras: [
          "Al Majaz and neighbouring Al Qasimia have many family homes with a majlis room, floor cushions and handmade rugs. Majlis cushions and seating are cleaned on site with low-moisture methods that protect decorative fabric and embroidery.",
          "Handmade and Persian rugs get a dye test on a hidden corner and a gentle, low-moisture wash with the fringe combed straight ([Persian carpet cleaning](/services/persian-rug-cleaning-dubai)). Machine-made, wool and viscose rugs are cleaned with the method that suits each one ([rug cleaning](/services/rug-cleaning)).",
        ],
      },
      {
        h2: "Sofa cleaning in Al Majaz",
        paras: [
          "Fabric sofas, armchairs and dining chairs are cleaned at your home: cushions and seams are vacuumed, stains are treated first, then the fabric is cleaned with upholstery tools and the dirty water is taken back out. Carpets and sofas can be done in the same visit — see [sofa and upholstery cleaning](/services/sofa-upholstery-cleaning).",
        ],
      },
    ],
    clip: "rug",
    pairs: ["deep", "shampoo", "spot"],
    nearby: ["Al Qasimia", "Al Taawun", "Al Khan", "Al Nahda", "Abu Shagara", "Al Butina"],
    faqs: [
      { q: "Do you offer carpet cleaning in Al Majaz, Sharjah?", a: "Yes. We clean carpets, rugs, sofas and majlis seating in flats and family homes across Al Majaz 1, 2 and 3. Our team comes to you and cleans on site." },
      { q: "Do you clean majlis cushions in Al Majaz?", a: "Yes. Majlis cushions and floor seating are cleaned on site with low-moisture methods that protect decorative fabric." },
      { q: "Can you clean a Persian rug at my home in Al Majaz?", a: "Yes. We test the dyes on a hidden corner first, then clean the rug with a gentle low-moisture method and comb the fringe straight." },
      { q: "How much does carpet cleaning cost in Al Majaz?", a: "It depends on the size of the carpet, its fibre and how dirty or stained it is. Send a photo and the rough size on WhatsApp and we reply with a free quote." },
      { q: "Can I book for the same day in Al Majaz?", a: "Same-day slots are often available. Message us on WhatsApp with your location and a photo, and we tell you the first free time." },
    ],
    updated: "2026-11-30",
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
