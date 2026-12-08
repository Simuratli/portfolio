import type { Metadata } from "next";
import Link from "next/link";
import { Icon98 } from "@/components/win98/icons";
import { WindowFrame } from "@/components/win98/window-frame";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <WindowFrame title="Error" icon="error" className="w-full max-w-md">
        <div className="flex gap-4 px-3 pt-4 pb-3">
          <Icon98 name="error" size={32} className="shrink-0" />
          <div className="text-[13px] leading-relaxed">
            <h1 className="font-bold">Cannot find this page.</h1>
            <p className="mt-1">
              The page you are looking for may have been moved, renamed or never
              existed. Check the address and try again.
            </p>
          </div>
        </div>
        <div className="flex justify-center gap-2 pb-3">
          <Link href="/" className="btn98 font-bold" autoFocus>
            OK
          </Link>
          <Link href="/projects" className="btn98">
            Projects
          </Link>
        </div>
      </WindowFrame>
    </main>
  );
}
