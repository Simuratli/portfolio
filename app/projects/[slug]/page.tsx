import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText, toPlainText } from "@portabletext/react";
import PageShell from "@/components/win98/page-shell";
import { AddressBar, Chip, Group, WindowBody } from "@/components/win98/window-frame";
import { fetchProjectBySlug, fetchProjects } from "@/sanity/queries/projects.query";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/site";
import { sanityOgImage } from "@/lib/sanity-image-loader";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await fetchProjects();
  return projects
    .filter((p) => p.slug?.current)
    .map((p) => ({ slug: p.slug!.current }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);
  if (!project) return {};

  const base = pageMetadata({
    title: project.name,
    description:
      project.smallDescription ||
      `${project.name}, a project by Eljan Simuratli.`,
    path: `/projects/${slug}`,
  });
  const img = project.image?.asset?.url;
  if (!img) return base;

  const images = [{ url: sanityOgImage(img), width: 1200, height: 630, alt: project.name }];
  return {
    ...base,
    openGraph: { ...base.openGraph, images },
    twitter: { ...base.twitter, images },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);
  if (!project) notFound();

  const img = project.image?.asset?.url;
  const rawBody = project.detailedDescription?.length
    ? project.detailedDescription
    : project.description;
  // Skip the box when it would only repeat the summary shown above it.
  const body =
    rawBody?.length &&
    toPlainText(rawBody).trim() !== (project.smallDescription ?? "").trim()
      ? rawBody
      : null;
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.smallDescription,
    url: `${SITE_URL}/projects/${slug}`,
    ...(img && { image: sanityOgImage(img) }),
    ...(project.repositoryUrl && { codeRepository: project.repositoryUrl }),
    keywords: project.techStack?.join(", "),
    author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: SITE_NAME },
  };

  return (
    <PageShell
      title={project.name}
      icon="app"
      width="max-w-4xl"
      statusBar={[
        project.featured ? "★ Featured project" : "Project",
        <Link key="all" href="/projects" className="link98">
          All projects
        </Link>,
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AddressBar path={`C:\\Eljan\\Projects\\${slug}`} icon="app" />
      <WindowBody className="space-y-3 p-1">
        {img && (
          <div className="bevel-sunken relative aspect-[16/9] w-full overflow-hidden bg-white p-[2px]">
            <Image
              src={img}
              alt={`Screenshot of ${project.name}`}
              fill
              priority
              sizes="(min-width: 896px) 880px, 100vw"
              className="object-cover object-top"
            />
          </div>
        )}

        <div className="px-1">
          <h1 className="font-pixel text-3xl leading-tight">{project.name}</h1>
          {project.smallDescription && (
            <p className="mt-2 text-[15px] leading-relaxed">{project.smallDescription}</p>
          )}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.liveDemoUrl && (
              <a href={project.liveDemoUrl} {...ext} className="btn98 font-bold">
                Open live demo
              </a>
            )}
            {project.repositoryUrl && (
              <a href={project.repositoryUrl} {...ext} className="btn98">
                View source
              </a>
            )}
            <Link href="/projects" className="btn98">
              ◂ All projects
            </Link>
          </div>
        </div>

        {body && (
          <Group legend="About this project" className="mx-1">
            <div className="prose98">
              <PortableText value={body} />
            </div>
          </Group>
        )}

        {project.techStack?.length > 0 && (
          <Group legend="Built with" className="mx-1 mb-1">
            <div className="flex flex-wrap gap-1">
              {project.techStack.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </Group>
        )}
      </WindowBody>
    </PageShell>
  );
}
