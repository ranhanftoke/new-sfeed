/**
 * Own article images live in public/images/. Normalize any own-host URL
 * (lovable.app / vercel.app / relative) to a host-relative WebP path so the
 * image loads from whichever host serves the page — the Lovable deploy lags
 * behind Vercel, so absolute lovable.app image URLs 404 on the Vercel site.
 * External (RSS) image URLs are returned untouched.
 */
const OWN_IMAGE_RE =
  /^(?:https?:\/\/(?:new-sfeed\.lovable\.app|new-sfeed\.vercel\.app))?\/images\/([^/?#]+?)\.(?:jpg|jpeg|png|webp)(?:[?#].*)?$/i;

export function normalizeOwnImage(image: string | null | undefined): string | null {
  if (!image) return null;
  const m = OWN_IMAGE_RE.exec(image);
  if (!m) return image;
  const base = m[1];
  return `/images/${base}.webp`;
}

/** Absolute URL for og:image / twitter:image / JSON-LD (crawlers need absolute). */
export function absoluteImageUrl(image: string | null | undefined): string | null {
  const normalized = normalizeOwnImage(image);
  if (!normalized) return null;
  return normalized.startsWith("/")
    ? `https://new-sfeed.lovable.app${normalized}`
    : normalized;
}

export const LEAD_IMAGE_SIZES = "(min-width: 1280px) 720px, (min-width: 1024px) 62vw, 100vw";
export const CARD_IMAGE_SIZES = "(min-width: 1280px) 360px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw";
export const ARTICLE_IMAGE_SIZES = "(min-width: 1280px) 840px, (min-width: 1024px) 72vw, 100vw";

/**
 * BBC's image CDN supports the same asset at several exact widths. Supplying
 * those variants lets phones download a small image while large, high-DPR
 * screens still receive a sharp one. Unknown or signed CDNs stay untouched.
 */
export function responsiveImageSrcSet(image: string | null | undefined): string | undefined {
  if (!image) return undefined;
  const modern = /^(https:\/\/ichef\.bbci\.co\.uk\/(?:ace|news)\/(?:standard|ws)\/)\d+(\/.*)$/i.exec(image);
  if (modern) {
    return [480, 800, 1200]
      .map((width) => `${modern[1]}${width}${modern[2]} ${width}w`)
      .join(", ");
  }
  const legacy = /^(https:\/\/ichef\.bbci\.co\.uk\/images\/ic\/)\d+x\d+(\/.*)$/i.exec(image);
  if (legacy) {
    return [480, 800, 1200]
      .map((width) => `${legacy[1]}${width}x${Math.round(width * 9 / 16)}${legacy[2]} ${width}w`)
      .join(", ");
  }
  return undefined;
}
