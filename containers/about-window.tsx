import Image from "next/image";
import { Icon98, type IconName } from "@/components/win98/icons";
import { Group, WindowBody } from "@/components/win98/window-frame";
import { JOB_TITLE } from "@/lib/site";
import type { SanityAbout, SanityEducation, SanityExperience } from "@/sanity/types";

function QuickLink({ href, icon, label, external }: { href: string; icon: IconName; label: string; external?: boolean }) {
  return (
    <a
      href={href}
      className="btn98 px-2!"
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      <Icon98 name={icon} size={16} />
      {label}
    </a>
  );
}

export default function AboutWindow({
  about,
  education,
  currentJob,
  years,
}: {
  about: SanityAbout | null;
  education: SanityEducation[];
  currentJob?: SanityExperience;
  years: number;
}) {
  const avatar = about?.image?.asset?.url;
  const resume = about?.cv?.asset?.url;

  return (
    <WindowBody className="space-y-3 p-1">
      <div className="field98 p-4! sm:p-5!">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          {avatar && (
            <div className="bevel-sunken shrink-0 self-start bg-white p-[2px]">
              <Image
                src={avatar}
                alt="Portrait of Eljan Simuratli"
                width={112}
                height={112}
                priority
                className="block"
              />
            </div>
          )}
          <div className="min-w-0">
            <h1 className="font-pixel text-4xl leading-none">
              {about?.fullname || "Eljan Simuratli"}
            </h1>
            <p className="mt-2 text-[15px] font-bold text-navy">{JOB_TITLE}</p>
            <p className="text-[13px] text-[#555]">
              {about?.location || "Baku, Azerbaijan"} · {years}+ years · Open to remote roles
            </p>
            <p className="mt-3 text-[14px] leading-relaxed">
              I build fast, accessible, and polished interfaces with a sharp eye
              for detail. Available for work.
            </p>
            {about?.shortDescription && (
              <p className="mt-2 text-[14px] leading-relaxed">{about.shortDescription}</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 px-1">
        <QuickLink href="#projects" icon="folder" label="Projects" />
        <QuickLink href="#experience" icon="briefcase" label="Experience" />
        <QuickLink href="#chat" icon="chat" label="Ask me (AI)" />
        <QuickLink href="#contact" icon="envelope" label="Contact" />
        {resume && <QuickLink href={resume} icon="resume" label="Resume.pdf" external />}
      </div>

      <Group legend="At a glance" className="mx-1">
        <ul className="grid gap-x-4 gap-y-1 text-[13px] sm:grid-cols-2 [&>li]:before:mr-1.5 [&>li]:before:content-['▪']">
          {currentJob && (
            <li>
              Now: {currentJob.position} at <b>{currentJob.company}</b>
            </li>
          )}
          <li>{years}+ years building for the web</li>
          <li>React · Next.js · TypeScript</li>
          <li>RAG &amp; LLM integrations (OpenAI, LangChain)</li>
          <li>Chrome extensions</li>
          <li>Microsoft Dynamics 365</li>
        </ul>
      </Group>

      {education.length > 0 && (
        <Group legend="Education" className="mx-1">
          <ul className="space-y-2 text-[13px]">
            {education.map((e) => (
              <li key={e._id}>
                <b>
                  {e.degree} — {e.fieldOfStudy}
                </b>
                <br />
                {e.school}
                {e.gpa ? ` · GPA ${e.gpa}` : ""}
                <span className="text-[#3a3a3a]">
                  {" "}
                  · {e.startDate?.slice(0, 4)}–{e.isPresent ? "present" : e.endDate?.slice(0, 4)}
                </span>
              </li>
            ))}
          </ul>
        </Group>
      )}

      <p className="hidden px-1 pb-1 text-[12px] text-[#3a3a3a] md:block">
        Tip: open more windows from the desktop icons or the Start menu. Drag a
        title bar to move a window; double-click it to maximize.
      </p>
    </WindowBody>
  );
}
