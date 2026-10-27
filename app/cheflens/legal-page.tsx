import Link from "next/link";
import Navbar from "@/components/navbar";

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
    <a href={`mailto:${SUPPORT_EMAIL}`} className="text-gray-900 underline">
      {SUPPORT_EMAIL}
    </a>
  );
}

export default function LegalPage({
  title,
  children,
}: Readonly<{ title: string; children: React.ReactNode }>) {
  return (
    <main>
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </div>

      <div className="pt-14.25 min-h-dvh bg-gray-50">
        <article className="max-w-3xl mx-auto px-6 py-16 md:py-24 text-sm md:text-base text-gray-600 leading-relaxed [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:md:text-xl [&_h2]:font-bold [&_h2]:text-gray-950 [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-5 [&_ol]:pl-5 [&_li]:mt-2 [&_p]:mt-3 [&_strong]:text-gray-900">
          <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
            ChefLens
          </span>

          <h1 className="mt-3 text-3xl md:text-5xl font-bold text-gray-950 leading-none tracking-tight">
            {title}
          </h1>

          <p className="mt-4 text-xs text-gray-400 font-mono">
            LAST UPDATED {LAST_UPDATED.toUpperCase()}
          </p>

          <div className="mt-8">{children}</div>

          <nav className="mt-16 pt-8 border-t border-gray-200 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </article>
      </div>
    </main>
  );
}
