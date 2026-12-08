// next/image loader (see next.config.ts). Sanity's CDN resizes and converts
// images itself, which also turns the .heif uploads into webp that every
// browser can show. Anything else is served untouched.
export default function sanityImageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (!src.startsWith("https://cdn.sanity.io/")) return src;

  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("fm", "webp");
  url.searchParams.set("fit", "max");
  return url.toString();
}

/** A fixed-size JPEG for Open Graph cards (social sites reject heif/webp). */
export function sanityOgImage(src: string) {
  const url = new URL(src);
  url.searchParams.set("w", "1200");
  url.searchParams.set("h", "630");
  url.searchParams.set("fit", "crop");
  url.searchParams.set("fm", "jpg");
  return url.toString();
}
