import type { ReactNode } from "react";
import { fetchAbout } from "@/sanity/queries/about.query";
import { MEDIUM_URL } from "@/lib/site";
import type { IconName } from "./icons";
import { startMenuItems } from "./start-menu-items";
import Taskbar from "./taskbar";
import { WindowFrame } from "./window-frame";

/** Inner pages: one large window on the desktop, with the taskbar below. */
export default async function PageShell({
  title,
  icon,
  children,
  statusBar,
  width = "max-w-5xl",
}: {
  title: string;
  icon: IconName;
  children: ReactNode;
  statusBar?: ReactNode[];
  width?: string;
}) {
  const about = await fetchAbout();

  return (
    <>
      <main className="min-h-dvh px-2 pt-3 pb-14 md:px-6 md:pt-6">
        <WindowFrame
          title={title}
          icon={icon}
          statusBar={statusBar}
          className={`mx-auto ${width}`}
        >
          {children}
        </WindowFrame>
      </main>
      <Taskbar
        items={startMenuItems({
          resumeUrl: about?.cv?.asset?.url,
          github: about?.github,
          linkedin: about?.linkedin,
          medium: MEDIUM_URL,
        })}
        tasks={[{ id: "page", title, icon, active: true }]}
      />
    </>
  );
}
