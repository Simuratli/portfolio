import { Icon98 } from "@/components/win98/icons";
import { WindowBody } from "@/components/win98/window-frame";
import { formatDay } from "@/lib/portfolio";
import type { SanityWriting } from "@/sanity/types";

/** Explorer "Details" view of the articles. Also used by /articles. */
export function ArticlesTable({ writings }: { writings: SanityWriting[] }) {
  const th = "bevel-raised bg-face px-2 py-0.5 text-left font-normal whitespace-nowrap";
  return (
    <table className="w-full border-collapse text-[13px]">
      <thead className="sticky top-0 z-10">
        <tr>
          <th className={th}>Name</th>
          <th className={th}>Published</th>
          <th className={`${th} max-sm:hidden`}>Tags</th>
        </tr>
      </thead>
      <tbody>
        {writings.map((w) => (
          <tr key={w._id} className="align-top">
            <td className="px-1 py-1">
              <a
                href={w.url ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex gap-1.5 outline-none"
              >
                <Icon98 name="notepad" size={16} className="mt-px shrink-0" />
                <span className="px-0.5 group-hover:bg-navy group-hover:text-white group-focus-visible:bg-navy group-focus-visible:text-white">
                  {w.name}
                </span>
              </a>
            </td>
            <td className="px-2 py-1 whitespace-nowrap">{formatDay(w.date)}</td>
            <td className="px-2 py-1 text-[#555] max-sm:hidden">{w.tags?.join(", ")}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function WritingWindow({ writings }: { writings: SanityWriting[] }) {
  return (
    <WindowBody className="field98">
      <ArticlesTable writings={writings} />
    </WindowBody>
  );
}
