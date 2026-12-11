# SPA page views (GTM) and Search Console indexing checklist

## A. Turn on `spa_pageview` tracking (do in this order)
Code: `src/components/GtmPageViews.jsx` (branch `feat/gtm-spa-pageview`). It pushes `spa_pageview` to the dataLayer on every
route, with `page_path`, `page_location` and `page_title`. It does nothing until GTM is set up, so deploy and GTM steps can be done in either order,
but finish both the same day or page views will be counted twice or not at all.

1. GTM (container GTM-KCKM2NT3) > Variables > New, three "Data Layer Variable" entries (version 2): `page_path`, `page_location`, `page_title`.
2. Triggers > New > Custom Event, event name `spa_pageview` (exact match), All Custom Events. Name it `CE - spa_pageview`.
3. Open the existing GA4 Configuration (Google tag) for G-7G5RCW81RC. Under Configuration settings add `send_page_view` = `false`.
   (If the tag has no such setting, add it. Do this in the same publish as step 4.)
4. Tags > New > Google Analytics: GA4 Event. Measurement ID G-7G5RCW81RC, Event name `page_view`, trigger `CE - spa_pageview`.
   Event parameters: `page_location` = {{page_location}}, `page_title` = {{page_title}}.
5. Preview mode: open https://ytwc.in, accept cookies, click through 3 pages. Each page should fire exactly one `page_view` tag. Check GA4 DebugView.
6. Publish the GTM version, then deploy the site build (branch merged to `main`, built, backed up, deployed as in SESSION_HANDOFF.md).
7. After 24-48 hours: GA4 > Reports > Engagement > Pages and screens should show more than just the entry pages.
Rollback: unpublish the GTM version (or set `send_page_view` back to true and pause the new tag).
Note: events pushed before the visitor accepts cookies are queued and replayed when GTM loads.

## B. Google Search Console "Request indexing" (manual)
Property: ytwc.in (URL-prefix or domain). Do these one at a time; there is a daily quota of roughly 10 requests.
For each URL: paste it in the top "Inspect any URL" box > wait for the result > "Request indexing" > wait for "Indexing requested".

Priority 1 (new live-streaming pages):
- https://ytwc.in/live-streaming-services/
- https://ytwc.in/services/corporate-event-live-streaming/
- https://ytwc.in/services/wedding-live-streaming/

Priority 2 (only if URL Inspection says "Discovered/Crawled - currently not indexed" or "URL is not on Google"):
- https://ytwc.in/services/video-editing-services/
- https://ytwc.in/services/tvc-production/
- https://ytwc.in/blog/tvc-vs-digital-ad-film-cost-timeline-delhi-ncr/

Also:
1. Sitemaps > confirm https://ytwc.in/sitemap.xml shows Success and 49 discovered pages (resubmit it if the date is old).
2. Pages > "Why pages aren't indexed": note the counts for "Discovered - currently not indexed" and "Crawled - currently not indexed".
3. Re-check the three priority URLs in 3-7 days. If still not indexed after 2 weeks, add internal links to them from the home page and relevant service pages.
Do not re-request the same URL repeatedly; it does not speed anything up.
