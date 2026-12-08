import type { SanityExperience } from "@/sanity/types";

const DAY = 24 * 60 * 60 * 1000;

/**
 * Whole years actually worked, from the experience entries in Sanity.
 * Overlapping jobs are counted once, so the number stays honest.
 */
export function yearsOfExperience(
  experiences: SanityExperience[],
  now = new Date(),
): number {
  const ranges = experiences
    .map((e) => [
      new Date(e.startDate).getTime(),
      e.isPresent || !e.endDate ? now.getTime() : new Date(e.endDate).getTime(),
    ])
    .filter(([start, end]) => end > start)
    .sort((a, b) => a[0] - b[0]);

  let total = 0;
  let curStart = -Infinity;
  let curEnd = -Infinity;
  for (const [start, end] of ranges) {
    if (start > curEnd) {
      if (curEnd > curStart) total += curEnd - curStart;
      curStart = start;
      curEnd = end;
    } else {
      curEnd = Math.max(curEnd, end);
    }
  }
  if (curEnd > curStart) total += curEnd - curStart;

  return Math.floor(total / (365.25 * DAY));
}

export function formatMonth(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatDay(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Internal detail page when the project has a slug, else its live/repo URL. */
export function projectHref(p: {
  slug: { current: string } | null;
  liveDemoUrl: string | null;
  repositoryUrl: string | null;
}): { href: string; external: boolean } {
  if (p.slug?.current) return { href: `/projects/${p.slug.current}`, external: false };
  const ext = p.liveDemoUrl || p.repositoryUrl;
  return ext ? { href: ext, external: true } : { href: "/projects", external: false };
}
