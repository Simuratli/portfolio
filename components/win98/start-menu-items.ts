import type { IconName } from "./icons";

export type WindowId =
  | "about"
  | "experience"
  | "projects"
  | "skills"
  | "writing"
  | "chat"
  | "contact";

export const WINDOW_IDS: WindowId[] = [
  "about",
  "experience",
  "projects",
  "skills",
  "writing",
  "chat",
  "contact",
];

export type StartItem =
  | { kind: "window"; label: string; icon: IconName; windowId: WindowId }
  | { kind: "link"; label: string; icon: IconName; href: string; external?: boolean }
  | { kind: "separator" }
  | { kind: "shutdown"; label: string; icon: IconName };

export function startMenuItems(links: {
  resumeUrl?: string | null;
  github?: string | null;
  linkedin?: string | null;
  medium: string;
}): StartItem[] {
  const items: StartItem[] = [
    { kind: "window", label: "About Me", icon: "computer", windowId: "about" },
    { kind: "window", label: "Experience", icon: "briefcase", windowId: "experience" },
    { kind: "window", label: "Projects", icon: "folder", windowId: "projects" },
    { kind: "window", label: "Skills", icon: "toolbox", windowId: "skills" },
    { kind: "window", label: "Writing", icon: "notepad", windowId: "writing" },
    { kind: "window", label: "Ask Eljan (AI)", icon: "chat", windowId: "chat" },
    { kind: "window", label: "Contact", icon: "envelope", windowId: "contact" },
    { kind: "separator" },
    { kind: "link", label: "All Projects", icon: "folder", href: "/projects" },
    { kind: "link", label: "All Articles", icon: "notepad", href: "/articles" },
    { kind: "link", label: "ChefLens App", icon: "fridge", href: "/cheflens" },
  ];
  const ext: StartItem[] = [];
  if (links.resumeUrl)
    ext.push({ kind: "link", label: "Resume.pdf", icon: "resume", href: links.resumeUrl, external: true });
  if (links.github)
    ext.push({ kind: "link", label: "GitHub", icon: "globe", href: links.github, external: true });
  if (links.linkedin)
    ext.push({ kind: "link", label: "LinkedIn", icon: "globe", href: links.linkedin, external: true });
  ext.push({ kind: "link", label: "Medium", icon: "globe", href: links.medium, external: true });

  return [
    ...items,
    { kind: "separator" },
    ...ext,
    { kind: "separator" },
    { kind: "shutdown", label: "Shut Down…", icon: "shutdown" },
  ];
}
