import Image from "next/image";
import Link from "next/link";
import { projectHref } from "@/lib/portfolio";
import type { SanityProject } from "@/sanity/types";
import { Icon98 } from "./icons";

/** A project as a large "file" icon in an Explorer-style folder view. */
export default function ProjectTile({
  project,
  priority = false,
}: {
  project: SanityProject;
  priority?: boolean;
}) {
  const { href, external } = projectHref(project);
  const img = project.image?.asset?.url;

  const inner = (
    <>
      <div className="bevel-sunken relative aspect-[16/10] w-full overflow-hidden bg-white p-[2px]">
        {img ? (
          <Image
            src={img}
            alt=""
            fill
            sizes="(min-width: 768px) 220px, 45vw"
            className="object-cover object-top"
            priority={priority}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-light">
            <Icon98 name="app" size={48} />
          </div>
        )}
        {project.featured && (
          <span className="bevel-thin-raised absolute top-1 left-1 bg-[#ffffcc] px-1 text-[11px] font-bold">
            ★ Featured
          </span>
        )}
      </div>
      <span className="line-clamp-2 px-1 text-center text-[12px] leading-snug group-hover:bg-navy group-hover:text-white group-focus-visible:bg-navy group-focus-visible:text-white group-focus-visible:outline-1 group-focus-visible:outline-dotted">
        {project.name}
      </span>
    </>
  );

  const className = "group flex flex-col items-center gap-1.5 outline-none";

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}
