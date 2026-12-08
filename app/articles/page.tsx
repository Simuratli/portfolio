import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/win98/page-shell";
import { AddressBar, WindowBody } from "@/components/win98/window-frame";
import { ArticlesTable } from "@/containers/writing-window";
import { fetchWritings } from "@/sanity/queries/writings.query";
import { MEDIUM_URL, pageMetadata } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "Articles",
  description:
    "Articles by Eljan Simuratli on frontend development, React architecture, TypeScript, browser internals and AI.",
  path: "/articles",
});

export default async function ArticlesPage() {
  const articles = await fetchWritings();

  return (
    <PageShell
      title="Articles"
      icon="notepad"
      width="max-w-4xl"
      statusBar={[
        `${articles.length} article(s)`,
        <Link key="home" href="/" className="link98">
          Back to desktop
        </Link>,
      ]}
    >
      <AddressBar path="C:\Eljan\Articles" icon="notepad" />
      <WindowBody className="field98">
        <div className="px-4 pt-4 pb-3">
          <h1 className="font-pixel text-3xl leading-none">All articles</h1>
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed">
            Deep dives into browser internals, React architecture, frontend
            performance and AI, published on{" "}
            <a href={MEDIUM_URL} target="_blank" rel="noopener noreferrer" className="link98">
              Medium
            </a>
            .
          </p>
        </div>
        <ArticlesTable writings={articles} />
      </WindowBody>
    </PageShell>
  );
}
