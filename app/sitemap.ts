import type { MetadataRoute } from "next";
import { fetchProjects } from "@/sanity/queries/projects.query";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const projects = await fetchProjects();

  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/projects`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...projects
      .filter((p) => p.slug?.current)
      .map((p) => ({
        url: `${SITE_URL}/projects/${p.slug!.current}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    { url: `${SITE_URL}/articles`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/cheflens`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/cheflens/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/cheflens/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/cheflens/delete-account`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
