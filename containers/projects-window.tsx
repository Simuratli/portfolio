import ProjectTile from "@/components/win98/project-tile";
import { AddressBar, WindowBody } from "@/components/win98/window-frame";
import type { SanityProject } from "@/sanity/types";

/** Featured projects first, then the rest, keeping Sanity's order otherwise. */
export function sortProjects(projects: SanityProject[]) {
  return [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)];
}

export default function ProjectsWindow({ projects }: { projects: SanityProject[] }) {
  return (
    <>
      <AddressBar path="C:\Eljan\Projects" />
      <WindowBody className="field98">
        <div className="grid grid-cols-2 gap-x-3 gap-y-4 p-3 sm:grid-cols-3 lg:grid-cols-4">
          {sortProjects(projects).map((p) => (
            <ProjectTile key={p._id} project={p} />
          ))}
        </div>
      </WindowBody>
    </>
  );
}
