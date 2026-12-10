# Patches for the live-source layout

`2026-12-10-audit-speed-fixes.patch` is built against branch `sync-live-source-2026-12-10`
(source at repo root `src/`), not against this branch's `frontend/` layout.

Apply on the sync branch (or main once merged):

    git checkout sync-live-source-2026-12-10
    git am patches/2026-12-10-audit-speed-fixes.patch

Speed-only change from the 10 Dec 2026 audit: Unsplash hero width cap, responsive srcSet,
no lazy-loading on above-the-fold heroes, fetchPriority on LCP images.
No titles, headings, URLs or prices change.
