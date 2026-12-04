# Issues log (running list)

Method: log in to every Toolszen tool one by one, note issues here, then fix
them one by one at the end. Do not fix while collecting.

## Tools checked
- [x] Semrush
- [x] Majestic
- [x] Moz Pro
- [x] SpyFu
- [x] Woorank (On-Page tab incomplete)
- [x] KWFinder (logged in, returned no data)
- [x] Own on-page check of all 54 URLs (Woorank On-Page did not load)

Solutions and priority order: `solutions-plan-2026-12.md`.

## Issues found

| # | Source | Issue | Fix (later) | Owner |
|---|---|---|---|---|
| 1 | Semrush/GSC | 5 clicks in 28 days; 236 queries at position 11-20 | Retitle/retune the matching pages, internal links | Me |
| 2 | Semrush | Home page not tightly targeted at "carpet cleaning (services) in Dubai" | Rewrite home title, H1, intro | Me |
| 3 | Semrush | Link profile ~99% spam (1,582 domains) | Upload `disavow-carpetcleaningdubai-2026-11.txt` to Search Console, check Manual actions | You |
| 4 | Majestic | Only 1 fresh referring domain, Trust Flow 1 (carpetprowash: TF 19, 215 domains) | 15-20 real UAE listings (dubaisbest, dxblocal, mistdirectory, khalasna, mydubaibest, Bing Places) | You |
| 5 | Majestic | carpetsolutions.ae wins with TF 1 and 4 links, so its edge is GBP, reviews and focused home page, not links | Reviews naming areas, GBP carpet category | You |
| 6 | Site | WhatsApp/call clicks were untracked | Done: `/api/click` emails each click (4 Dec) | Done |
| 7 | Site | No GA4 | Need GA4 ID, set `GA_ID` | You + me |
| 8 | GBP | Sharjah product photo blank | Re-upload | You |
| 9 | Ads | No paid channel yet | Google Ads test plan (Sharjah/Ajman, ~AED 50/day), later | You + me |
| 11 | Moz | 315 new spam domains in 60 days (paid-spam anchors, 1.5k links) | Re-export linking domains from Moz, merge into the disavow file | Me, then you upload |
| 12 | Moz | Old WordPress URLs still indexed in link tools | Confirm they 404/redirect; redirect any with links to the right page | Me |
| 10 | seo-agents | Bot posts may include sofa wording | Tell seo-agents carpet/rugs only | You |

## Moz Pro findings (4 Dec 2026)
- DA: us 4 (383 linking domains, 1.6k links), carpetsolutions.ae 6 (64 domains), carpetprowash.com 57 (707 domains, 314 ranking keywords).
- 315 new linking domains in the last 60 days, nearly all spam. Two anchors, "premium link building experts..." (558) and "trusted high da backlinks..." (968), are the signature of a paid-spam / negative-SEO blast. Disavow file must be refreshed with these new domains (issue 11).
- Moz still lists old WordPress URLs from a previous site (`/YNjlZ/...`, `/portfolio/tile-carpets/`, `/author/admin/page/2/`). Check they 404 or redirect cleanly (issue 12).
- Moz sees only 2 ranking keywords for us.

## SpyFu findings (4 Dec 2026)
- SpyFu data is US-centric; UAE coverage is thin. Use only for the ads picture.
- carpetprowash.com: 26 paid keywords, ~2,520 paid clicks/month, ~$220/month Google Ads budget, vs only ~84 estimated organic clicks. Its traffic is mostly paid.
- carpetsolutions.ae: 2 paid keywords, ~1 paid click, ~$42/month budget (low). 4 organic keywords.
- Takeaway: competitors spend little. A Sharjah/Ajman test at about AED 50/day (~$400/month) would outspend carpetsolutions.ae and sit near carpetprowash.com (issue 9).

## Woorank findings (4 Dec 2026)
- Report header: 28 items flagged as errors. Only the Indexing, Security, Domain and Off-Page sections rendered in the browser; On-Page detail did not load (use "Download PDF" in Woorank for the full list).
- Good: all four URL variants redirect to https://www; HTTPS and HSTS on; Let's Encrypt certificate (expires in about 2 months, confirm auto-renew).
- Issue 13: DMARC policy is `p=none` (Woorank flags it as weak). Needs `p=quarantine` once the Resend mail is verified.
- Issue 14: Server IP 88.223.87.128 is in Lithuania, far from UAE visitors. Check speed from the UAE and consider a CDN (Cloudflare).
- Issue 15: Backlink score "Bad", traffic "Very Low" (matches Semrush/Moz).
- Domain expires in 10 months: renew early (issue 16, you).
- carpetcleaningdubai.org is registered by someone else; .net/.info/.biz are free. Optional defensive buys.

## Facts from Majestic (4 Dec 2026)
- carpetprowash.com: TF 19, CF 29, 215 fresh ref domains, 540 fresh links.
- carpetsolutions.ae: TF 1, CF 7, 4 fresh ref domains. Top links: dubaisbest.com, Yango Maps, YalaFind (493 reviews, 4.5/5).
- carpetcleaningdubai.com: TF 1, CF 12, 1 fresh ref domain.
