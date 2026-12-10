// Pulls the latest uploads from the YTWC YouTube channel via its public
// Atom feed (no API key / quota needed, capped at the feed's own limit of
// ~15 most recent entries) and writes them to src/data/latestVideos.json.
// Consumed by Home.jsx ("Recent Work", first 4), Portfolio.jsx ("Latest
// Upload" banner + full "More on YouTube" grid). Run before each build:
//   npm run fetch:youtube
const fs = require("fs");
const path = require("path");
const https = require("https");

const CHANNEL_ID = "UCuxF9seWKYo09VAG1n7_MFw"; // youtube.com/@YTWC-Studio
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const OUT_FILE = path.join(__dirname, "../src/data/latestVideos.json");
const COUNT = 15;

function fetchText(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          resolve(fetchText(res.headers.location));
          return;
        }
        if (res.statusCode !== 200) {
          reject(new Error(`Request to ${url} failed with status ${res.statusCode}`));
          return;
        }
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => resolve(data));
      })
      .on("error", reject);
  });
}

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function parseEntries(xml) {
  const entries = xml.split("<entry>").slice(1);
  return entries.map((block) => {
    const videoId = (block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/) || [])[1];
    const title = decodeEntities((block.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
    const published = (block.match(/<published>([^<]+)<\/published>/) || [])[1];
    const url = (block.match(/<link rel="alternate" href="([^"]+)"/) || [])[1];
    return {
      videoId,
      title,
      publishedAt: published,
      url,
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    };
  });
}

async function main() {
  const xml = await fetchText(FEED_URL);
  const videos = parseEntries(xml)
    .filter((v) => v.videoId)
    .slice(0, COUNT);

  if (!videos.length) {
    throw new Error("No videos parsed from YouTube feed — aborting write to avoid clobbering existing data.");
  }

  const payload = { videos, fetchedAt: new Date().toISOString() };
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2) + "\n");
  console.log(`Wrote ${videos.length} videos to ${path.relative(process.cwd(), OUT_FILE)}`);
  videos.forEach((v, i) => console.log(`  ${i + 1}. ${v.title}`));
}

main().catch((err) => {
  console.error("fetchYoutubeVideos failed:", err.message);
  process.exit(1);
});
