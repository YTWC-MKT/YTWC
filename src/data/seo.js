// SEO helpers: canonical site URL + JSON-LD structured data builders.
export const SITE_URL = "https://ytwc.in";

// The prerender build writes every route as `route/index.html` (and the sitemap
// lists trailing-slash URLs to match), so every canonical/schema URL built from a
// path must carry the same trailing slash or Google indexes both as duplicates.
export const withSlash = (path) => {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
};

const ORG_ID = `${SITE_URL}/#organization`;
const GMB_URL = "https://maps.app.goo.gl/gGm2Yd3SK9rwLL9u5";

const AREA_SERVED = [
  { "@type": "City", name: "Gurugram" },
  { "@type": "City", name: "Delhi" },
  { "@type": "City", name: "Noida" },
  { "@type": "City", name: "Faridabad" },
  { "@type": "City", name: "Manesar" },
  { "@type": "AdministrativeArea", name: "Delhi NCR" },
];

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Plot No. 70, Avenue 77, Sector 77",
  addressLocality: "Gurugram",
  addressRegion: "Haryana",
  postalCode: "122004",
  addressCountry: "IN",
};

const STUDIO_GEO = { "@type": "GeoCoordinates", latitude: 28.389188, longitude: 76.978563 };

// Matches COMPANY.hours in site.js: Mon – Sat, 10:00 – 19:00.
const OPENING_HOURS = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "19:00",
  },
];

export const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: "YTWC Pvt Ltd",
  alternateName: "YTWC Production House, Gurgaon",
  url: SITE_URL,
  image: `${SITE_URL}/logo-white.png`,
  logo: `${SITE_URL}/logo-white.png`,
  description:
    "Corporate video production house and creative marketing agency in Sector 77, Gurugram, serving all of Delhi NCR.",
  telephone: "+91-9990433338",
  email: "connect@ytwc.in",
  address: ADDRESS,
  geo: STUDIO_GEO,
  hasMap: GMB_URL,
  openingHoursSpecification: OPENING_HOURS,
  areaServed: AREA_SERVED,
  sameAs: [
    GMB_URL,
    "https://www.instagram.com/ytwc.prod.house/",
    "https://www.youtube.com/@YTWC-Studio",
    "https://www.facebook.com/YTWC.Prod.House",
    "https://www.linkedin.com/company/ytwc/",
  ],
};

// Homepage-only: tells search engines the site's name and who publishes it.
export const webSiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "YTWC Production House, Gurgaon",
  publisher: { "@id": ORG_ID },
  inLanguage: "en-IN",
});

// Crumbs without a link are only valid as the final item (Google ignores `item`
// there, and rejects an unlinked crumb in the middle), so unlinked middle crumbs
// such as the non-existent "Industries" index are dropped from the schema.
export const breadcrumbSchema = (items = []) => {
  const lastIndex = items.length - 1;
  const usable = items.filter((it, i) => it.to || i === lastIndex);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: usable.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      ...(it.to ? { item: `${SITE_URL}${withSlash(it.to)}` } : {}),
    })),
  };
};

// Starting prices, taken from the pricing shown on each service page. Services
// not listed here are custom-quoted and publish no price.
const SERVICE_OFFERS = {
  "corporate-film-production": { min: 25000, max: 50000, unit: "per project" },
  "ad-film-production": { min: 150000, unit: "per project" },
  "tvc-production": { min: 150000, unit: "per project" },
  "industrial-photography-videography": { min: 30000, unit: "per day" },
  "corporate-photography": { min: 15000, unit: "per day" },
  "drone-photography-videography": { min: 15000, unit: "per shoot" },
  "social-media-management": { min: 35000, unit: "per month" },
  "digital-marketing": { min: 35000, unit: "per month" },
  "content-creation": { min: 35000, unit: "per month" },
};

export const serviceSchema = ({ name, serviceType, path, description, slug }) => {
  const url = `${SITE_URL}${withSlash(path)}`;
  const offer = SERVICE_OFFERS[slug];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType: serviceType || name,
    ...(description ? { description } : {}),
    url,
    provider: { "@id": ORG_ID },
    areaServed: AREA_SERVED,
    ...(offer
      ? {
          offers: {
            "@type": "Offer",
            url,
            priceCurrency: "INR",
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "INR",
              minPrice: offer.min,
              ...(offer.max ? { maxPrice: offer.max } : {}),
              unitText: offer.unit,
            },
          },
        }
      : {}),
  };
};

export const faqSchema = (faqs = []) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

// hasStudio locations are the Sector 77 studio itself; the other location pages are
// service-area pages, so they keep the studio address but publish no map pin of
// their own (a Delhi or Noida pin would misstate where the studio is).
export const localBusinessSchema = ({ name, path, hasStudio = false, localities = [] }) => {
  const url = `${SITE_URL}${withSlash(path)}`;
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${url}#localbusiness`,
    name,
    url,
    image: `${SITE_URL}/logo-white.png`,
    telephone: "+91-9990433338",
    email: "connect@ytwc.in",
    address: ADDRESS,
    areaServed: [...AREA_SERVED, ...localities.map((n) => ({ "@type": "Place", name: n }))],
    parentOrganization: { "@id": ORG_ID },
    openingHoursSpecification: OPENING_HOURS,
    ...(hasStudio ? { geo: STUDIO_GEO, hasMap: GMB_URL } : {}),
  };
};

export const articleSchema = ({ headline, path, image, date }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline,
  image,
  datePublished: date,
  author: { "@type": "Person", name: "Lokesh Yadav" },
  publisher: { "@id": ORG_ID },
  mainEntityOfPage: `${SITE_URL}${withSlash(path)}`,
});

// One VideoObject per YouTube upload (from src/data/latestVideos.json). Only videos
// with a thumbnail and upload date are emitted, since Google requires both.
export const videoListSchema = (videos = []) =>
  videos
    .filter((v) => v.videoId && v.thumbnail && v.publishedAt && v.title)
    .map((v) => ({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: v.title,
      description: `${v.title} — a video by YTWC Production House, Gurgaon.`,
      thumbnailUrl: v.thumbnail,
      uploadDate: v.publishedAt,
      embedUrl: `https://www.youtube.com/embed/${v.videoId}`,
      publisher: { "@id": ORG_ID },
    }));
