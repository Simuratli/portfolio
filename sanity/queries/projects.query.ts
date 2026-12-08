import { groq } from "next-sanity";
import type { SanityProject } from "../types";
import { client } from "../client";

export const projectsQuery = groq`
*[_type == "project"] | order(_createdAt asc) {
    _id,
    name,
    slug,
    description,
    smallDescription,
    detailedDescription,
    image { asset -> { url } },
    featured,
    techStack,
    repositoryUrl,
    liveDemoUrl
  }`;

export async function fetchProjects(): Promise<SanityProject[]> {
  return client.fetch<SanityProject[]>(projectsQuery);
}

export const projectBySlugQuery = groq`
*[_type == "project" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    description,
    smallDescription,
    detailedDescription,
    image { asset -> { url } },
    featured,
    techStack,
    repositoryUrl,
    liveDemoUrl
  }`;

export async function fetchProjectBySlug(
  slug: string,
): Promise<SanityProject | null> {
  return client.fetch<SanityProject | null>(projectBySlugQuery, { slug });
}
