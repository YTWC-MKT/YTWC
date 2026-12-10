// Responsive srcSet for Unsplash-hosted images (their CDN resizes via ?w=).
// Returns undefined for any other URL so local /portfolio images are left alone.
export function unsplashSrcSet(url, widths = [640, 1000, 1600]) {
  if (!url || !url.includes("images.unsplash.com") || !/[?&]w=\d+/.test(url)) return undefined;
  return widths.map((w) => `${url.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(", ");
}
