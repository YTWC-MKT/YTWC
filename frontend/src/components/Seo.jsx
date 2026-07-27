import { Helmet } from "react-helmet-async";
import { SITE_URL, DEFAULT_OG_IMAGE, ORG_SCHEMA, breadcrumbSchema, withSlash } from "../data/seo";

// Renders per-page <title>, meta description, canonical + JSON-LD (Org + Breadcrumb always,
// plus any extra schemas passed in). Captured into static HTML during prerender.
export default function Seo({ title, description, path = "", breadcrumbs, schemas = [], image }) {
  const canonical = `${SITE_URL}${withSlash(path)}`;
  const ogImage = image || DEFAULT_OG_IMAGE;
  const graph = [ORG_SCHEMA];
  if (breadcrumbs && breadcrumbs.length) graph.push(breadcrumbSchema(breadcrumbs));
  graph.push(...schemas);

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="YTWC" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      {graph.map((s, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
      ))}
    </Helmet>
  );
}
