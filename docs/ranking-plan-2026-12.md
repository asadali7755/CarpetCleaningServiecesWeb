# Why we are not ranking, and the fastest path to leads (4 Dec 2026)

Sources: Search Console (28 days to 1 Dec), Semrush via Toolszen (UAE database),
Resend inbox, site audit.

## Where we are now

- 5 clicks in 28 days. 603 queries, but only a handful on page 1.
- 236 queries sit at positions 11-20. This is the near-win zone: small
  improvements here give the fastest traffic.
- Indexing is fine: 52 of 54 URLs indexed. The problem is ranking, not crawling.
- Link profile: Authority Score 6, about 99% spam referring domains
  (1,582 domains in `docs/disavow-carpetcleaningdubai-2026-12.txt`; not yet uploaded).

## Why competitors are above us

| Competitor | Authority Score | Why they win |
|---|---|---|
| carpetprowash.com | 27 | Brand demand ("carpet pro" about 1K searches/month), older domain, a Maps-eligible profile |
| carpetsolutions.ae | 11 | Home page tightly targeted at "carpet cleaning (services) in Dubai", ranks #1 to #5 on it; 176 referring domains, many of them UAE directories (dubaisbest.com, dxblocal.ae, mistdirectory.ae, khalasna.com, mydubaibest.com) |

carpetsolutions.ae is only AS 11, so the gap is closable: its advantage is a
focused home page plus 30-40 genuine UAE directory and local listings, not
huge authority. carpetprowash.com's link profile is mostly junk and Google
country domains, so its lead comes from brand and the Maps listing.

Other causes on our side:

1. No click tracking: WhatsApp and call leads were invisible. Fixed 4 Dec
   (`/api/click` emails every WhatsApp and call click; verified live).
2. Spam backlinks pull trust down. Disavow file is ready, needs upload.
3. Shared Google Business Profile still mixes sofa and carpet signals.
4. Very few reviews that name the service and the area.

## Actions

Me (site):

- Push the 236 page-2 queries: tighten titles, H1 and first paragraph on the
  matching pages, and add internal links to them.
- Sharpen the home page and title for "carpet cleaning (services) in Dubai".
- Keep adding area pages only where Search Console shows impressions.

You / team:

1. Upload the disavow file in Search Console, then check Manual actions.
2. Google Business Profile: carpet category first, areas named in reviews,
   real job photos, re-upload the Sharjah product photo.
3. 20-30 real UAE listings with identical name, phone and category:
   Bing Places, dubaisbest.com, dxblocal.ae, mistdirectory.ae, khalasna.com,
   mydubaibest.com, and similar. Skip adult, casino and link-farm sites seen
   in competitor reports.
4. Marketplaces: ServiceMarket, Urban Company, HandyUAE (these also feed AI answers).
5. Contextual links from servedubai.ae, marblepro.ae and the sofa site to the
   matching carpet pages.

## Fast channel (needs a decision)

Google Ads, from Semrush CPCs: Dubai about AED 16 per click, Sharjah about
AED 9, Ajman about AED 7. At AED 9 per click and a modest conversion rate, a
Sharjah/Ajman test budget produces leads in days while SEO takes months.

## Measurement

- Click emails are live: subject "WhatsApp click on carpetcleaningdubai.com".
- Need a GA4 measurement ID from the owner; set `GA_ID` in `components/constants.ts`.

## Realistic timeline

- Weeks 1-4: tracking, GBP, listings, disavow, on-page push; first movement
  of page-2 queries.
- Months 2-3: Sharjah/Ajman terms (KD 8-14) expected on page 1.
- Months 4-6: Dubai head terms (KD 23) only with real links and reviews.

## Other Toolszen tools to use next

Majestic (competitor link targets), Moz Pro (Link Explorer), SpyFu
(competitor ad keywords and budgets), Woorank (site audit). Avoid
indexing and spam-adjacent tools.
