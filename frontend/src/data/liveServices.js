import { IMAGES } from "./site";

// Live streaming service pages (rendered by ServicePage at /services/:slug) and the
// /live-streaming-services hub config (rendered by HubPage).
export const LIVE_SLUGS = [
  "youtube-live-streaming",
  "corporate-event-live-streaming",
  "multi-camera-live-production",
  "wedding-live-streaming",
  "religious-college-sports-live-streaming",
];

const PROCESS = ["Brief", "Tech Recce", "Rehearse", "Go Live", "Record & Deliver"];
const PRICING = "Live streaming packages are quoted per event — share your date and venue for a custom quote in 24 hours.";
const COMMON_INCLUDED = [
  { icon: "Cable", title: "Backup Internet", desc: "Bonded or backup internet so the stream stays up if a connection drops." },
  { icon: "Radio", title: "Multi-Platform Streaming", desc: "Stream to YouTube, Facebook, LinkedIn, Instagram, Zoom or your own website at the same time." },
  { icon: "Film", title: "Recording & Same-Day Edit", desc: "A clean recording of the full event, plus a same-day highlight edit on request." },
];

export const LIVE_PAGES = {
  "youtube-live-streaming": {
    hero: IMAGES.camera,
    h1: "YouTube Live Streaming Services in Delhi NCR & Across India",
    subline: "Professional YouTube live streaming for events, launches and webinars — multi-camera switching, graphics, backup internet and a clean recording, run by an in-house crew from Gurgaon.",
    heroAlt: "YouTube live streaming crew with camera and switcher in Delhi NCR",
    serviceType: "YouTube Live Streaming",
    meta: { title: "YouTube Live Streaming Services Delhi NCR & India | YTWC", description: "Professional YouTube live streaming in Gurgaon, Delhi NCR and across India. Multi-camera, graphics, backup internet and recording. Quote in 24 hours." },
    included: [
      { icon: "Video", title: "Multi-Camera Switching", desc: "Live switching between cameras, slides and video feeds for a broadcast look." },
      { icon: "Layers", title: "Live Graphics", desc: "Lower thirds, logos, scoreboards and branded overlays added live." },
      { icon: "Youtube", title: "YouTube Channel Setup", desc: "We set up the stream on your channel, test it and handle the stream key." },
      ...COMMON_INCLUDED,
    ],
    process: PROCESS,
    workTitle: "Recent Live & Event Work",
    whyTitle: "Why Book YTWC for YouTube Live",
    why: [
      "In-house crew and equipment from our Sector 77, Gurugram base — not a one-man webcam setup.",
      "Backup internet and a redundancy plan so your event doesn't go dark mid-stream.",
      "Stream to YouTube and other platforms together, with a recording and same-day highlight edit.",
      "Delhi NCR coverage with travel across India for larger events.",
    ],
    pricing: PRICING,
    faqs: [
      { q: "Can you live stream on our own YouTube channel?", a: "Yes. We configure the live event on your channel, run test streams ahead of time and handle the stream key, so the stream and its recording stay under your channel." },
      { q: "What happens if the internet fails during the stream?", a: "We plan for it. Our setup uses bonded or backup internet so the stream can continue if the primary connection drops." },
      { q: "Can you stream to YouTube and other platforms at the same time?", a: "Yes. We can stream to YouTube, Facebook, LinkedIn, Instagram, Zoom or your own website simultaneously." },
      { q: "Will we get a recording of the live stream?", a: "Yes. You receive a clean recording of the full event, and we can deliver a same-day highlight edit for social sharing." },
      { q: "Do you provide YouTube live streaming outside Delhi NCR?", a: "Yes. We are based in Gurugram and cover Delhi NCR directly; for events elsewhere in India, share your city and date and we'll confirm travel and crew." },
      { q: "How much does YouTube live streaming cost?", a: "It depends on the number of cameras, duration, graphics and venue. Share your event details for a custom quote within 24 hours." },
    ],
    related: [
      { title: "Multi-Camera Live Production", slug: "multi-camera-live-production" },
      { title: "Corporate Event Live Streaming", slug: "corporate-event-live-streaming" },
      { title: "Live Streaming Services Hub", to: "/live-streaming-services" },
    ],
    relatedLine: false,
  },

  "corporate-event-live-streaming": {
    hero: IMAGES.corporateOffice,
    h1: "Corporate Event Live Streaming in Gurgaon & Delhi NCR",
    subline: "Live stream conferences, town halls, AGMs, product launches and webinars to employees, investors and customers — with multi-camera switching, graphics and backup internet.",
    heroAlt: "corporate conference being live streamed with multiple cameras in Gurgaon",
    serviceType: "Corporate Event Live Streaming",
    meta: { title: "Corporate Event Live Streaming Gurgaon & Delhi NCR | YTWC", description: "Live streaming for conferences, town halls, AGMs and product launches in Gurgaon and Delhi NCR. Multi-camera, graphics, backup internet. Quote in 24 hours." },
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
      { q: "How much does corporate event live streaming cost?", a: "It depends on duration, cameras, graphics and venue. Share your event details for a custom quote within 24 hours." },
    ],
    related: [
      { title: "YouTube Live Streaming", slug: "youtube-live-streaming" },
      { title: "Corporate Event Coverage", slug: "corporate-event-photography-videography" },
      { title: "Multi-Camera Live Production", slug: "multi-camera-live-production" },
    ],
    relatedLine: false,
  },

  "multi-camera-live-production": {
    hero: IMAGES.heroService,
    h1: "Multi-Camera Live Production in Delhi NCR",
    subline: "A full live production crew with camera operators, a vision switcher, graphics and audio — turning any stage, studio or venue into a broadcast-style live show.",
    heroAlt: "multi-camera live production crew with switcher and monitors in Delhi NCR",
    serviceType: "Multi-Camera Live Production",
    meta: { title: "Multi-Camera Live Production Delhi NCR | YTWC", description: "Multi-camera live production with switcher, graphics and audio in Gurgaon and Delhi NCR. Broadcast-style live shows for events and studios." },
    included: [
      { icon: "Video", title: "Camera Crew", desc: "Experienced operators covering wide, close and roaming angles." },
      { icon: "SlidersHorizontal", title: "Vision Switcher & Control", desc: "Live switching and mixing from a production control point at the venue." },
      { icon: "Layers", title: "Graphics & Replays", desc: "Lower thirds, tickers, scoreboards and branded overlays added live." },
      { icon: "Mic", title: "Live Audio Mixing", desc: "Clean mixed audio from mics, music and presentation sources." },
      ...COMMON_INCLUDED,
    ],
    process: PROCESS,
    workTitle: "Recent Live Production Work",
    whyTitle: "Why Choose YTWC for Live Production",
    why: [
      "A production crew that also shoots films, so camera work and framing look cinematic, not just functional.",
      "Switcher and graphics operated live by a dedicated operator.",
      "Redundant internet planning so the show keeps going.",
      "Your own studio option in Sector 77, Gurugram, as well as on-location shoots.",
    ],
    pricing: PRICING,
    faqs: [
      { q: "How many cameras can you run?", a: "The camera count is scoped per event based on stage size and budget. Tell us about your venue and we'll recommend a setup in your quote." },
      { q: "Do you provide graphics and a switcher?", a: "Yes. A switcher operator mixes cameras and sources live, with branded graphics such as lower thirds and overlays." },
      { q: "Can you produce a live show from your studio?", a: "Yes. We can produce live shows and interviews from our Sector 77 studio or at your venue." },
      { q: "Do you record the show as well?", a: "Yes. We record the programme output and can deliver a same-day highlight edit." },
      { q: "Where can you travel for live production?", a: "We cover Delhi NCR directly and travel across India for larger events — share your city and date to confirm." },
    ],
    related: [
      { title: "YouTube Live Streaming", slug: "youtube-live-streaming" },
      { title: "Corporate Event Live Streaming", slug: "corporate-event-live-streaming" },
      { title: "Religious, College & Sports Live", slug: "religious-college-sports-live-streaming" },
    ],
    relatedLine: false,
  },

  "wedding-live-streaming": {
    hero: IMAGES.camera,
    h1: "Wedding Live Streaming in Delhi NCR & Across India",
    subline: "Let family and friends who can't travel watch your wedding, engagement or birthday live. Wedding and social live streaming by Elegant Photos, the photo and video brand of YTWC.",
    heroAlt: "wedding ceremony being live streamed by a photography and video team in Delhi NCR",
    serviceType: "Wedding Live Streaming",
    meta: { title: "Wedding Live Streaming Delhi NCR & India | Elegant Photos", description: "Wedding, engagement and birthday live streaming in Delhi NCR and across India by Elegant Photos. YouTube live, backup internet and recording." },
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
      { q: "How much does wedding live streaming cost?", a: "It depends on the ceremonies, hours and cameras. Share your event details for a custom quote within 24 hours." },
    ],
    related: [
      { title: "YouTube Live Streaming", slug: "youtube-live-streaming" },
      { title: "Multi-Camera Live Production", slug: "multi-camera-live-production" },
      { title: "Our Brands: Elegant Photos", to: "/our-brands" },
    ],
    relatedLine: false,
  },

  "religious-college-sports-live-streaming": {
    hero: IMAGES.heroService,
    h1: "Live Streaming for Religious, College & Sports Events",
    subline: "Reliable live streaming for satsangs and temple events, college fests, tournaments and public gatherings — with multi-camera coverage, graphics and backup internet.",
    heroAlt: "live streaming crew covering a college fest stage in Delhi NCR",
    serviceType: "Event Live Streaming for Religious, College and Sports Events",
    meta: { title: "Live Streaming for Religious, College & Sports Events | YTWC", description: "Live streaming for satsangs, temple events, college fests, tournaments and rallies in Delhi NCR and across India. Multi-camera and backup internet." },
    included: [
      { icon: "Landmark", title: "Religious & Community Events", desc: "Satsangs, pujas, kathas and temple events streamed to devotees everywhere." },
      { icon: "GraduationCap", title: "College Fests & Ceremonies", desc: "Fests, convocations and cultural nights streamed to students and parents." },
      { icon: "Trophy", title: "Sports & Tournaments", desc: "Multi-camera match coverage with live scoreboards and graphics." },
      ...COMMON_INCLUDED,
    ],
    process: PROCESS,
    workTitle: "Recent Live & Event Work",
    whyTitle: "Why Organisers Choose YTWC",
    why: [
      "Multi-camera coverage that follows the action on stage, field or in the crowd.",
      "Backup internet planning for large venues and open grounds.",
      "Streaming to your YouTube channel and other platforms at the same time.",
      "Recording and highlight edits so the event lives on after the day.",
    ],
    pricing: PRICING,
    faqs: [
      { q: "Can you live stream a satsang or temple event?", a: "Yes. We stream religious and community events to YouTube or Facebook so devotees who cannot attend can watch live." },
      { q: "Do you cover college fests and tournaments?", a: "Yes. We cover college fests, convocations, sports tournaments and public events with multi-camera setups and live graphics." },
      { q: "Can you add live scoreboards or graphics?", a: "Yes. We add scoreboards, team names, sponsor logos and lower thirds as live overlays." },
      { q: "What about venues with weak internet?", a: "We plan for this in the recce and use bonded or backup internet to keep the stream stable." },
      { q: "Do you travel outside Delhi NCR?", a: "Yes. Share your city and dates and we'll confirm crew and travel for your event." },
    ],
    related: [
      { title: "Multi-Camera Live Production", slug: "multi-camera-live-production" },
      { title: "YouTube Live Streaming", slug: "youtube-live-streaming" },
      { title: "Corporate Event Live Streaming", slug: "corporate-event-live-streaming" },
    ],
    relatedLine: false,
  },
};

export const LIVE_HUB = {
  path: "/live-streaming-services",
  breadcrumb: "Live Streaming Services",
  eyebrow: "Live Streaming",
  h1: "Live Streaming Services in Delhi NCR & Across India",
  subline: "YouTube live streaming and multi-camera live production for corporate events, weddings, religious gatherings, college fests and sports — with graphics, backup internet and a recording, run by an in-house crew in Gurgaon.",
  heroAlt: "live streaming and multi-camera production crew at an event in Delhi NCR",
  heroImg: IMAGES.camera,
  meta: { title: "Live Streaming Services in Delhi NCR & India | YTWC", description: "YouTube live streaming and multi-camera live production in Gurgaon, Delhi NCR and across India for corporate events, weddings, religious, college and sports events." },
  intro: "Whether it's a boardroom town hall or a wedding with guests watching from abroad, we handle cameras, switching, graphics, internet backup and recording as one crew. Pick your event type below, or request a quote within 24 hours.",
  cards: [
    { slug: "youtube-live-streaming", title: "YouTube Live Streaming", desc: "Set up and run your live event on YouTube and other platforms." },
    { slug: "corporate-event-live-streaming", title: "Corporate Event Live Streaming", desc: "Conferences, town halls, AGMs, launches and webinars." },
    { slug: "multi-camera-live-production", title: "Multi-Camera Live Production", desc: "Camera crew, switcher, graphics and audio for broadcast-style live shows." },
    { slug: "wedding-live-streaming", title: "Wedding Live Streaming", desc: "Weddings, engagements and birthdays by Elegant Photos." },
    { slug: "religious-college-sports-live-streaming", title: "Religious, College & Sports Live", desc: "Satsangs, fests, tournaments and public events." },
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
    { q: "Do you provide live streaming services in Gurgaon and Delhi NCR?", a: "Yes. We are based in Sector 77, Gurugram and cover Gurgaon, Delhi, Noida, Faridabad, Manesar and the wider NCR." },
    { q: "Can you live stream on YouTube?", a: "Yes. We set up and run live streams on your YouTube channel, and can stream to other platforms at the same time." },
    { q: "What equipment and crew do you bring?", a: "Camera operators, a vision switcher with live graphics, audio, and bonded or backup internet, as scoped for your event." },
    { q: "Do you provide a recording after the event?", a: "Yes. You get a clean recording of the full event, and a same-day highlight edit on request." },
    { q: "Do you live stream weddings and social events?", a: "Yes. Weddings, engagements and birthdays are handled by our photo and video brand, Elegant Photos." },
    { q: "Can you travel outside Delhi NCR?", a: "Yes. Share your city and date and we'll confirm crew and travel." },
    { q: "How do I get a quote?", a: "Click 'Get a Quote' or message us on WhatsApp with your event type, date and venue. We reply within 24 hours." },
  ],
  relatedHub: { title: "Video Production Services", to: "/video-production-services" },
};
