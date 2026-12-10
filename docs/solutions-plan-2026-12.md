# Solutions plan for every issue in `issues-log-2026-12.md` (5 Dec 2026)

Tools used: Semrush, Majestic, Moz Pro, SpyFu, Woorank, Search Console, plus a
script check of all 54 live URLs. KWFinder: logged in, but it returned no data
(the group-buy session sends no requests), so keyword data comes from Semrush.

## What the research changed

1. **Spam links are not the main problem.** Google's John Mueller (2026): most
   sites don't need a disavow file, "toxic links" is a concept made up by SEO
   tools, and Google's systems ignore negative-SEO spam. So the 1.5k spam links
   explain the bad tool scores, not the bad rankings. Uploading the disavow file
   is a cheap safety step, not the fix.
2. **For a cleaning business, leads come from the Map pack first.** Expert
   surveys (BrightLocal 2026, Whitespark) weight Google Business Profile
   signals about 32%, reviews about 20%, on-page about 15%. Top single factor:
   the primary GBP category. Reviews: star rating, number of reviews with text,
   and recent reviews. This is exactly how carpetsolutions.ae beats us with
   Trust Flow 1 and 4 links: 493 reviews and a focused profile.
3. **Competitors are weak in links and ads.** carpetsolutions.ae: DA 6, TF 1,
   ~$42/month ads. Only carpetprowash.com (DA 57) is strong, and most of its
   traffic is paid (~2,520 paid clicks vs ~84 organic per month).

## Priority order

### P1. Map pack and reviews (biggest lead impact, starts this week) — you
| # | Action | Done when |
|---|---|---|
| 1 | GBP primary category = "Carpet cleaning service"; secondary: rug cleaning service | Category shows on Maps |
| 2 | Service list and products: carpet, rug, Persian rug, stain/odour, office carpet; each product links to its page on this site | All 5 listed |
| 3 | Reviews plan: after every job, send a short WhatsApp with the review link and ask them to mention the service and area ("carpet cleaning in Al Nahda") | 5+ new text reviews a month |
| 4 | Reply to every review within 48 h, naming the service | All replied |
| 5 | 1 post a week with a real job photo (carpet/rug only) | Weekly |
| 6 | Re-upload the Sharjah product photo (was blank) | Photo visible |

### P2. On-page (me, 1-2 days)
| # | Issue | Fix |
|---|---|---|
| 7 | Home page not focused on "carpet cleaning (services) in Dubai" | New title, H1 and intro; keep Sharjah/Ajman links |
| 8 | 236 queries at position 11-20 | For each page with impressions: put the query in the title/H2, add an FAQ answer, add internal links from related pages |
| 9 | Real job photos have empty `alt=""` (home 12, location pages 7, area pages 4) | Descriptive alt text: "rug shampoo in a Dubai villa lounge" |
| 10 | Guide title 68 characters | Trim to 60 or less |
| 11 | Two area pages respond in ~1.7 s (Mussafah, Dubai Marina) | Check after fixes; image sizes |

Already fine: all 54 URLs have one H1, a canonical, a unique title and a
description; old WordPress URLs return 404.

### P3. Listings (you, 1-2 hours a week for 3 weeks)
Same name, phone, address style and category everywhere:
Bing Places, Apple Business Connect, HiDubai, Yellow Pages UAE, EmiratesBD,
Kompass UAE, Hotfrog, Foursquare, YalaFind, dubaisbest.com, dxblocal.ae,
mistdirectory.ae, khalasna.com, mydubaibest.com. Then ServiceMarket, Urban
Company / Justlife, HandyUAE. Do not buy "200 citations" gigs; they bring the
same spam we already have.

### P4. Technical and safety
| # | Issue | Fix | Who |
|---|---|---|---|
| 12 | DMARC `p=none` | Change to `p=quarantine; rua=...` after checking Resend and Hostinger mail pass SPF/DKIM | Me + you (Hostinger DNS) |
| 13 | SSL (Let's Encrypt) expires in ~2 months | Confirm auto-renew in hPanel | You |
| 14 | Domain expires in ~10 months | Renew early / auto-renew | You |
| 15 | Server in Lithuania | Test speed from UAE (WebPageTest, Dubai location). If slow, enable Hostinger CDN. Use one CDN only, not both Hostinger CDN and Cloudflare | Me + you |
| 16 | Spam links (1,582 + 315 new domains) | Upload the domain-level disavow file once, then ignore. No more time on it | You |
| 17 | No GA4 | Send GA4 ID, I set `GA_ID` | You + me |
| 18 | seo-agents bot may write sofa content | Tell it: carpets and rugs only | You |

#### P4 check results (10 Dec 2026)
- **DMARC (12):** `v=DMARC1; p=none`. Hostinger mail on this domain already passes: SPF `include:_spf.mail.hostinger.com`, DKIM `hostingermail-a`. Leads are sent from mail.marblepro.ae, not this domain. Safe to tighten. In Hostinger → DNS, edit the `_dmarc` TXT record to:
  `v=DMARC1; p=quarantine; pct=100; adkim=r; aspf=r`
- **SSL (13):** Let's Encrypt renewed 11 Nov 2026, valid to 9 Feb 2027. Auto-renew works. Nothing to do.
- **Domain (14):** registrar is **GoDaddy** (DNS is at Hostinger). Expires **16 Oct 2027**. Turn on auto-renew in the GoDaddy account.
- **Speed (15):** Hostinger CDN (`hcdn`) is already on; the server answers in ~0.11 s. Lighthouse (mobile, local): home 62, Dubai Marina 74; LCP 3.0-3.8 s. The slow part is JavaScript work in the browser (~3-6 s main-thread), not the Lithuania server. No Cloudflare needed. Later: cut JS on the home page (animations, client components). Note: HTML shows `x-hcdn-cache-status: DYNAMIC` (pages are not cached at the edge).
- **Disavow refresh (16):** done 10 Dec. Moz showed 657 linking domains; 515 were new (mostly ".xyz" SEO-checker sites) and were added. `docs/disavow-carpetcleaningdubai-2026-12.txt` now holds 2,097 domains. Uploaded to Search Console on 10 Dec 2026 (GSC shows "2097 domains and 0 URLs are disavowed").

### P5. Paid (later, owner's decision)
Google Ads test, Sharjah + Ajman, ~AED 50/day. Competitors spend little, so a
small budget is competitive.

## Not worth doing
- Buying links or citation packages.
- Chasing carpetprowash.com's DA 57 with links.
- Defensive domains (.net/.info) — optional, no ranking effect.

## Sources
- Mueller on disavow (2026): seroundtable.com/google-disavow-advice-41042.html
- Negative SEO stance: seroundtable.com/google-again-disavows-negative-seo-33224.html
- Local ranking factors: brightlocal.com/learn/google-local-algorithm-and-ranking-factors/ ; whitespark.ca/local-search-ranking-factors/
- Dubai directories: focus.hidubai.com/essential-online-directories-for-dubai-businesses-in-2026
- One CDN only: hostinger.com/support/hostinger-cdn-vs-cloudflare/
