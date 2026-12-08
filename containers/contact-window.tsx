import Link from "next/link";
import CopyButton from "@/components/win98/copy-button";
import { Icon98 } from "@/components/win98/icons";
import { Group, WindowBody } from "@/components/win98/window-frame";
import { MEDIUM_URL } from "@/lib/site";
import type { SanityAbout } from "@/sanity/types";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[64px_1fr_auto] items-center gap-2">
      <span>{label}:</span>
      <input
        readOnly
        value={value}
        aria-label={label}
        className="field98 min-w-0"
      />
      <CopyButton value={value} label={label.toLowerCase()} />
    </div>
  );
}

export default function ContactWindow({ about }: { about: SanityAbout | null }) {
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <WindowBody className="space-y-3 p-3 text-[13px]">
      <div className="flex items-start gap-3">
        <Icon98 name="envelope" size={32} className="shrink-0" />
        <p className="text-[14px] leading-relaxed">
          Open to Senior Frontend roles, remote or in Baku. Email is the fastest
          way to reach me.
        </p>
      </div>

      <Group legend="Reach me">
        <div className="space-y-2">
          {about?.gmail && <Row label="E-mail" value={about.gmail} />}
          {about?.number && <Row label="Phone" value={about.number} />}
          {about?.location && (
            <div className="grid grid-cols-[64px_1fr] gap-2">
              <span>Location:</span>
              <span>{about.location}</span>
            </div>
          )}
        </div>
      </Group>

      <div className="flex flex-wrap gap-1.5">
        {about?.gmail && (
          <a href={`mailto:${about.gmail}`} className="btn98 font-bold">
            Send e-mail
          </a>
        )}
        {about?.linkedin && (
          <a href={about.linkedin} {...ext} className="btn98">
            LinkedIn
          </a>
        )}
        {about?.github && (
          <a href={about.github} {...ext} className="btn98">
            GitHub
          </a>
        )}
        <a href={MEDIUM_URL} {...ext} className="btn98">
          Medium
        </a>
        {about?.cv?.asset?.url && (
          <a href={about.cv.asset.url} {...ext} className="btn98">
            Resume.pdf
          </a>
        )}
      </div>

      <p className="text-[12px] text-[#3a3a3a]">
        ChefLens app:{" "}
        <Link href="/cheflens" className="link98">About</Link> ·{" "}
        <Link href="/cheflens/privacy" className="link98">Privacy</Link> ·{" "}
        <Link href="/cheflens/terms" className="link98">Terms</Link> ·{" "}
        <Link href="/cheflens/delete-account" className="link98">Delete account</Link>
      </p>
    </WindowBody>
  );
}
