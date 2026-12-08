import Link from "next/link";
import Desktop, { type DesktopIconDef, type DesktopWindowDef } from "@/components/win98/desktop";
import Chat from "@/components/win98/chat";
import { startMenuItems } from "@/components/win98/start-menu-items";
import AboutWindow from "@/containers/about-window";
import ContactWindow from "@/containers/contact-window";
import ExperienceWindow from "@/containers/experience-window";
import ProjectsWindow from "@/containers/projects-window";
import SkillsWindow from "@/containers/skills-window";
import WritingWindow from "@/containers/writing-window";
import { fetchAbout } from "@/sanity/queries/about.query";
import { fetchEducation } from "@/sanity/queries/education.query";
import { fetchExperiences } from "@/sanity/queries/experiences.query";
import { fetchProjects } from "@/sanity/queries/projects.query";
import { fetchSkills } from "@/sanity/queries/skills.query";
import { fetchWritings } from "@/sanity/queries/writings.query";
import { yearsOfExperience } from "@/lib/portfolio";
import {
  JOB_TITLE,
  MEDIUM_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

// Rendered on the server so crawlers get every window's content;
// regenerated from Sanity at most once an hour.
export const revalidate = 3600;

export default async function Home() {
  const [about, education, experiences, projects, skills, writings] =
    await Promise.all([
      fetchAbout(),
      fetchEducation(),
      fetchExperiences(),
      fetchProjects(),
      fetchSkills(),
      fetchWritings(),
    ]);

  const currentJob = experiences.find((e) => e.isPresent);
  const years = yearsOfExperience(experiences);
  const resumeUrl = about?.cv?.asset?.url;

  const windows: DesktopWindowDef[] = [
    {
      id: "about",
      title: "About Me",
      icon: "computer",
      geometry: { x: 120, y: 24, w: 660, h: 600 },
      statusBar: ["Available for work", about?.location || "Baku, Azerbaijan"],
      content: (
        <AboutWindow about={about} education={education} currentJob={currentJob} years={years} />
      ),
    },
    {
      id: "experience",
      title: "Experience",
      icon: "briefcase",
      geometry: { x: 180, y: 44, w: 700, h: 580 },
      statusBar: [`${years}+ years of experience`],
      content: <ExperienceWindow experiences={experiences} />,
    },
    {
      id: "projects",
      title: "Projects",
      icon: "folder",
      // Opens beside "About Me" on wide screens; CSS pulls it on-screen elsewhere.
      geometry: { x: 800, y: 64, w: 620, h: 600 },
      statusBar: [
        `${projects.length} object(s)`,
        <Link key="all" href="/projects" className="link98">
          Open in full window
        </Link>,
      ],
      content: <ProjectsWindow projects={projects} />,
    },
    {
      id: "skills",
      title: "Skills",
      icon: "toolbox",
      geometry: { x: 270, y: 64, w: 680, h: 540 },
      content: <SkillsWindow skills={skills} />,
    },
    {
      id: "writing",
      title: "Writing",
      icon: "notepad",
      geometry: { x: 210, y: 80, w: 780, h: 500 },
      statusBar: [
        `${writings.length} article(s) on Medium`,
        <Link key="all" href="/articles" className="link98">
          All articles
        </Link>,
      ],
      content: <WritingWindow writings={writings} />,
    },
    {
      id: "chat",
      title: "Ask Eljan (AI)",
      icon: "chat",
      geometry: { x: 640, y: 120, w: 440, h: 500 },
      statusBar: ["AI answers can be wrong: check facts with Eljan."],
      content: <Chat />,
    },
    {
      id: "contact",
      title: "Contact",
      icon: "envelope",
      geometry: { x: 320, y: 110, w: 520, h: 470 },
      content: <ContactWindow about={about} />,
    },
  ];

  const icons: DesktopIconDef[] = [
    { label: "About Me", icon: "computer", windowId: "about" },
    { label: "Experience", icon: "briefcase", windowId: "experience" },
    { label: "Projects", icon: "folder", windowId: "projects" },
    { label: "Skills", icon: "toolbox", windowId: "skills" },
    { label: "Writing", icon: "notepad", windowId: "writing" },
    { label: "Ask Eljan", icon: "chat", windowId: "chat" },
    { label: "Contact", icon: "envelope", windowId: "contact" },
    ...(resumeUrl
      ? [{ label: "Resume.pdf", icon: "resume", href: resumeUrl, external: true } as const]
      : []),
    { label: "ChefLens", icon: "fridge", href: "/cheflens" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: about?.fullname || SITE_NAME,
        url: SITE_URL,
        ...(about?.image?.asset?.url && { image: about.image.asset.url }),
        jobTitle: JOB_TITLE,
        description: about?.shortDescription || SITE_DESCRIPTION,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Baku",
          addressCountry: "AZ",
        },
        ...(currentJob && {
          worksFor: { "@type": "Organization", name: currentJob.company },
        }),
        alumniOf: education.map((e) => ({
          "@type": "EducationalOrganization",
          name: e.school,
        })),
        knowsAbout: [
          "Frontend Development",
          "React",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "AI integrations",
          "Large Language Models",
        ],
        sameAs: [about?.linkedin, about?.github, MEDIUM_URL].filter(Boolean),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // JSON.stringify output is safe once "<" is escaped.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Desktop
        windows={windows}
        icons={icons}
        startItems={startMenuItems({
          resumeUrl,
          github: about?.github,
          linkedin: about?.linkedin,
          medium: MEDIUM_URL,
        })}
        initiallyOpen={["projects", "about"]}
        initiallyMinimized={["chat"]}
      />
    </>
  );
}
