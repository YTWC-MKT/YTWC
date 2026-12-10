import { IMAGES } from "./site";

// Live streaming service pages (rendered by ServicePage at /services/:slug) and the
// /live-streaming-services hub config (rendered by HubPage).
export const LIVE_SLUGS = [
  "corporate-event-live-streaming",
  "wedding-live-streaming",
];

const PROCESS = ["Brief", "Tech Recce", "Rehearse", "Go Live", "Record & Deliver"];
const PRICING = "Live streaming packages are quoted per event — share your date and venue for a custom quote in 24 hours.";
const COMMON_INCLUDED = [
  { icon: "Cable", title: "Backup Internet", desc: "Bonded or backup internet so the stream stays up if a connection drops." },
  { icon: "Radio", title: "Multi-Platform Streaming", desc: "Stream to YouTube, Facebook, LinkedIn, Instagram, Zoom or your own website at the same time." },
  { icon: "Film", title: "Recording & Same-Day Edit", desc: "A clean recording of the full event, plus a same-day highlight edit on request." },
];

export const LIVE_PAGES = {

  "corporate-event-live-streaming": {
    hero: IMAGES.corporateOffice,
    h1: "Corporate Live Streaming & Webcasting Services in Gurgaon & Delhi NCR",
    subline: "Corporate event live streaming and webcasting for conferences, town halls, AGMs, product launches and webinars — multi-camera switching, graphics and backup internet for employees, investors and customers.",
    heroAlt: "corporate conference being live streamed with multiple cameras in Gurgaon",
    serviceType: "Corporate Live Streaming & Webcasting",
    meta: { title: "Corporate Live Streaming & Webcasting Delhi NCR | YTWC", description: "Corporate live streaming and webcasting for conferences, AGMs and launches in Gurgaon and Delhi NCR. Multi-camera, graphics, backup internet. Get a quote." },
    included: [
      { icon: "Presentation", title: "Slides & Presenter Feeds", desc: "Presentations, speakers and video clips mixed live into one polished stream." },
      { icon: "Video", title: "Multi-Camera Coverage", desc: "Stage, audience and speaker angles switched live by a dedicated operator." },
      { icon: "Layers", title: "Branded Graphics", desc: "Your logo, speaker names and sponsor slides as live overlays." },
      ...COMMON_INCLUDED,
    ],
    process: PROCESS,
    workTitle: "Recent Corporate Event Work",
    whyTitle: "Why Companies Choose YTWC for Live Events",
    why: [
      "One crew for live streaming, event photography and video — no coordinating multiple vendors.",
      "A tech recce and rehearsal before the event so show day runs smoothly.",
      "Backup internet and recording, with a same-day highlight edit for internal comms and social.",
      "Experience with corporate events across Gurgaon, Delhi, Noida and the wider NCR.",
    ],
    pricing: PRICING,
    faqs: [
      { q: "What corporate events can you live stream?", a: "Conferences, town halls, AGMs, product launches, award nights, training sessions and hybrid events or webinars." },
      { q: "Can you stream to a private audience only?", a: "Yes. We can use unlisted or private streams, or your own platform, so only invited viewers can watch." },
      { q: "Can you work with our venue's AV team?", a: "Yes. We coordinate with venue AV for audio feeds, projector signals and network access during the tech recce." },
      { q: "Do you cover hybrid events with remote speakers?", a: "Yes. We can bring remote speakers in through Zoom or similar tools and mix them into the live stream." },
      { q: "Do we also get photos and a highlight video?", a: "Yes. We can add event photography and a same-day highlight edit alongside the live stream." },
      { q: "What is the difference between live streaming and webcasting?", a: "In practice they are the same: broadcasting an event live over the internet. Companies often say 'webcast' for town halls, AGMs and investor calls, and we run both, to private or public audiences." },
      { q: "How much does corporate event live streaming cost?", a: "It depends on duration, cameras, graphics and venue. Share your event details for a custom quote within 24 hours." },
    ],
    related: [
      { title: "YouTube Live Streaming", to: "/live-streaming-services#youtube-live-streaming" },
      { title: "Corporate Event Coverage", slug: "corporate-event-photography-videography" },
      { title: "Multi-Camera Live Production", to: "/live-streaming-services#multi-camera-live-production" },
    ],
    relatedLine: false,
  },


  "wedding-live-streaming": {
    hero: IMAGES.camera,
    h1: "Wedding Live Streaming Services in Delhi NCR & Across India",
    subline: "Let family and friends who can't travel watch your wedding, engagement or birthday live. Wedding and social live streaming by Elegant Photos, the photo and video brand of YTWC.",
    heroAlt: "wedding ceremony being live streamed by a photography and video team in Delhi NCR",
    serviceType: "Wedding Live Streaming",
    meta: { title: "Wedding Live Streaming Services Delhi NCR | Elegant Photos", description: "Wedding live streaming services in Delhi NCR and across India by Elegant Photos. YouTube live for the ceremony and reception, with backup internet." },
    included: [
      { icon: "Heart", title: "Ceremony Live Stream", desc: "Pheras, jaimala, engagement and reception streamed to a private link for guests everywhere." },
      { icon: "Video", title: "Multi-Camera Coverage", desc: "Stage, mandap and family angles switched live for a polished stream." },
      { icon: "Lock", title: "Private or Public Link", desc: "Share an unlisted YouTube link with family, or go public on your channel." },
      ...COMMON_INCLUDED,
    ],
    process: ["Brief", "Venue Recce", "Test Stream", "Go Live", "Recording & Edit"],
    workTitle: "Recent Events by Elegant Photos",
    whyTitle: "Why Families Choose Elegant Photos",
    why: [
      "Your photographer and live stream crew work together, so the event stays calm and well covered.",
      "Backup internet planning, because a wedding can't be re-run.",
      "Recording plus a same-day highlight edit for relatives who missed it.",
      "Weddings, engagements, birthdays and parties across Delhi NCR and destination events across India.",
    ],
    pricing: PRICING,
    faqs: [
      { q: "Can you live stream a wedding for relatives abroad?", a: "Yes. We stream to YouTube or another platform so guests anywhere in the world can watch with just a link." },
      { q: "Can the stream be private?", a: "Yes. We can use an unlisted link so only the people you share it with can watch." },
      { q: "What if the venue has poor internet?", a: "We plan for this in the venue recce and use bonded or backup internet so the stream stays stable." },
      { q: "Do you also do wedding photography and film?", a: "Yes. Elegant Photos covers wedding, pre-wedding, engagement and birthday photography and videography, and live streaming can be added to a package." },
      { q: "Do you travel for destination weddings?", a: "Yes. We cover Delhi NCR directly and can travel for destination events — share your city and dates for a quote." },
      { q: "How do I live stream my wedding?", a: "Share your date and venue. We visit or review the venue, test the internet, set up cameras and a private or public YouTube link, and run the stream on the day so you and your family don't have to." },
      { q: "Can my wedding videographer also live stream?", a: "Yes. Elegant Photos covers wedding videography and photography, and live streaming can be added to the same team so one crew handles both." },
      { q: "How much does wedding live streaming cost?", a: "It depends on the ceremonies, hours and cameras. Share your event details for a custom quote within 24 hours." },
    ],
    related: [
      { title: "YouTube Live Streaming", to: "/live-streaming-services#youtube-live-streaming" },
      { title: "Multi-Camera Live Production", to: "/live-streaming-services#multi-camera-live-production" },
      { title: "Our Brands: Elegant Photos", to: "/our-brands" },
    ],
    relatedLine: false,
  },

};

export const LIVE_HUB = {
  path: "/live-streaming-services",
  breadcrumb: "Live Streaming Services",
  eyebrow: "Live Streaming",
  h1: "Event Live Streaming Services in Delhi NCR & Across India",
  subline: "A live streaming company and production crew in Gurgaon for corporate events, weddings, religious gatherings, college fests and sports — YouTube live, multi-camera production, graphics, backup internet and a recording.",
  heroAlt: "live streaming and multi-camera production crew at an event in Delhi NCR",
  heroImg: IMAGES.camera,
  meta: { title: "Event Live Streaming Services Delhi NCR | YTWC", description: "Event live streaming company in Gurgaon and Delhi NCR. YouTube live, multi-camera production, corporate webcasting and weddings. Get a quote in 24 hours." },
  intro: "Whether it's a boardroom town hall or a wedding with guests watching from abroad, we handle cameras, switching, graphics, internet backup and recording as one crew. Choose your event type below, or request a quote within 24 hours.",
  cards: [
    { slug: "corporate-event-live-streaming", title: "Corporate Live Streaming & Webcasting", desc: "Conferences, town halls, AGMs, launches, webinars and hybrid events." },
    { slug: "wedding-live-streaming", title: "Wedding Live Streaming", desc: "Weddings, engagements and birthdays by Elegant Photos." },
  ],
  sections: [
    {
      id: "youtube-live-streaming",
      title: "YouTube Live Streaming Services",
      body: "We set up and run your event on YouTube: channel setup, stream key, a test stream, multi-camera switching and live graphics. The same stream can go to Facebook, LinkedIn, Instagram or Zoom at the same time, and you get the recording afterwards.",
      bullets: ["Channel setup and a test stream before the event", "Public, unlisted or private viewing links", "Streaming to several platforms at once", "Recording and a same-day highlight edit"],
    },
    {
      id: "multi-camera-live-production",
      title: "Multi-Camera Live Production",
      body: "A dedicated crew with a vision switcher, live graphics and audio mixing, so your event looks like a broadcast and not a webcam. It suits conferences, launches, award nights, concerts and tournaments.",
      bullets: ["Camera operators and a live switcher operator", "Lower thirds, logos and scoreboards", "Audio mixing and venue feeds", "Tech recce and rehearsal before show day"],
    },
    {
      id: "religious-college-sports-live-streaming",
      title: "Live Streaming for Religious, College & Sports Events",
      body: "Satsangs, bhajan evenings, college fests, convocations, tournaments and public events, streamed for people who can't be there. We plan for crowds, sound and venue internet in advance.",
      bullets: ["Satsangs, temple and community events", "College fests, convocations and sports days", "Tournaments and matches with live graphics", "Backup internet for crowded venues"],
    },
  ],
  areas: {
    title: "Live Streaming Across Delhi NCR and India",
    body: "We are based in Sector 77, Gurugram and cover live events across Delhi NCR directly. For events elsewhere in India, share your city and date and we'll confirm crew and travel.",
    links: [
      { label: "Gurgaon", to: "/video-production-company-gurgaon" },
      { label: "Delhi NCR", to: "/video-production-company-delhi-ncr" },
      { label: "Noida", to: "/video-production-company-noida" },
      { label: "Delhi", to: "/video-production-company-delhi" },
    ],
  },
  faqs: [
    { q: "Are you a live streaming company in Gurgaon?", a: "Yes. We are a production house based in Sector 77, Gurugram, with our own crew and equipment, covering Gurgaon, Delhi, Noida, Faridabad, Manesar and the wider NCR." },
    { q: "Is there a live streaming company near me in Delhi NCR?", a: "If your event is in Gurgaon, Delhi, Noida, Faridabad or Manesar, our crew can reach you directly. Share your venue and date and we'll confirm." },
    { q: "Can you live stream on YouTube?", a: "Yes. We set up and run live streams on your YouTube channel, and can stream to other platforms at the same time." },
    { q: "What equipment and crew do you bring?", a: "Camera operators, a vision switcher with live graphics, audio, and bonded or backup internet, as scoped for your event." },
    { q: "Do you provide a recording after the event?", a: "Yes. You get a clean recording of the full event, and a same-day highlight edit on request." },
    { q: "Do you live stream weddings and social events?", a: "Yes. Weddings, engagements and birthdays are handled by our photo and video brand, Elegant Photos." },
    { q: "Can you travel outside Delhi NCR?", a: "Yes. Share your city and date and we'll confirm crew and travel." },
    { q: "How much does live streaming cost?", a: "It depends on the number of cameras, duration, graphics and venue. Click 'Get a Quote' or message us on WhatsApp with your event type, date and venue, and we reply within 24 hours." },
  ],
  relatedHub: { title: "Video Production Services", to: "/video-production-services" },
};
