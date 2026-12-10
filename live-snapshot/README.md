# Live site snapshot (reference only)

`2026-12-10/` is a capture of https://ytwc.in taken on 2026-12-10, because the live
site was found to be built from source that is NOT in this repository.

What the live site has that the repo's source (last commit 2026-07-27) does not:
- Real starting prices on service pages and /pricing (repo still has "₹XX,XXX" placeholders).
- A structured price config per service ({min, max, unit}) and long-form
  "what you get / how it works" sections per service.
- Pages: /services/tvc-production, /services/video-editing-services,
  /wedding-event-videography, and the blog post
  /blog/tvc-vs-digital-ad-film-cost-timeline-delhi-ncr.
- Newer titles / headings on many service pages.

Contents:
- `pages/`  prerendered HTML of all 46 URLs in the live sitemap
- `main.js` the live production bundle (the only copy of the newer code)
- `data/`   JSON extracted from the bundle: services, pricing, longform, extra_services,
            plus live_meta.json (title / description / H1 / pricing text per page)

This folder is not part of the frontend build. The real fix is to recover the
actual source the site is deployed from and commit it to the repo.
Do not deploy branches that were based on the 2026-07-27 source without merging this first.
