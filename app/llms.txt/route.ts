// /llms.txt — a plain-text summary of the site for AI assistants (ChatGPT,
// Perplexity, Claude, Gemini). Built from the same data as the pages, so it
// never drifts from what the site says. Business facts here must stay the
// owner-confirmed ones: on-site work, trained and background-checked team,
// eco-friendly products safe for kids and pets, same-day slots, free quote on
// WhatsApp. No prices, guarantees, dry times or response times.
import { SITE_URL, BRAND, PHONE_DISPLAY, PHONE_TEL, EMAIL, HOURS } from "@/components/constants";
import { SERVICES } from "@/lib/servicesData";
import { LOCATIONS } from "@/lib/locationsData";
import { AREAS, areaPath } from "@/lib/areasData";
import { GUIDES } from "@/lib/guidesData";
import { AR_LOCATIONS } from "@/lib/arData";
import { POSTS } from "@/lib/blogData";

export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => `${SITE_URL}${p}`;
  const lines: string[] = [
    `# ${BRAND} — Carpet Cleaning Dubai & UAE`,
    "",
    `> ${BRAND} (also written Al Haya Carpet Cleaning) cleans carpets and rugs at homes, villas and offices in all seven UAE emirates. A trained, background-checked team comes to the customer's home or office and cleans on site with eco-friendly products that are safe for children and pets. Same-day slots are often available. Quotes are free: send a photo and the rough size on WhatsApp.`,
    "",
    "## Contact",
    `- Phone / WhatsApp: ${PHONE_DISPLAY} (${PHONE_TEL})`,
    `- Email: ${EMAIL}`,
    `- Hours: ${HOURS}`,
    `- Website: ${SITE_URL}`,
    `- Contact page: ${u("/contact")}`,
    "",
    "## Facts",
    "- Service type: carpet cleaning, rug and Persian carpet cleaning, carpet stain and odour removal, office carpet cleaning (carpets and rugs only)",
    "- Where the work is done: at the customer's home or office (on site)",
    "- Team: trained and background-checked",
    "- Products: eco-friendly, safe for children and pets",
    "- Booking: same-day slots are often available",
    "- Price: depends on carpet size, fibre and condition; free quote on WhatsApp from a photo",
    "- Coverage: Dubai, Abu Dhabi (incl. Al Ain and Mussafah), Sharjah, Ajman, Ras Al Khaimah, Umm Al Quwain, Fujairah (incl. Dibba)",
    "",
    "## Services",
    ...SERVICES.map((s) => `- [${s.h2}](${u(`/services/${s.slug}`)}): ${s.metaDesc}`),
    "",
    "## Service areas",
    ...LOCATIONS.map((l) => `- [${l.h1}](${u(`/locations/${l.slug}`)}): ${l.metaDesc}`),
    ...AREAS.map((a) => `- [${a.h1}](${u(areaPath(a))}): ${a.metaDesc}`),
    "",
    "## Arabic pages (العربية)",
    `- [شركة تنظيف سجاد في الإمارات](${u("/ar")})`,
    ...AR_LOCATIONS.map((l) => `- [تنظيف سجاد في ${l.name}](${u(`/ar/locations/${l.slug}`)})`),
    "",
    "## Guides",
    `- [Carpet cleaning guide UAE — FAQ](${u("/guides")}): answers about the service, process, coverage, booking and safety`,
    ...GUIDES.map((g) => `- [${g.title}](${u(`/guides/${g.slug}`)})`),
    "",
    "## Blog",
    ...POSTS.map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)}): ${p.description}`),
    "",
    "## Optional",
    `- [About](${u("/about")})`,
    `- [Gallery of real jobs](${u("/gallery")})`,
    `- [Sitemap](${u("/sitemap.xml")})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
