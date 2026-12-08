import { toPlainText } from "@portabletext/react";
import { fetchAbout } from "@/sanity/queries/about.query";
import { fetchEducation } from "@/sanity/queries/education.query";
import { fetchExperiences } from "@/sanity/queries/experiences.query";
import { fetchProjects } from "@/sanity/queries/projects.query";
import { fetchSkills } from "@/sanity/queries/skills.query";
import { fetchWritings } from "@/sanity/queries/writings.query";
import { formatMonth, yearsOfExperience } from "@/lib/portfolio";
import { JOB_TITLE, MEDIUM_URL, SITE_URL } from "@/lib/site";

/**
 * Everything the assistant may know about Eljan, as plain text.
 *
 * For now the whole portfolio is small enough to send with every question.
 * When RAG replaces this, keep the signature: take the visitor's question,
 * return the passages to ground the answer in.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- used once RAG lands
export async function buildPortfolioContext(_question: string): Promise<string> {
  const now = Date.now();
  if (cache && now - cache.at < CACHE_MS) return cache.text;

  const [about, education, experiences, projects, skills, writings] =
    await Promise.all([
      fetchAbout(),
      fetchEducation(),
      fetchExperiences(),
      fetchProjects(),
      fetchSkills(),
      fetchWritings(),
    ]);

  const lines: string[] = [];
  lines.push(`# ${about?.fullname ?? "Eljan Simuratli"}`);
  lines.push(`Role: ${JOB_TITLE}. Location: ${about?.location ?? "Baku, Azerbaijan"}.`);
  lines.push(`Years of experience: ${yearsOfExperience(experiences)}+.`);
  if (about?.shortDescription) lines.push(`Bio: ${about.shortDescription}`);
  lines.push(
    `Contact: email ${about?.gmail ?? "-"}; LinkedIn ${about?.linkedin ?? "-"}; GitHub ${about?.github ?? "-"}; Medium ${MEDIUM_URL}; website ${SITE_URL}.`,
  );
  if (about?.cv?.asset?.url) lines.push(`Resume (PDF): ${about.cv.asset.url}`);

  lines.push("\n## Experience");
  for (const e of experiences) {
    const end = e.isPresent ? "present" : e.endDate ? formatMonth(e.endDate) : "";
    lines.push(
      `- ${e.position} at ${e.company} (${e.location}), ${formatMonth(e.startDate)} – ${end}. ` +
        `${e.description ? toPlainText(e.description).replace(/\s+/g, " ") : ""} ` +
        `Tech: ${e.techStack?.join(", ") ?? ""}`,
    );
  }

  lines.push("\n## Education");
  for (const ed of education) {
    lines.push(
      `- ${ed.degree}, ${ed.fieldOfStudy} — ${ed.school} (${ed.startDate} – ${ed.isPresent ? "present" : ed.endDate ?? ""})`,
    );
  }

  lines.push("\n## Skills");
  for (const s of skills) {
    for (const g of s.skillGroups ?? []) {
      lines.push(`- ${s.category} / ${g.groupName}: ${g.skills?.join(", ")}`);
    }
  }

  lines.push("\n## Projects");
  for (const p of projects) {
    const detail = p.detailedDescription?.length
      ? toPlainText(p.detailedDescription).replace(/\s+/g, " ").slice(0, 600)
      : "";
    lines.push(
      `- ${p.name}${p.featured ? " (featured)" : ""}: ${p.smallDescription ?? ""} ${detail} ` +
        `Tech: ${p.techStack?.join(", ") ?? ""}. ` +
        `Live: ${p.liveDemoUrl ?? "-"}. Code: ${p.repositoryUrl ?? "-"}.`,
    );
  }

  lines.push("\n## Articles");
  for (const w of writings) {
    lines.push(`- ${w.name} (${w.date}) ${w.url ?? ""}`);
  }

  cache = { at: now, text: lines.join("\n") };
  return cache.text;
}

const CACHE_MS = 10 * 60 * 1000;
let cache: { at: number; text: string } | null = null;
