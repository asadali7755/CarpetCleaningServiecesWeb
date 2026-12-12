# carpetcleaningdubai.com — task tracker (one by one)

Rule: we finish tasks in this order, one at a time. A task is marked ✅ only
after it is done and checked. Nothing is skipped; if a task is blocked, it
says why, and we come back to it next. Details and sources:
`docs/solutions-plan-2026-12.md`, `docs/issues-log-2026-12.md`.

Owner: **Me** = Claude does it. **You** = the user does it (logins, GBP,
DNS, accounts). **Both** = you give access or an ID, I do the rest.

| # | Task | Owner | Status |
|---|---|---|---|
| 1 | Page-2 keywords: retune the remaining pages (rug, office, odour) and check internal links | Me | ✅ 10 Dec 2026 |
| 2 | DMARC: Hostinger → DNS → edit `_dmarc` TXT to `v=DMARC1; p=quarantine; pct=100; adkim=r; aspf=r` | You | ⛔ Blocked 10 Dec: hPanel outage (Hostinger status "hPanel Accessibility Issues"); retry later |
| 3 | Domain auto-renew ON at GoDaddy (expires 16 Oct 2027) | You | ✅ 10 Dec 2026 (owner turned it on) |
| 4 | GBP: one shared profile "Madinat Alhaya" for servedubai.ae + this site (owner decision). Primary House cleaning, additional Carpet cleaning (Google has no "rug cleaning" category). Site schema already points to this GBP (cid 6869714684941781181) | Both | ✅ 11 Dec 2026 (no change needed) |
| 5 | GBP: Sharjah product photo | You | ✅ 11 Dec 2026 (photo already there; product links to /locations/sharjah) |
| 6 | GBP reviews: templates (EN / Roman Urdu / Arabic), review link, reply templates and rules in `docs/review-requests.md`. Owner/team now sends one after every job | Both | ✅ 12 Dec 2026 (templates ready; sending is ongoing) |
| 7 | GBP weekly posts with real job photos (gbp-posts session has drafts) | You | ⏳ Next |
| 8 | GA4: send the Measurement ID (G-XXXX), I set `GA_ID` in components/constants.ts and push | Both | ⏳ |
| 9 | seo-agents bot: carpets and rugs only, no sofa wording | You | ⏳ |
| 10 | Listings week 1: Bing Places, Apple Business Connect, HiDubai, Yellow Pages UAE, Foursquare | You | ⏳ |
| 11 | Listings week 2: EmiratesBD, Kompass UAE, Hotfrog, YalaFind, dubaisbest.com, dxblocal.ae | You | ⏳ |
| 12 | Listings week 3: mistdirectory.ae, khalasna.com, mydubaibest.com, ServiceMarket, Urban Company/Justlife, HandyUAE | You | ⏳ |
| 13 | Home page speed: cut JavaScript (mobile Lighthouse 62 → 80+) | Me | ⏳ |
| 14 | Re-check rankings in Search Console (around 7 Jan 2027) and pick the next pages to improve | Me | ⏳ |
| 15 | Google Ads test plan (Sharjah + Ajman, ~AED 50/day) | Both | ⏸️ Later (owner's call) |
| 16 | GBP Products: 9 exist (Carpet Cleaning Sharjah, Carpet Cleaning Ajman, Rug Cleaning, Persian Carpet Cleaning, Carpet shampoo + car seats, marble, mattress, sofa). Check each carpet product's landing URL points to its carpetcleaningdubai.com page; add stain, odour and office products | Both | ⏳ |

## Done before this tracker
- Tool audit (Semrush, Majestic, Moz, SpyFu, Woorank) and research plan.
- Home, Abu Dhabi, odour title, guide title retargeted (b5c47b2).
- SSL, server, CDN checked: fine.
- WhatsApp/call click emails (4 Dec).
- Disavow file (2,097 domains) built and uploaded to Search Console 10 Dec;
  Manual actions: no issues.
- Old WordPress URLs: all 404, fine.

## Log
- 10 Dec 2026 — #1 done: rug page now targets silk/oriental rug queries,
  office page targets "office carpet cleaning dubai", odour page answers
  "pet odour cleaning UAE". Sharjah, Ajman, Dubai and Mussafah pages already
  carry their queries and the hub pages already link to Marina and Mussafah
  with the right anchors, so no change there.
- 10 Dec 2026 — #4 checked in GBP Manager (read only). 5 profiles: AL HAYA
  (Upholstery cleaning, sofashampooingdubai.com), Madinat Alhaya (House
  cleaning primary + Car wash, Carpet cleaning, Upholstery; servedubai.ae;
  055 127 5545), Servedubai (Corporate office, villadeepcleaning.com), Marble
  polishing, trift-trades. None points to carpetcleaningdubai.com.
- 11 Dec 2026 — #4: owner keeps one GBP (Madinat Alhaya) for both sites.
  Categories left as they are; tried adding a rug category, Google has none.
  Website stays servedubai.ae; this site's schema (sameAs/hasMap) and contact
  map already point to the same profile. Short name "sofa-carpet-cleaning-
  services" was rejected by Google (not urgent). Added #16 (GBP products
  linking to carpet pages).
- 11 Dec 2026 — #5: opened Products in the GBP owner panel. "Carpet Cleaning
  Sharjah" has a photo and links to carpetcleaningdubai.com/locations/sharjah.
  Nothing changed or published.
- 12 Dec 2026 — #6: wrote docs/review-requests.md. Review link
  https://g.page/r/Cb1IPdAbIVZfEBM/review decodes to the Madinat Alhaya CID,
  so it is the shared profile. Sending to every customer is now a habit for
  the owner/team (no gating, no incentives).
