// Notifies IndexNow (fanned out to Bing, Yandex, Seznam.cz, Naver and other
// participating engines — NOT Google, which doesn't support IndexNow) that
// every URL in public/sitemap.xml is new/updated, so they can (re)crawl it
// immediately instead of waiting for their next scheduled crawl.
//
// The key file at public/<KEY>.txt must already be live on the domain
// (i.e. deployed) before this script is run, since IndexNow verifies
// ownership by fetching https://ytwc.in/<KEY>.txt and checking it matches.
//
// Run after every deploy that adds/changes/removes pages:
//   npm run indexnow
const fs = require("fs");
const path = require("path");
const https = require("https");

const HOST = "ytwc.in";
const KEY = "1dad8ff3b54440a69df837f11c4312c8";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_FILE = path.join(__dirname, "../public/sitemap.xml");
const ENDPOINT = "https://api.indexnow.org/indexnow";

function extractUrls(sitemapXml) {
  const matches = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)];
  return matches.map((m) => m[1].trim());
}

function submit(urlList) {
  const body = JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  });

  return new Promise((resolve, reject) => {
    const req = https.request(
      ENDPOINT,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => resolve({ statusCode: res.statusCode, data }));
      }
    );
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

async function main() {
  const sitemapXml = fs.readFileSync(SITEMAP_FILE, "utf-8");
  const urlList = extractUrls(sitemapXml);
  if (urlList.length === 0) {
    console.error("No <loc> URLs found in", SITEMAP_FILE);
    process.exit(1);
  }

  console.log(`Submitting ${urlList.length} URLs to IndexNow (key location: ${KEY_LOCATION})...`);
  const { statusCode, data } = await submit(urlList);

  // IndexNow returns 200 (or 202) on success, with an empty or minimal body.
  if (statusCode === 200 || statusCode === 202) {
    console.log(`Success (HTTP ${statusCode}). Bing/Yandex/etc. notified.`);
  } else {
    console.error(`IndexNow responded with HTTP ${statusCode}: ${data}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("IndexNow submission failed:", err);
  process.exit(1);
});
