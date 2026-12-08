import type { Metadata } from "next";

// Single source of truth for site-wide SEO values.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://simuratli.com"
).replace(/\/$/, "");

export const SITE_NAME = "Eljan Simuratli";
export const SITE_TITLE = "Eljan Simuratli — Senior Frontend Engineer";
export const SITE_DESCRIPTION =
  "Eljan Simuratli is a Senior Frontend Engineer in Baku, Azerbaijan, building fast, accessible React, Next.js and TypeScript apps and AI/LLM integrations.";
export const JOB_TITLE = "Senior Frontend Engineer";
export const MEDIUM_URL = "https://medium.com/@simuratli";

/**
 * Metadata for an inner page. Next.js replaces (not merges) a parent's
 * `openGraph` / `twitter` objects, so each page sets its own url and copy.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
