/**
 * Prerender every SEO route (from public/sitemap.xml) into build/<route>/index.html,
 * matching the production site's static-export-then-hydrate strategy (see the
 * comment in src/index.js: "Hydrate if the markup was pre-rendered ... otherwise
 * mount fresh").
 *
 * Uses esbuild-register so this plain Node script can `require()` the JSX/ESM
 * source files directly, without going through the webpack/CRA browser build.
 */
require("esbuild-register/dist/node").register({
  target: "node18",
  jsx: "automatic",
  loader: "jsx",
});

const fs = require("fs");
const path = require("path");
const Module = require("module");

const SRC_DIR = path.resolve(__dirname, "..", "src");

// Resolve the "@/" alias (configured for webpack in craco.config.js) to src/
// so plain `require()` in this Node script can follow the same imports.
const originalResolveFilename = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
  if (request.startsWith("@/")) {
    request = path.join(SRC_DIR, request.slice(2));
  }
  return originalResolveFilename.call(this, request, ...rest);
};

// CSS has no effect on server-rendered markup (Tailwind is applied via the
// compiled stylesheet already linked in the HTML template) — stub it out.
require.extensions[".css"] = function () {};

const React = require("react");
const { renderToString } = require("react-dom/server");
const { StaticRouter } = require("react-router-dom");
const { HelmetProvider } = require("react-helmet-async");
const { QueryClient, QueryClientProvider } = require("@tanstack/react-query");

const { AppRoutes } = require("../src/App.js");

const ROOT = path.resolve(__dirname, "..");
const BUILD_DIR = path.join(ROOT, "build");
const SITEMAP = path.join(ROOT, "public", "sitemap.xml");
const TEMPLATE = path.join(BUILD_DIR, "index.html");

function routesFromSitemap() {
  const xml = fs.readFileSync(SITEMAP, "utf8");
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  return urls.map((u) => {
    const url = new URL(u);
    return url.pathname; // e.g. "/", "/about/", "/services/ad-film-production/"
  });
}

function outputPathFor(routePath) {
  if (routePath === "/") return path.join(BUILD_DIR, "index.html");
  const trimmed = routePath.replace(/^\/|\/$/g, ""); // "services/ad-film-production"
  return path.join(BUILD_DIR, trimmed, "index.html");
}

function main() {
  const template = fs.readFileSync(TEMPLATE, "utf8");
  const routes = routesFromSitemap();

  let ok = 0;
  const failed = [];

  for (const routePath of routes) {
    try {
      const helmetContext = {};
      const queryClient = new QueryClient();

      // React Router v7 doesn't mind a trailing slash mismatch against route
      // defs (paths are defined without trailing slash), so pass as-is.
      const matchLocation = routePath === "/" ? "/" : routePath.replace(/\/$/, "");

      const appHtml = renderToString(
        React.createElement(
          HelmetProvider,
          { context: helmetContext },
          React.createElement(
            QueryClientProvider,
            { client: queryClient },
            React.createElement(
              StaticRouter,
              { location: matchLocation },
              React.createElement(AppRoutes)
            )
          )
        )
      );

      const { helmet } = helmetContext;

      // Drop the template's static <title> — Helmet's <title> (injected below)
      // is the per-route one and must be the only <title> tag in the document.
      let html = template.replace(/<title>[^<]*<\/title>/, "");

      // Inject helmet-managed head tags right before </head>.
      const headExtra = [
        helmet.title.toString(),
        helmet.meta.toString(),
        helmet.link.toString(),
        helmet.script.toString(),
      ].join("");
      html = html.replace("</head>", `${headExtra}</head>`);

      // Apply <html lang="en" /> from Seo.jsx.
      if (helmet.htmlAttributes) {
        const attrs = helmet.htmlAttributes.toString();
        html = html.replace(/<html([^>]*)>/, `<html${attrs ? " " + attrs : ""}>`);
      }

      // Mount the prerendered app markup so React hydrates instead of re-mounting.
      html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

      const outPath = outputPathFor(routePath);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, html);
      ok++;
    } catch (err) {
      failed.push({ routePath, error: err.message });
    }
  }

  console.log(`Prerendered ${ok}/${routes.length} routes.`);
  if (failed.length) {
    console.log("Failed routes:");
    failed.forEach((f) => console.log(`  ${f.routePath}: ${f.error}`));
    process.exitCode = 1;
  }
}

main();
