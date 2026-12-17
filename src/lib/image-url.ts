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
