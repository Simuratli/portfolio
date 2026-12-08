import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/win98/page-shell";
import ProjectTile from "@/components/win98/project-tile";
import { AddressBar, WindowBody } from "@/components/win98/window-frame";
import { sortProjects } from "@/containers/projects-window";
import { fetchProjects } from "@/sanity/queries/projects.query";
import { pageMetadata } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Projects built by Eljan Simuratli: AI-powered apps, Chrome extensions and enterprise tooling with React, Next.js and TypeScript.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = sortProjects(await fetchProjects());

  return (
    <PageShell
      title="Projects"
      icon="folder"
      statusBar={[
        `${projects.length} object(s)`,
        <Link key="home" href="/" className="link98">
          Back to desktop
        </Link>,
      ]}
    >
      <AddressBar path="C:\Eljan\Projects" />
      <WindowBody className="field98">
        <div className="px-4 pt-4 pb-2">
          <h1 className="font-pixel text-3xl leading-none">All projects</h1>
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed">
            Interfaces, products and tools I&apos;ve built, focused on clean UI,
            smooth interactions and real-world frontend engineering.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-5 p-4 sm:grid-cols-3 lg:grid-cols-4">
          {projects.map((p, i) => (
            <ProjectTile key={p._id} project={p} priority={i < 4} />
          ))}
        </div>
      </WindowBody>
    </PageShell>
  );
}
