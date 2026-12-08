import Link from "next/link";
import PageShell from "@/components/win98/page-shell";
import { WindowBody } from "@/components/win98/window-frame";

export const SUPPORT_EMAIL = "simuratli@gmail.com";
// Bump whenever the text of the ChefLens pages changes.
export const LAST_UPDATED = "October 27, 2026";

const LINKS = [
  { href: "/cheflens", label: "ChefLens" },
  { href: "/cheflens/privacy", label: "Privacy Policy" },
  { href: "/cheflens/terms", label: "Terms of Use" },
  { href: "/cheflens/delete-account", label: "Delete your account" },
];

export function Contact() {
  return (
    <a href={`mailto:${SUPPORT_EMAIL}`} className="link98">
      {SUPPORT_EMAIL}
    </a>
  );
}

export default function LegalPage({
  title,
  children,
}: Readonly<{ title: string; children: React.ReactNode }>) {
  return (
    <PageShell
      title={`ChefLens — ${title}`}
      icon="fridge"
      width="max-w-3xl"
      statusBar={[`Last updated ${LAST_UPDATED}`]}
    >
      <nav aria-label="ChefLens pages" className="flex flex-wrap gap-1 px-1 pb-[3px]">
        {LINKS.map((link) => (
          <Link key={link.href} href={link.href} className="btn98 min-w-0! px-2!">
            {link.label}
          </Link>
        ))}
      </nav>
      <WindowBody className="field98">
        <article className="px-5 py-6 text-[14px] leading-relaxed md:px-8 [&_a]:text-link [&_a]:underline [&_h2]:mt-7 [&_h2]:mb-2 [&_h2]:text-[16px] [&_h2]:font-bold [&_li]:mt-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mt-3 [&_strong]:font-bold [&_ul]:list-[square] [&_ul]:pl-5">
          <p className="mt-0! text-[12px] font-bold tracking-widest text-[#555] uppercase">
            ChefLens
          </p>
          <h1 className="mt-1 font-pixel text-3xl leading-tight">{title}</h1>
          <div className="mt-4">{children}</div>
        </article>
      </WindowBody>
    </PageShell>
  );
}
