// "Quick answer" box shown right under the hero of service, emirate and area
// pages: a direct, self-contained answer that search and AI assistants can
// quote. Confirmed facts only (at the customer's place, trained and
// background-checked team, eco-friendly products safe for kids and pets,
// same-day slots often available, free quote on WhatsApp). No prices,
// guarantees, response times or dry times. Carpets and rugs only.

const END = "Send a photo and the rough size on WhatsApp for a free quote; same-day slots are often available.";

export const QUICK: Record<string, string> = {
  // ---- services
  "service:carpet-cleaning":
    `Carpet washing, also called carpet shampooing or deep carpet cleaning, is a deep shampoo of the carpet followed by a rinse and extraction that pulls the dirt and dirty water out of the pile. Al Haya does it at your home or office in Dubai, Sharjah, Ajman and across the UAE, so fitted carpets stay where they are. ${END}`,
  "service:stain-removal":
    `Carpet stain removal means treating each stain (coffee, tea, karak, food, ink, pet marks) with a product that suits it, then cleaning the whole carpet so the treated spot does not look brighter than the rest. Al Haya does it at your home or office across the UAE. Send a photo of the stain on WhatsApp for a free quote.`,
  "service:odor-removal":
    `Carpet odour removal treats the source of the smell — damp, food, smoke or pet urine in the pile and backing — instead of covering it with perfume. Al Haya deep cleans the carpet and adds odour treatment where needed, at your home or office across the UAE. Send a photo and describe the smell on WhatsApp for a free quote.`,
  "service:rug-cleaning":
    `Rug cleaning at home: Al Haya checks the fibre and colours of each wool, shaggy, silk-look or machine-made rug first, then cleans it with a method that suits that rug — in Dubai, Sharjah, Ajman and across the UAE. Handmade Persian rugs have their own page. ${END}`,
  "service:persian-rug-cleaning-dubai":
    `Persian and handmade carpets need a dye test on a hidden corner, a gentle low-moisture wash and care for the fringe. Al Haya cleans them at your home in Dubai, Sharjah, Ajman and across the UAE. Send a photo of the rug, a photo of its back corner and the rough size on WhatsApp for a free quote.`,
  "service:commercial-carpet-cleaning":
    `Office carpet cleaning: Al Haya cleans carpet tiles and fitted office carpet on site and agrees the visit time with you so the work fits around your working day, in offices, showrooms, clinics and hotels across the UAE. Send photos of the area and its rough size on WhatsApp for a free quote.`,

  // ---- emirate pages
  "location:dubai":
    `Al Haya cleans carpets and rugs at homes, villas and offices across Dubai — Marina, JLT, Downtown, Jumeirah, Business Bay, Deira, Al Barsha and more. A trained, background-checked team comes to you. ${END}`,
  "location:sharjah":
    `Al Haya cleans carpets and rugs at homes and offices across Sharjah — Al Nahda, Al Taawun, Al Khan, Al Majaz, Muwaileh and more. A trained, background-checked team comes to you and cleans on site. ${END}`,
  "location:ajman":
    `Al Haya cleans carpets and rugs at flats, villas and offices across Ajman — Al Nuaimiya, Al Rashidiya, Al Jurf, the Corniche, Al Rawda, Al Yasmeen and more. A trained, background-checked team comes to you and cleans on site. ${END}`,
  "location:abu-dhabi":
    `Al Haya cleans carpets and rugs at homes, villas and offices across Abu Dhabi — Khalifa City, MBZ City, Al Reem, Yas, Saadiyat, the city centre, Mussafah and Al Ain. A trained, background-checked team comes to you. ${END}`,
  "location:ras-al-khaimah":
    `Al Haya cleans carpets and rugs at villas, apartments and offices across Ras Al Khaimah, including RAK City, Al Hamra and Mina Al Arab. A trained, background-checked team comes to you. ${END}`,
  "location:umm-al-quwain":
    `Al Haya cleans carpets and rugs at homes and offices across Umm Al Quwain, including UAQ City, Al Salamah and Al Raas. A trained, background-checked team comes to you. ${END}`,
  "location:fujairah":
    `Al Haya cleans carpets and rugs at homes, villas and offices across Fujairah and the east coast, including Fujairah City, Al Faseel and Khor Fakkan. A trained, background-checked team comes to you. ${END}`,
  "location:dibba":
    `Al Haya cleans carpets and rugs at homes and villas in Dibba, covering both Dibba Al-Fujairah and Dibba Al-Hisn. A trained, background-checked team comes to you. ${END}`,

  // ---- area pages
  "area:abu-dhabi/mussafah":
    `Al Haya cleans carpets and rugs in Mussafah: family homes in Shabiya, offices and showrooms in the industrial area, and staff accommodation. The team comes to you and cleans on site. ${END}`,
  "area:abu-dhabi/khalifa-city":
    `Al Haya cleans villa carpets, large rugs, Persian rugs and majlis carpets in Khalifa City, Abu Dhabi — every room in one visit, at your villa. ${END}`,
  "area:dubai/dubai-marina":
    `Al Haya cleans carpets and rugs in Dubai Marina and JBR tower flats and holiday homes. The team brings portable machines up to your flat; tell us the building name and its contractor rules when you book. ${END}`,
  "area:dubai/al-qusais":
    `Al Haya cleans carpets and rugs in Al Qusais flats and villas, including Muhaisnah and Al Twar, at your home. ${END}`,
  "area:dubai/bur-dubai":
    `Al Haya cleans fitted carpets and rugs in Bur Dubai, Karama, Mankhool and Al Raffa flats, including older buildings with small lifts, since our machines are portable. ${END}`,
  "area:dubai/downtown-dubai":
    `Al Haya cleans carpets, viscose and silk-look rugs and office carpet tiles in Downtown Dubai and Business Bay towers, planned around each building's contractor rules. ${END}`,
  "area:sharjah/al-nahda":
    `Al Haya cleans carpets and rugs in Al Nahda, Sharjah — tower flats around Sahara Centre and the Dubai border — at your home. ${END}`,
  "area:sharjah/muwaileh":
    `Al Haya cleans carpets and rugs in Muwaileh, Sharjah — flats near University City, villas in Muwaileh Suburb and homes towards Al Zahia — including move-in and move-out cleans. ${END}`,
  "area:sharjah/al-taawun":
    `Al Haya cleans carpets and rugs in Al Taawun and Al Khan, Sharjah, including humid lagoon-side flats where damp smells collect. ${END}`,
  "area:sharjah/al-majaz":
    `Al Haya cleans carpets, rugs and majlis carpets in Al Majaz, Sharjah, around Khalid Lagoon and towards Al Qasimia, at your home. ${END}`,
  "area:ajman/al-nuaimiya":
    `Al Haya cleans fitted carpets and rugs in Al Nuaimiya, Ajman — the Nuaimiya Towers and family buildings near the Sharjah border — at your home. ${END}`,
  "area:ajman/al-jurf":
    `Al Haya cleans carpets and rugs in Al Jurf, Ajman — flats, townhouses, villas and offices near Ajman City Centre — at your place. ${END}`,
  "area:dubai/al-barsha":
    `Al Haya cleans villa carpets, stairs, large rugs and Persian rugs in Al Barsha 1, 2 and 3, Al Barsha South and Barsha Heights flats — every room in one visit. ${END}`,
  "area:dubai/mirdif":
    `Al Haya cleans fitted carpets, majlis carpets and large rugs in Mirdif, Uptown Mirdif and Al Mizhar villas — every room in one visit, at your home. ${END}`,
  "area:ajman/al-rashidiya":
    `Al Haya cleans carpets and rugs in Al Rashidiya, Ajman — the Rashidiya Towers and flats near the Corniche — including damp-smell treatment. ${END}`,
};
