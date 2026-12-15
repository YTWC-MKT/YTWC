# YTWC.in — Session Handoff (as of 2026-10-13)

Working directory: `F:\Claude\YTWC Final` (Create React App + craco + Tailwind, **no git repo**).
Live site: https://ytwc.in (Hostinger, static files + one PHP script). Owner: Lokesh Yadav (hi.ytwc@gmail.com).

## How to build and deploy (always in this order)
1. `npm run build` then `npm run prerender` (writes 44 static pages from `public/sitemap.xml`).
2. Copy `public/api/contact.php` into `build/api/` if the build dropped it (CRA copies `public/` as-is, so normally it is already there).
3. **Back up the live site first**: mirror every file listed in `build/` from https://ytwc.in into `backups/ytwc_live_backup_<timestamp>/`
   (curl each path; add `.htaccess` and `api/contact.php` from `public/` since they are not publicly fetchable), then zip it.
4. (Cloud sessions: see "How to deploy from a cloud session" below.) Zip `build/*` and deploy with the Hostinger hosting connector tool `hosting_deploy-static-website`
   (domain `ytwc.in`, username `u209152110`). **Deploy overwrites the live site. Always get the user's explicit "deploy" first.**
5. Verify live (pages 200, new content present), then `npm run indexnow` (resubmits all sitemap URLs to Bing/Yandex).
- Backups kept (in `backups/`): `20260915_163821` (original), `20261009_192729`, `20261013_115254`. Any zip can be redeployed to roll back.
- Bash tool gotcha on this machine: do not use `rm` with shell variables (blocked); use PowerShell `Remove-Item -LiteralPath` with literal paths.

## Facts used across the site (single source: `src/data/site.js`)
- Phone: **+91 99904 33338 only** (33319 was removed). Email: **connect@ytwc.in** (hi@ytwc.in no longer used anywhere).
- Address: Plot No. 70, Avenue 77, Sector 77, Gurugram 122004. Every address link and the Get Directions button open the
  Google Business Profile `https://maps.app.goo.gl/gGm2Yd3SK9rwLL9u5` ("YTWC - Creative Agency"); the embedded map uses its CID.
  Studio coordinates 28.389188, 76.978563 (Plus Code 9XQH+MCG).
- Pricing shown: corporate film ₹25,000–₹50,000/project; ad film & TVC from ₹1,50,000/project; industrial ₹30,000/day;
  corporate photography ₹15,000/day; drone ₹15,000/shoot; social/digital/content retainers from ₹35,000/month; others custom-quoted.
- Gear named on site: Sony cinema cameras, Canon photography, DJI drones.

## Contact forms and email (important)
- Both forms (Contact, Careers) POST to `/api/contact.php` (`public/api/contact.php`, PHP 8.3).
- It sends via authenticated SMTP (smtp.hostinger.com:465) as connect@ytwc.in to **connect@ytwc.in and hi.ytwc@gmail.com**
  (Gmail address is never shown on the site). It then sends the visitor a fixed-text acknowledgement (max 2 per address/day).
- **Dependency not in git/backups:** the mailbox password lives in `ytwc_mail_config.php` on the server, in the folder that
  contains `public_html` (not web-accessible). Format: `<?php return ['user'=>'connect@ytwc.in','pass'=>'...'];`.
  If it is deleted or the password changes, the form silently falls back to PHP `mail()`, which Gmail tends to drop. Never put the password in code or chat.
- DNS (Hostinger): SPF `v=spf1 include:_spf.mail.hostinger.com ~all`, DKIM CNAMEs, DMARC `p=none`, and the Google Search Console
  verification TXT (re-added after it was overwritten once). The Hostinger DNS connector replaces TXT sets, so re-list records before editing.
- Rate limit: 5 submissions/hour/IP. Reply template for staff: `templates/enquiry_reply_template.txt`.
- First real enquiry received 2026-10-09: Reenu, Pletheon Realty (video & product shoot) — needs follow-up by the owner.

## SEO / content state (from the 9 Oct 2026 SEO report, artifact 133c8q1g15ZDi6ZdnABdFt)
- Internal links use a slash-normalising `src/components/Link.jsx` (all internal hrefs end with `/`). `/services` 301s to `/video-production-services/`.
- Keyword-mapped titles/H1s on service pages; new page `/services/tvc-production/`; long-form guides in `src/data/guides.js`.
- Blog (`src/data/blog.js`, 7 posts): new `tvc-vs-digital-ad-film-cost-timeline-delhi-ncr`; expanded cost, factory checklist and drone posts
  (blog body supports `p`, `h2`, `h3`, `list`, `table`, `callout`). Per-post service links in `BLOG_SERVICE_LINKS`.
- Structured data in `src/data/seo.js`: organisation with `@id`, opening hours, GBP map; Service with starting-price offers;
  LocalBusiness (pin only on the Gurgaon studio page); VideoObject from `latestVideos.json`; WebSite on home; valid breadcrumbs.
  No review/rating markup (deliberately; do not fabricate).
- Industry pages have 10–11 FAQs each (`src/data/industries.js`).
- Search Console: indexing requested 2026-10-09 for /portfolio/, founder shoot, training videos, /industries/real-estate/, /services/tvc-production/;
  sitemap resubmitted. Re-check "Discovered - currently not indexed" in a couple of weeks.
- IndexNow key file `1dad8ff3b54440a69df837f11c4312c8.txt` is hosted at the site root; `npm run indexnow` submits all sitemap URLs.

## Tracking (GTM container GTM-KCKM2NT3, GA4 G-7G5RCW81RC)
- Site pushes to `dataLayer` via `src/lib/track.js`: `form_submit` (contact form only), `quote_page_view`, `cta_get_quote_click`,
  `whatsapp_click`, `phone_click`, `directions_click`, `job_application` (Careers; deliberately NOT a lead event).
- Existing GTM triggers already listen for the first five names; no GTM changes were made.
- GA4: "Form interactions" enhanced measurement was turned OFF (it counted Careers submits as `form_submit`). Key events marked: `form_submit`, `close_convert_lead`.
- GA4 cannot filter bot paths (/login, /tabot, /col/paginas) — exclude them when reading reports.

## Security hardening (deployed 2026-10-14)
- `public/.htaccess` now sets X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy and HSTS, hides X-Powered-By,
  blocks `*.map` files (403), and **has no SPA catch-all any more**: unknown URLs return a real 404 from `public/404.html`.
  **Consequence: every new page must be added to `public/sitemap.xml` (that list drives prerendering) or it will 404.**
- `GENERATE_SOURCEMAP=false` in `.env` (no source maps in builds). Old map files on the server remain but are blocked.
- Forms have a hidden honeypot field (`website_url`) and an `elapsed_ms` timer; `contact.php` silently drops submissions with the honeypot filled
  or under 2 s. Missing timer is allowed (stale cached pages). Careers accepts multipart with a required resume (PDF/DOC/DOCX, 5 MB, magic-byte checked, emailed as attachment, not stored).
- Auto-reply is limited to 2 per recipient address per day, so repeated tests to the same address will not get a reply.
- Not done / owner: rotate Hostinger API token, 2-step login on Hostinger and Google accounts, move DMARC from `p=none` to `quarantine` after monitoring, check Clarity form masking.

## Keyword/GEO update (deployed 2026-10-15)
- Source: Google Ads Keyword Planner (account "YTWC – All Brands", read-only; NCR geo = Delhi+Gurugram+Noida+Faridabad). No ad spend, so volumes are buckets only.
  Demand: social media marketing agency (1K–10K), product/e-commerce photography, packshot, professional headshots, explainer video, video editing agency, drone photography, "video production company" (100–1K);
  corporate video/ad film/TVC/real estate/corporate photographer and every "<service> gurgaon/delhi" phrase are small (10–100). Wedding/party videographer is large but belongs to Elegant Photo Studio.
- Retargeted titles/H1/FAQs/guides: social-media-management (SMM agency), product-photography (e-commerce/packshot), corporate-photography (headshots), training-explainer-videos (explainer video company), drone (near me).
- New pages: `/services/video-editing-services/` (standalone service, custom-quoted) and `/wedding-event-videography/` (bridge page that sends wedding/event traffic to elegantphotostudio.in with UTM tags; linked only from Our Brands, no nav). New pages must be in `public/sitemap.xml`.
- Delhi location page: 2 extra collapsed FAQs; LocalBusiness schema lists each location's `localities` as served places.
- GEO / AI search: `public/llms.txt` (summary) and `public/llms-full.txt` (prices, areas, FAQs, sister-brand routing). Update both when services/prices change.
- Project count is **160+ and counting** (site.js STATS, About, llms files, CITATION_PROFILES.md).
- **All invented testimonials/reviews were removed.** Home + location pages now show real Google reviews copied verbatim from the Business Profile (4.9, 28 reviews as of 2026-10-15; stored in `COMPANY.gmbRating` and `locations.js`/`TESTIMONIALS`). Never add unverifiable reviews or star markup.
- Indexing requested in Search Console 2026-10-15: video-editing-services, wedding-event-videography, blog tvc-vs-digital-ad-film.
- Open question for owner: location pages still say little about Noida/Faridabad specifics; consider real client case studies.

## Still open
**Owner:** follow up Reenu; star `whatsapp_click`/`phone_click` as key events in GA4 once they appear; verify events in GTM Preview;
backlinks (Clutch, Sulekha, JustDial, IndiaMART, GBP posts — copy in `CITATION_PROFILES.md`; add URLs to `CITATIONS` in `site.js`, footer shows them automatically;
GoodFirms also needs founding year + employee count); named client case studies; consistent brand line "YTWC Production House, Gurgaon" on GBP/Instagram/LinkedIn;
fill the two Excel trackers (`YTWC_Stock_Photo_Replacement_List.xlsx`, `YTWC_All_Video_Placeholders.xlsx`) with real photos/videos; delete the TEST 2–5 emails;
rotate the Hostinger API token that was pasted in chat on 2026-09-15.
**Claude:** page speed pass (portfolio JPGs are 190–450 KB; Core Web Vitals show no data yet); more blog posts from the report; re-run the SEO report around 7 Jan 2027.

## Repo sync + live streaming / keyword port (2026-12-10; DEPLOYED 2026-12-11, see below)
- Repo YTWC-MKT/ytwc now mirrors this folder at the repo root (CRA app, no frontend/ subfolder). `.env`, `node_modules`, `build`, `backups` are git-ignored.
- Ported from branch ccr-44a7fe23-0v113q onto this source: Live Streaming hub `/live-streaming-services/` + `/services/corporate-event-live-streaming/` + `/services/wedding-live-streaming/`
  (`src/data/liveServices.js`, nav group, footer links, hub sections, sitemap, llms files); jewellery on product-photography; keyword retargets for digital-marketing and branding-design;
  ShutterDeck link now https://www.photostudios.in.
- Deliberately NOT ported (they would change live pages): the 301 `/wedding-event-videography/` -> elegantphotostudio.in, the 301 `/services/tvc-production/` -> ad-film-production,
  and the branch's older video-editing / explainer retargets (this source already has newer versions). All live prices unchanged.
- Build + prerender verified (49 routes). Deploy still needs the usual backup first and an explicit "deploy".

## Deployed 2026-12-11 (from a cloud Claude session, not the local machine)
- Source: branch `sync-live-source-2026-12-10` at commit fd435d5 (adds the 10 Dec audit speed fix: Unsplash hero width cap + srcSet,
  no `loading=lazy` on above-the-fold heroes, `fetchPriority=high`). Merged into `main` after the deploy.
- Backup taken first: `ytwc_live_backup_20261211_052246.zip` (135 entries incl. the old `static/js/main.f5d5ea64.js` and `static/css/main.3afb41a2.css`
  needed for a rollback). It lives in the cloud session scratchpad, not in git; if it is lost, redeploy from a `git checkout` of the previous `main` commit.
- Deployed zip: 141 entries, built with `npm run build` + `npm run prerender` (49 routes). Live bundle is now `main.5de593fb.js`.
- Verified live: the 3 live-streaming pages return 200 with the new titles; home, /pricing and corporate-film still show their prices;
  digital-marketing, branding-design and product-photography show the retargeted titles; tvc-production, video-editing-services and
  wedding-event-videography still return 200 (no redirects added); www -> non-www 301 works; sitemap has 49 URLs; /api/contact.php still exists.
- `npm run indexnow` submitted 49 URLs (HTTP 200). Still manual: Google Search Console "Request indexing" for the 3 live-streaming pages,
  Google Business Profile services, and links back from elegantphotostudio.in and photostudios.in.
- Re-verified from the local machine on 2026-12-11 (read-only, no redeploy): titles, prices and the Services menu Live Streaming column all match;
  `npm run indexnow` run again (49 URLs, HTTP 200). Local backup of the post-deploy live site: `ytwc_live_backup_20261211_114332.zip`
  (local `backups/`, git-ignored; it does NOT contain the old bundle, so it cannot roll back to the pre-deploy site).
- Older local backups (20260915 through 20261014) were deleted on 2026-12-11; only `ytwc_live_backup_20261211_114332` (folder + zip) is kept locally.
  Backup names listed in older sections above no longer exist on disk.
- Local machine now has Git, Node and gh; repo clone is `F:\Claude\YTWC Final\repo` (the older non-git folder above it is the pre-sync copy).
- **Deployed again 2026-12-11 (local machine): GA4 `spa_pageview` tracking.** Branch `feat/gtm-spa-pageview` (`src/components/GtmPageViews.jsx`,
  mounted in `AppRoutes`) merged into `main` and deployed; live bundle is now `main.4df30e41.js`. The owner set up the GTM side first
  (Custom Event trigger `spa_pageview` + GA4 Event tag `page_view`, GA4 config `send_page_view=false`; steps in `docs/GTM_PAGEVIEWS_AND_GSC_CHECKLIST.md`).
  Backup taken first: `ytwc_live_backup_20261211_132449.zip` (local `backups/`, git-ignored; contains the previous bundle `main.5de593fb.js`,
  so it can roll back this deploy). Deployed zip `ytwc_site_20261211_132652.zip` (85 entries, 49 routes); upload via Hostinger TUS +
  `hosting_websites_deploy-static-site-archive`. Verified live: 3 live-streaming pages, home, /pricing, corporate-film, /contact, /blog return 200 with
  titles and prices unchanged, 404 page works, sitemap 49 URLs, `.map` blocked (403), www -> non-www 301. IndexNow not re-run (no content change).
  To check in 24-48 h: GA4 Pages and screens shows pages beyond the entry page, and no doubled page_view counts.
- **Deployed 2026-12-15 (local machine): careers page role renames.** The owner supplied a prebuilt zip (`ytwc_site_careers_rename_2026-12-15.zip`, 85 entries,
  49 routes); live bundle is now `main.c2cc96cf.js`. Pre-deploy diff against the 12-11 build: only `/careers/` content and the JS bundle changed
  (Cameraman/Cinematographer -> Cameraman/Photographer, Social Media Manager -> Social Media Executive, new role descriptions and meta description);
  config files, sitemap and every other page were identical. Backup first: `ytwc_live_backup_20261215_143329.zip` (local, git-ignored; contains the
  previous bundle `main.4df30e41.js`, so it can roll this deploy back). Verified live: all key pages 200, prices unchanged, sitemap 49, contact.php present,
  `.map` blocked, live text files identical to the zip. IndexNow not re-run. Source updated in `src/pages/Careers.jsx`; a rebuild from the repo
  reproduces the deployed files exactly (same bundle hash). Note: Hostinger's CDN serves 17 images slightly smaller than the zip's copies (pre-existing, harmless).
- **Deployed 2026-12-15 (second deploy, local machine): Careers page now uses the Google application form.** The on-page Apply form (name/email/phone/role/
  resume upload/honeypot) and the "Prefer email? connect@ytwc.in" line were removed from `src/pages/Careers.jsx`; the page shows an "Apply via our job
  application form" button to `https://forms.gle/6HF7VGxiwYF3FWoCA` (new tab). Click fires GTM event `careers_form_click` (NOT `job_application`, which meant a real
  on-site submission; no GTM trigger exists for the new event yet). `/api/contact.php` still supports careers multipart uploads but nothing calls it for careers.
  Applications now arrive via the Google Form's own notification settings (owner to confirm the right inbox). Live bundle `main.1e444c0b.js`, CSS `main.8733e1e3.css`.
  Backup first: `ytwc_live_backup_20261215_145355.zip` (local, git-ignored; contains the previous bundle `main.c2cc96cf.js` and CSS `main.fc5bd30a.css`, so it can roll this
  deploy back; note PowerShell `Compress-Archive` writes backslash paths in zips, Hostinger still extracts them). Deploy zip `ytwc_site_careers_form_20261215_145524.zip`
  (84 entries, forward-slash paths, built with .NET ZipArchive; 49 routes). Verified live: all key pages 200, prices and nav unchanged, sitemap 49, contact.php present,
  `.map` blocked, every live text file identical to the build. Only `/careers/` content changed versus the earlier build. IndexNow not re-run.
  Gotcha: running `npm run build` again clears `build/` (CRA), so always re-run `npm run prerender` after the last build before zipping.
- Local backups now: `20261211_114332`, `20261211_132449`, `20261215_143329`, `20261215_145355` (folder + zip each).
- Audit follow-ups not fixable in code: GA4 `close_convert_lead` vs `form_submit` may double count (check the GA4 key-event setup);
  /careers produced 18 of 34 key events (job applications, not client leads).

### How to deploy from a cloud session (no local machine needed)
1. Build + prerender in the session, back up the live site (curl every path in `build/` plus the old hashed JS/CSS found in the live home HTML; add
   `public/.htaccess` and `public/api/contact.php`), zip it.
2. Zip `build/*` (index.html at the zip root, `.htaccess` included) as `ytwc_site_<timestamp>.zip`.
3. Hostinger connector: `hosting_files_generate-upload-url` (username `u209152110`, domain `ytwc.in`), upload the zip to `public_html` with TUS
   (POST then PATCH, headers X-Auth and X-Auth-Rest), then `hosting_websites_deploy-static-site-archive` (archive_path = the zip name) and poll
   `hosting_jobs_status`. Deploy overwrites the site: get an explicit "deploy" first.
4. Verify live, run `npm run indexnow`, update this file, merge to `main`.
