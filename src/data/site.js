// Central content/data for the YTWC marketing site.

export const COMPANY = {
  name: "YTWC Pvt Ltd",
  wordmark: "YTWC",
  // White-ink-on-transparent variant for the dark header/footer (self-hosted, properly
  // trimmed and alpha-masked — the original CDN asset had an opaque white background,
  // which turned solid black when CSS-inverted for dark backgrounds).
  logo: "/logo-white.png",
  phones: ["+91 99904 33338"],
  whatsapp: "919990433338",
  email: "connect@ytwc.in",
  // Google Business Profile "YTWC - Creative Agency": short link for clicks, CID for the embedded map.
  gmbUrl: "https://maps.app.goo.gl/gGm2Yd3SK9rwLL9u5",
  gmbCid: "10225540556296767454",
  // Google Business Profile rating as of 2026-10-15; update when it changes.
  gmbRating: { value: "4.9", count: 28 },
  address: {
    line: "Plot No. 70, Avenue 77, Sector 77",
    city: "Gurugram, Haryana 122004",
    full: "Plot No. 70, Avenue 77, Sector 77, Gurugram, Haryana 122004",
    geo: { lat: 28.389188, lng: 76.978563 },
  },
  hours: "Mon – Sat · 10:00 AM – 7:00 PM",
  social: {
    instagram: "https://www.instagram.com/ytwc.prod.house/",
    linkedin: "https://www.linkedin.com/company/ytwc/",
    youtube: "https://www.youtube.com/@YTWC-Studio",
    facebook: "https://www.facebook.com/YTWC.Prod.House",
  },
};

// Real clients (verified against Zoho Books records) shown in the homepage
// trust bar. `logo` is optional — clients without a sourced logo file render
// as a text wordmark instead (handled in Home.jsx).
export const CLIENTS = [
  { name: "SRF Limited", logo: "/clients/srf.svg" },
  { name: "SS Innovations", logo: "/clients/ssi.webp" },
  { name: "Giesecke+Devrient", logo: "/clients/gd.svg" },
  { name: "Gütermann", logo: "/clients/gutermann.svg" },
  { name: "Preferred Square", logo: "/clients/preferred-square.png" },
  { name: "Heliware", logo: "/clients/heliware.webp" },
];

// Third-party citation/listing profiles (Clutch, GoodFirms, Crunchbase, Behance, etc.).
// Fill in `url` once a profile is actually live — Footer only renders entries that
// have one, so nothing broken/empty ever ships to visitors in the meantime.
export const CITATIONS = [
  { name: "Clutch", url: null },
  { name: "GoodFirms", url: null },
  { name: "Crunchbase", url: null },
  { name: "Behance", url: null },
];

export const whatsappLink = (msg = "Hi YTWC, I'd like to discuss a project.") =>
  `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(msg)}`;

// Opens the YTWC Google Business Profile (directions, reviews, hours) in Google Maps.
export const mapsDirectionsLink = () =>
  COMPANY.gmbUrl;

// Same profile link — used by every address link on the site.
export const mapsPlaceLink = () =>
  COMPANY.gmbUrl;

// Embeddable map showing the Business Profile listing (by CID) — no API key needed.
export const mapsEmbedSrc = () =>
  `https://maps.google.com/maps?cid=${COMPANY.gmbCid}&z=16&output=embed`;

// Grouped mega-menu for the header Services dropdown.
export const MENU_SERVICES = {
  production: {
    hub: { label: "Production Services", to: "/video-production-services" },
    items: [
      { label: "Corporate Film Production", to: "/services/corporate-film-production" },
      { label: "Ad Film & TVC Production", to: "/services/ad-film-production" },
      { label: "TVC Production House", to: "/services/tvc-production" },
      { label: "Industrial & Factory Shoots", to: "/services/industrial-photography-videography" },
      { label: "Corporate Photography", to: "/services/corporate-photography" },
      { label: "Product & Jewellery Photography", to: "/services/product-photography" },
      { label: "Corporate Event Coverage", to: "/services/corporate-event-photography-videography" },
      { label: "Founder & CEO Portfolio Shoot", to: "/services/founder-director-portfolio-shoot" },
      { label: "Training & Explainer Videos", to: "/services/training-explainer-videos" },
      { label: "Real Estate Photography & Video", to: "/services/real-estate-photography-videography" },
      { label: "Video Editing Services", to: "/services/video-editing-services" },
      { label: "Drone & Aerial Photography", to: "/services/drone-photography-videography" },
    ],
  },
  live: {
    hub: { label: "Live Streaming Services", to: "/live-streaming-services" },
    items: [
      { label: "Corporate Live Streaming & Webcasting", to: "/services/corporate-event-live-streaming" },
      { label: "Wedding Live Streaming", to: "/services/wedding-live-streaming" },
      { label: "YouTube Live Streaming", to: "/live-streaming-services#youtube-live-streaming" },
      { label: "Multi-Camera Live Production", to: "/live-streaming-services#multi-camera-live-production" },
    ],
  },
  marketing: {
    hub: { label: "Marketing Services", to: "/marketing-services" },
    items: [
      { label: "Social Media Management", to: "/services/social-media-management" },
      { label: "Digital Marketing", to: "/services/digital-marketing" },
      { label: "Content Creation", to: "/services/content-creation" },
      { label: "Branding & Design", to: "/services/branding-design" },
    ],
  },
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/video-production-services", mega: true },
  { label: "Portfolio", to: "/portfolio" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export const IMAGES = {
  heroHome:
    "https://images.unsplash.com/photo-1607276159787-9ef4db5c0d0b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHw0fHxjaW5lbWF0aWMlMjBmaWxtJTIwY2FtZXJhJTIwc2V0fGVufDB8fHx8MTc4MzQwODA2MHww&ixlib=rb-4.1.0&q=75&w=1600",
  heroService:
    "https://images.unsplash.com/photo-1632187989763-c9c620420b4d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjBmaWxtJTIwY3JldyUyMHdvcmtpbmclMjBvbiUyMHNldHxlbnwwfHx8fDE3ODM0MDgwNzJ8MA&ixlib=rb-4.1.0&q=75&w=1600",
  corporateOffice:
    "https://images.unsplash.com/photo-1714974528718-b3b52f91c334?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBjb3Jwb3JhdGUlMjBidXNpbmVzcyUyMG1lZXRpbmd8ZW58MHx8fHwxNzgzNDA4MDczfDA&ixlib=rb-4.1.0&q=75&w=1600",
  camera:
    "https://images.unsplash.com/photo-1619099619226-f96e319e3732?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwzfHxjaW5lbWF0aWMlMjBmaWxtJTIwY2FtZXJhJTIwc2V0fGVufDB8fHx8MTc4MzQwODA2MHww&ixlib=rb-4.1.0&q=75&w=1600",
  drone:
    "https://images.unsplash.com/photo-1768571845597-38f066307f1e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwzfHxkcm9uZSUyMGZseWluZyUyMGNpdHlzY2FwZXxlbnwwfHx8fDE3ODM0MDgwNjB8MA&ixlib=rb-4.1.0&q=75&w=1600",
  crew:
    "https://images.unsplash.com/photo-1581609784724-68d753c36494?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHw0fHxwcm9mZXNzaW9uYWwlMjBmaWxtJTIwY3JldyUyMHdvcmtpbmclMjBvbiUyMHNldHxlbnwwfHx8fDE3ODM0MDgwNzJ8MA&ixlib=rb-4.1.0&q=75&w=1600",
};

export const SERVICES = [
  { icon: "Film", title: "Corporate Film Production", slug: "corporate-film-production", desc: "Company profiles and brand films that make Delhi NCR businesses look world-class." },
  { icon: "Clapperboard", title: "Ad Films & TVC", slug: "ad-film-production", desc: "High-impact commercials and TVCs shot and finished in-house in Gurgaon." },
  { icon: "Factory", title: "Industrial & Factory Shoots", slug: "industrial-photography-videography", desc: "Plant walkthroughs and process films across Manesar and Delhi NCR industrial belts." },
  { icon: "Camera", title: "Corporate Photography", slug: "corporate-photography", desc: "Headshots, offices and events captured with editorial polish." },
  { icon: "Send", title: "Drone & Aerial Photography", slug: "drone-photography-videography", desc: "Certified pilots, fully compliant aerial cinematography across Gurgaon & NCR." },
  { icon: "Package", title: "Product Shoots", slug: "product-photography", desc: "Studio-grade product and packshot photography with lighting control." },
  { icon: "Share2", title: "Social Media Management", slug: "social-media-management", desc: "Always-on content, reels and community management for growing brands." },
  { icon: "TrendingUp", title: "Digital Marketing", slug: "digital-marketing", desc: "Performance campaigns, SEO and paid media that drive measurable ROI." },
  { icon: "Scissors", title: "Video Editing Services", slug: "video-editing-services", desc: "Professional editing, grading and finishing for your footage or ours." },
];

// Which slugs belong to the marketing hub (for breadcrumbs).
export const MARKETING_SLUGS = ["social-media-management", "digital-marketing", "content-creation", "branding-design"];

export const STATS = [
  "160+ Corporate Projects",
  "Own Studio in Sector 77",
  "In-House Crew & Equipment",
  "Trained & Certified Drone Pilots",
];

export const WHY = [
  { icon: "Building2", title: "Own Studio", desc: "A fully-equipped studio in Sector 77, Gurugram — no rental delays, total creative control." },
  { icon: "Workflow", title: "End-to-End", desc: "From concept and script to shoot, edit and final delivery — all under one roof." },
  { icon: "MapPin", title: "NCR-Wide Coverage", desc: "Gurgaon · Delhi · Noida · Faridabad · Manesar — our crew travels across Delhi NCR." },
  { icon: "Zap", title: "Fast Turnaround", desc: "Structured pipelines and in-house editors mean quick, reliable delivery." },
];

export const TESTIMONIALS = [
  { quote: "Perfect Agency For Productions & Shoots!!", name: "Romio Malik", company: "Google review" },
  { quote: "Excellent service and creative team. Totally satisfied with their work!", name: "Amit Saini", company: "Google review" },
  { quote: "Professionally handle the photoshoot of my corporate party and edited within time", name: "Dhruv Kapoor", company: "Google review" },
];

export const HOME_FAQS = [
  { q: "What services does YTWC provide?", a: "YTWC is a full-service production house and marketing agency offering corporate films, ad films & TVCs, industrial and factory shoots, corporate photography, drone & aerial photography, product shoots, plus social media management and digital marketing — all delivered in-house from our Gurgaon studio." },
  { q: "Which areas do you serve?", a: "We serve all of Delhi NCR including Gurgaon (Gurugram), Delhi, Noida, Greater Noida, Faridabad, Manesar, Ghaziabad and Sonipat. Our base and studio are in Sector 77, Gurugram." },
  { q: "Do you have your own studio?", a: "Yes. We operate our own fully-equipped studio in Sector 77, Gurugram, with in-house crew and equipment — giving you speed, flexibility and consistent quality." },
  { q: "How much does a corporate video cost?", a: "Costs depend on scope, shoot days, locations and post-production. Most corporate films are custom-quoted; share your brief and we'll send a tailored quote within 24 hours." },
  { q: "How do I get a quote?", a: "Click 'Get a Quote' or message us on WhatsApp with a short brief. We respond within one business day with an approach and estimate." },
];

// videoUrl: paste a YouTube link (any format) to make a portfolio card open a
// video lightbox on click. Leave blank/undefined to keep it as a photo-only card.
export const PORTFOLIO = [
  { title: "TechCorp Brand Film", cat: "Corporate Films", img: IMAGES.crew, alt: "corporate brand film shoot in a Gurgaon office", videoUrl: "" },
  { title: "AutoParts TVC", cat: "Ad Films", img: IMAGES.camera, alt: "ad film TVC production set in Delhi NCR", videoUrl: "https://drive.google.com/file/d/1dGSlWOjQ6hBvErXbepNSXzSxAIXgJ1mz/view?usp=drive_link" },
  { title: "Factory Inauguration — Manesar", cat: "Industrial", img: "/portfolio/manesar-factory-inauguration.jpg", alt: "factory inauguration event at an industrial plant in Manesar, Gurugram", videoUrl: "" },
  { title: "Railway Yard Aerial Reel", cat: "Drone", img: IMAGES.drone, alt: "drone aerial videography of a railway yard", videoUrl: "https://youtu.be/83hh2XryWys" },
  { title: "Leadership Headshots", cat: "Photography", subcat: "portrait", img: "/portfolio/psquare-headshot-1.jpg", alt: "corporate executive headshot photography in a Gurgaon office", videoUrl: "" },
  { title: "FMCG Product Series", cat: "Photography", subcat: "product", img: IMAGES.camera, alt: "product photography shoot in Gurgaon studio", videoUrl: "https://drive.google.com/file/d/1Qff4KuTvzmjHnYkFAX2d55ynSis4Zu-G/view?usp=sharing" },
  { title: "Cyber City Corporate Film", cat: "Corporate Films", img: IMAGES.heroService, alt: "corporate video shoot in Cyber City Gurgaon", videoUrl: "" },
  { title: "Real Estate Flythrough", cat: "Ad Films", img: "/portfolio/airbnb-dlf-interior-1.jpg", alt: "drone flyover of real estate project in Delhi NCR", videoUrl: "https://drive.google.com/file/d/1LFltCZ7DnB--wLAP2OEiPum9Kg4Uza8Y/view?usp=sharing" },
  { title: "Startup Founder Story", cat: "Corporate Films", img: IMAGES.heroHome, alt: "founder interview corporate film in Gurgaon", videoUrl: "" },
  { title: "Festive Campaign TVC", cat: "Ad Films", img: IMAGES.heroService, alt: "festive ad film campaign production in Delhi NCR", videoUrl: "" },
  { title: "Logistics Facility Aerial View", cat: "Industrial", img: "/portfolio/logistics-aerial.jpg", alt: "drone aerial view of a logistics and warehouse facility in Delhi NCR", videoUrl: "" },
  { title: "Event Highlights 2026 Cinematic Drone View", cat: "Photography", subcat: "event", img: IMAGES.corporateOffice, alt: "corporate event coverage with cinematic drone views in Gurgaon", videoUrl: "https://youtu.be/wNw6F0-_fCY" },
  { title: "Executive Portrait Session", cat: "Photography", subcat: "portrait", img: "/portfolio/psquare-headshot-2.jpg", alt: "executive portrait photography for a corporate leader in Gurgaon", videoUrl: "" },
  { title: "Corporate Sports Day", cat: "Photography", subcat: "event", img: "/portfolio/gedi-event.jpg", alt: "corporate sports day event coverage photography for a client in Delhi NCR", videoUrl: "" },
  { title: "Real Estate Interior Photography", cat: "Photography", subcat: "real-estate", img: "/portfolio/airbnb-dlf-interior-2.jpg", alt: "interior real estate photography of a residence in DLF, Gurgaon", videoUrl: "" },
  { title: "Bedroom Interior Photography", cat: "Photography", subcat: "real-estate", img: "/portfolio/bedroom-interior.jpg", alt: "bedroom interior real estate photography of a residence in DLF, Gurgaon", videoUrl: "" },
  { title: "Team Sports Day Coverage", cat: "Photography", subcat: "event", img: "/portfolio/team-sports-day.jpg", alt: "corporate team sports day event coverage photography in Delhi NCR", videoUrl: "" },
  { title: "Corporate Team Photoshoot", cat: "Photography", subcat: "portrait", img: "/portfolio/team-photoshoot.jpg", alt: "corporate team group photoshoot for a client in Delhi NCR", videoUrl: "" },
  { title: "Executive Portrait — Office Hallway", cat: "Photography", subcat: "portrait", img: "/portfolio/executive-portrait-hallway.jpg", alt: "executive portrait photography in a corporate office hallway in Gurgaon", videoUrl: "" },
  { title: "Leadership Portrait — City View", cat: "Photography", subcat: "portrait", img: "/portfolio/leadership-portrait-cityview.jpg", alt: "leadership portrait photography with a city skyline view in Gurgaon", videoUrl: "" },
  { title: "College Convocation Event Coverage", cat: "Photography", subcat: "event", img: "/portfolio/college-convocation-event.jpg", alt: "college convocation and annual event coverage photography in Delhi NCR", videoUrl: "" },
];

export const PORTFOLIO_FILTERS = ["All", "Corporate Films", "Ad Films", "Industrial", "Photography", "Drone"];
