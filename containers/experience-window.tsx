import { PortableText } from "@portabletext/react";
import { Chip, Group, WindowBody } from "@/components/win98/window-frame";
import { formatMonth } from "@/lib/portfolio";
import type { SanityExperience } from "@/sanity/types";

export default function ExperienceWindow({ experiences }: { experiences: SanityExperience[] }) {
  return (
    <WindowBody className="space-y-3 p-2">
      {experiences.map((exp) => (
        <Group
          key={exp._id}
          legend={
            <>
              <b>{exp.position}</b> — {exp.company}
            </>
          }
        >
          <h3 className="sr-only">
            {exp.position} at {exp.company}
          </h3>
          <p className="mb-2 text-[12px] text-[#3a3a3a]">
            {formatMonth(exp.startDate)} –{" "}
            {exp.isPresent ? "Present" : exp.endDate ? formatMonth(exp.endDate) : ""}
            {exp.location ? ` · ${exp.location}` : ""}
          </p>
          {exp.description && (
            <div className="prose98">
              <PortableText value={exp.description} />
            </div>
          )}
          {exp.techStack?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {exp.techStack.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          )}
        </Group>
      ))}
    </WindowBody>
  );
}
