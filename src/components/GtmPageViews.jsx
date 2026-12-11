import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { track } from "@/lib/track";

// The GTM snippet only runs once, on the initial document load, and every route
// change after that is client-side, so GTM never hears about it. This pushes one
// `spa_pageview` event per page (including the first) so GA4 can count exactly one
// page_view per page. In GTM: set the GA4 Configuration tag to NOT send a page view
// automatically, and add a GA4 Event tag named `page_view` triggered by the custom
// event `spa_pageview`. Doing both at once would double-count.
// Events pushed before the visitor accepts cookies are queued in dataLayer and are
// replayed once GTM loads (see lib/consent.js).
export default function GtmPageViews() {
  const location = useLocation();

  useEffect(() => {
    // react-helmet-async writes document.title in its own effect, which may not
    // have flushed yet. Wait a tick so the title we report is the new page's.
    const id = setTimeout(() => {
      track("spa_pageview", {
        page_path: location.pathname + location.search,
        page_location: window.location.href,
        page_title: document.title,
      });
    }, 50);
    return () => clearTimeout(id);
  }, [location.pathname, location.search]);

  return null;
}
