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
| 2 | DMARC: Hostinger → DNS → edit `_dmarc` TXT to `v=DMARC1; p=quarantine; pct=100; adkim=r; aspf=r` | You | ✅ 17 Dec 2026 (record changed from `p=none`; Hostinger nameserver confirms) |
| 3 | Domain auto-renew ON at GoDaddy (expires 16 Oct 2027) | You | ✅ 10 Dec 2026 (owner turned it on) |
| 4 | GBP: one shared profile "Madinat Alhaya" for servedubai.ae + this site (owner decision). Primary House cleaning, additional Carpet cleaning (Google has no "rug cleaning" category). Site schema already points to this GBP (cid 6869714684941781181) | Both | ✅ 11 Dec 2026 (no change needed) |
| 5 | GBP: Sharjah product photo | You | ✅ 11 Dec 2026 (photo already there; product links to /locations/sharjah) |
| 6 | GBP reviews: templates (EN / Roman Urdu / Arabic), review link, reply templates and rules in `docs/review-requests.md`. Owner/team now sends one after every job | Both | ✅ 12 Dec 2026 (templates ready; sending is ongoing) |
| 7 | GBP weekly posts with real job photos | You | ✅ 12 Dec 2026 (owner already posting; keep it weekly) |
| 8 | GA4 G-3KKFHBNHCM in components/constants.ts, live on the site | Both | ✅ 12 Dec 2026 |
| 9 | seo-agents bot: carpets/rugs only (sites/carpetcleaningdubai.json: sofa/upholstery/mattress/curtain blocked, sofa page swapped for Persian rug page) | Me | ✅ 12 Dec 2026 |
| 10 | Listings week 1: ~~Bing Places~~ (verified, pending publish), Apple Business Connect (boss lists it, docs/apple-business-connect.md), ~~HiDubai~~ (site closed), ~~Yellow Pages UAE~~ (update request sent 13 Dec), ~~Foursquare~~ (created 13 Dec) | You | ✅ 13 Dec 2026 (only Apple left, with the boss) |
| 11 | Listings week 2: ~~EmiratesBD~~ (domain for sale), ~~Kompass UAE~~ (only existing companies), ~~Hotfrog~~ (added 13 Dec, free, waiting verification), ~~YalaFind~~ (submitted 13 Dec, in review), ~~dubaisbest.com~~ (blog), ~~dxblocal.ae~~ (no add form) | You | ✅ 13 Dec 2026 |
| 12 | Listings week 3: ~~mistdirectory.ae~~ (saved, mobile + email verified), ~~khalasna.com~~ (profile live, prices pending), ~~mydubaibest.com~~ (free listing in review, carpet ranking), ~~ServiceMarket~~ (paid lead plans via sales team, owner's call), ~~Justlife / Urban Company~~ (own staff, no company listing), ~~HandyUAE~~ (not found) | You | ✅ 13 Dec 2026 |
| 13 | Home page speed: cut JavaScript (mobile Lighthouse 62 → 80+) | Me | ✅ 17 Dec 2026 (live mobile 69 → 78 median, runs 75–89; local 72–75 → 86). Re-check 18 Dec: 83 median |
| 14 | Re-check rankings in Search Console (around 7 Jan 2027) and pick the next pages to improve | Me | ⏳ |
| 15 | Google Ads test plan (Sharjah + Ajman, ~AED 50/day) | Both | ⏸️ Later (owner's call) |
| 16 | GBP Products: carpet product links checked (Sharjah, Ajman, Rug, Persian, Carpet shampoo all point to their carpetcleaningdubai.com pages); "sofa" taken out of the Sharjah/Ajman descriptions; added Carpet Stain Removal, Carpet Odour Removal, Office Carpet Cleaning | Both | ✅ 17 Dec 2026 |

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
- 12 Dec 2026 — #7: owner already posts on GBP. #8: GA4 already live
  (commit 7a2f242, ID in live HTML). #9: seo-agents carpet config is now
  carpets/rugs only; any sofa/upholstery/mattress/curtain word blocks a topic
  or a draft.
- 13 Dec 2026 — #10 Bing Places: Madinat Alhaya listing already existed
  (verified, "Pending publish", ETA 7-12 days). Re-synced with Google; the old
  description with the wrong number 055-1275535 is gone. Owner approved a new
  GBP description (no same-day / eco-friendly / guarantee claims); saved on
  GBP, pending Google review. TODO: press Sync on Bing once more after Google
  approves it. Next in #10: Apple Business Connect.
- 13 Dec 2026 — Hours made the same everywhere: Mon–Sat 9 AM – 10 PM (as on
  GBP and servedubai.ae). Carpet site text, schema (no Sunday, opens 09:00) and
  the seo-agents bot fact updated. Apple Business Connect: no Apple ID here, so
  the boss will list it; form details in docs/apple-business-connect.md.
- 13 Dec 2026 — #10: HiDubai is closed (redirects to investindubai.gov.ae),
  dropped. Yellow Pages UAE already lists Madinat Alhaya
  (yellowpages-uae.com/madinat-alhaya-building-cleaning-services-200704):
  phone 055 127 5545 correct, website wrong (servedubai.com → servedubai.ae).
  The fix goes through their "Update Listing" form (needs owner's name, email
  and a reCAPTCHA), so the owner submits it. Next: Foursquare.
- 13 Dec 2026 — Owner sent the Yellow Pages UAE update request (website →
  servedubai.ae, hours Mon-Sat 9-10). Their form allows max 150 characters and
  no special characters. Re-check the listing around 20 Dec.
- 13 Dec 2026 — #10 Foursquare: created
  app.foursquare.com/v/madinat-alhaya-building-cleaning-services/6b1e5266bc21414be5513b38
  (Professional Cleaning Service, inside Tamani Arts Building, Office 718,
  phone +971 55 127 5545). The add form has no website field and the edit page
  errored right after creation; add website https://servedubai.ae/ and hours
  Mon-Sat 9-10 via "Edit this place" in a few days. Re-check list for #10:
  Bing re-sync after GBP description approval, Yellow Pages around 20 Dec,
  Apple when the boss confirms.
- 13 Dec 2026 — #11 checked: EmiratesBD dead, dubaisbest.com is a blog and
  dxblocal.ae has no add form, so those three are dropped. Kompass UAE and
  YalaFind do not list us; both need the owner to create a free account.
  Hotfrog shows a bot check. Details sheet for all directories:
  docs/listing-details.md.
- 13 Dec 2026 — #11 YalaFind submitted and email confirmed (leoali851@gmail.com),
  Shop/office at Office 718 Tamani Art Tower, website servedubai.ae; waiting for
  YalaFind review. No logo uploaded yet (add AL-HAYA logo later). Apple sheet
  now has the Business Bay address (docs/Apple-Business-Connect-Details.docx).
  Left in #11: Kompass UAE (free account) and Hotfrog (bot check, owner opens).
- 13 Dec 2026 — #11 Kompass dropped: sign-up only lets you pick a company already
  in their database ("No company found? Contact us"); adding a new one goes
  through their sales team. B2B directory, little value for home cleaning.
- 13 Dec 2026 — #11 done. Hotfrog: free listing added (account leoali851@gmail.com),
  Office 718 Tamani Art Tower, Cleaning Services, servedubai.ae. Did NOT press
  "Claim Now" (leads to paid packages); Hotfrog publishes after its own check.
  Re-check around 20 Dec: Hotfrog + YalaFind live, Yellow Pages website fix,
  Foursquare website/hours edit, Bing re-sync. Next: #12 listings week 3.
- 13 Dec 2026 — #12 Mist Directory saved: Cleaning and Pest Control Services
  (Cleaning, House cleaning, Upholstery), Office 718 Tamani Art Tower, Business Bay,
  servedubai.ae, logo + 4 real photos (docs/listing-media/). Mobile +971 55 127 5545
  OTP-verified (the field only takes +971, so the Pakistan number could not be
  used), email verified. Trade licence still "Verification Pending" (optional).
- 13 Dec 2026 — #12 Khalasna profile created (account leoali851@gmail.com):
  khalasna.com/pro/madinat-alhaya-building-cleaning-services. Main service
  "Sofa, carpet & mattress cleaning", Dubai + 12 areas, all emirates except Al Ain,
  about text, website, address, logo, 4 photos, hours Mon-Sat 9 AM-10 PM.
  Free, 0% commission; customer job requests come by email/WhatsApp, first 5
  quotes win, so reply fast. Services & prices NOT added: the form needs a
  "price from", and prices are not confirmed (see audit 3a). Add once the boss
  gives starting prices.
- 13 Dec 2026 — #12 mydubaibest.com: free Basic listing (account leoali851@gmail.com),
  added through the "no public address" route with the GBP Maps link
  (cid 6869714684941781181), ranking "The 20 Best Carpet Cleaning Services in
  Dubai". Status "Under review"; editing (photo, hours, services, description)
  unlocks after they verify by email. Did NOT take Pro (AED 249/yr) or Top.
- 13 Dec 2026 — #12 done. ServiceMarket: partner sign-up goes through a sales
  form and paid lead plans, so it is the owner's call (not done). Justlife and
  Urban Company use their own staff/individual pros, no company listing.
  HandyUAE: no such directory found. Free ones seen for later: uaeinquiry.com,
  uaethrive.com (free DIY route). Re-check around 20 Dec: mydubaibest verified ->
  add photo, hours, services, description; Khalasna prices when boss gives them.
- 17 Dec 2026 — #13 done. Live mobile Lighthouse was 69 (TBT 570 ms, main thread
  5.9 s). Our own JS is only ~70 KB; the rest is the Next.js/React runtime, so the
  wins were elsewhere: (1) GA4 library now loads after the page has loaded
  (next/script lazyOnload; events wait in dataLayer, nothing is lost); (2) the
  carpet backdrop keeps its pattern on phones but stops animating (desktop still
  animates). Local prod build, mobile median: 72–75 → 86, TBT ~550–680 → ~180 ms.
  LCP stays ~3.7 s in the lab (React hydration tasks); without throttling it is ~0.7 s.
  Live after deploy (17 Dec, 3 runs from here): 89 / 75 / 78, median 78, TBT
  570 → ~330 ms. Live runs swing a lot with the network; check again in
  PageSpeed Insights later.
- 17 Dec 2026 — #16 done. GBP (Madinat Alhaya) now has 12 products. Carpet ones
  link to: /locations/sharjah, /locations/ajman, /services/rug-cleaning,
  /services/persian-rug-cleaning-dubai, /services/carpet-cleaning, and the new
  /services/stain-removal, /services/odor-removal,
  /services/commercial-carpet-cleaning (all 200). New products have no price and
  real job photos from docs/listing-media. Car seats, marble, mattress -> servedubai
  and sofa -> sofashampooingdubai left as they are. Note for the boss: the Marble
  polishing product text names another company ("AL DHIKI").
- 17 Dec 2026 — #2 done. Hostinger -> External domains -> carpetcleaningdubai.com
  -> DNS: `_dmarc` TXT changed from `v=DMARC1; p=none` to
  `v=DMARC1; p=quarantine; pct=100; adkim=r; aspf=r` (TTL 3600). Checked first:
  mail on this domain goes through Hostinger (SPF include + DKIM hostingermail-a/b/c);
  website leads are sent from mail.marblepro.ae, so they are not affected. Other
  DNS records untouched. solar.dns-parking.com returns the new value.
- 18 Dec 2026 — #13 re-check. Live mobile Lighthouse, 3 runs: 80 / 83 / 84,
  median 83 (target 80+ met). TBT ~290 ms (was ~330), lab LCP ~3.6 s (the hero
  text), layout shift 0.
- 18 Dec 2026 — GBP Marble polishing product: "AL DHIKI" removed from its text
  ("best service from us"); saved, waiting for Google review. "Carpet Odour
  Removal" and "Office Carpet Cleaning" are now approved.
