export const BRAND = "Alhaya Cleaning Services";
export const SITE_URL = "https://www.carpetcleaningdubai.com";
export const EMAIL = "Madinatalhaya@gmail.com";

export const PHONE_DISPLAY = "055 127 5545";
export const PHONE_TEL = "+971551275545";
export const WHATSAPP = "971551275545";
export const WHATSAPP_MSG =
  "Hello, I need carpet cleaning services in Dubai.";

// GA4 measurement ID (G-XXXXXXXXXX). Leave empty until a GA4 property exists.
export const GA_ID = "G-3KKFHBNHCM";
export const HOURS = "Mon – Sat 9:00 AM – 10:00 PM";

export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61580891195349";
export const LINKEDIN_URL = "https://www.linkedin.com/in/madinat-al-haya-building-cleaning-services-70a3363b4?originalSubdomain=ae";

export interface Emirate {
  slug: string;
  name: string;
  ar: string;
  priority: boolean; // true = primary ranking target (Dubai, Sharjah, Ajman)
}

// Order matters: primary targets first for nav + internal-link prominence.
export const EMIRATES: Emirate[] = [
  { slug: "dubai", name: "Dubai", ar: "دبي", priority: true },
  { slug: "sharjah", name: "Sharjah", ar: "الشارقة", priority: true },
  { slug: "ajman", name: "Ajman", ar: "عجمان", priority: true },
  { slug: "abu-dhabi", name: "Abu Dhabi", ar: "أبوظبي", priority: false },
  { slug: "ras-al-khaimah", name: "Ras Al Khaimah", ar: "رأس الخيمة", priority: false },
  { slug: "umm-al-quwain", name: "Umm Al Quwain", ar: "أم القيوين", priority: false },
  { slug: "fujairah", name: "Fujairah", ar: "الفجيرة", priority: false },
];

export const EMIRATE_NAMES = EMIRATES.map((e) => e.name);

export function waHref(msg: string = WHATSAPP_MSG): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}
