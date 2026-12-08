// Window chrome shared by the desktop windows (client) and the full-page
// windows of inner pages (server). Nothing here uses hooks.
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon98, type IconName } from "./icons";

export type TitleGlyph = "minimize" | "maximize" | "restore" | "close";

const GLYPHS: Record<TitleGlyph, ReactNode> = {
  minimize: <path d="M1 7h6v2H1z" />,
  maximize: <path d="M0 0h9v9H0zM1 2v6h7V2z" fillRule="evenodd" />,
  restore: (
    <path
      d="M2 0h7v6H7v3H0V3h2zm1 1v2h4v2h1V1zM1 5v3h5V5z"
      fillRule="evenodd"
    />
  ),
  close: (
    <path d="M0 0h2v1h1v1h2V1h1V0h2v1H7v1H6v1H5v1h1v1h1v1h1v1H6V6H5V5H3v1H2v1H0V6h1V5h1V4h1V3H2V2H1V1H0z" />
  ),
};

export function TitleButtonGlyph({ glyph }: { glyph: TitleGlyph }) {
  return (
    <svg
      width={glyph === "close" ? 8 : 9}
      height={9}
      viewBox={glyph === "close" ? "0 0 8 7" : "0 0 9 9"}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {GLYPHS[glyph]}
    </svg>
  );
}

export const titleButtonClass =
  "bevel-raised bg-face flex h-[18px] w-[20px] items-center justify-center text-black active:bevel-pressed focus-visible:outline-1 focus-visible:outline-dotted focus-visible:-outline-offset-4";

export function TitleBar({
  id,
  title,
  icon,
  active = true,
  children,
  className,
  ...rest
}: {
  id?: string;
  title: string;
  icon: IconName;
  active?: boolean;
  children?: ReactNode;
  className?: string;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("titlebar", !active && "titlebar-inactive", className)}
      {...rest}
    >
      <Icon98 name={icon} size={16} className="shrink-0" />
      <h2 id={id} className="min-w-0 flex-1 truncate font-bold">
        {title}
      </h2>
      {children && <div className="flex shrink-0 items-center">{children}</div>}
    </div>
  );
}

export function StatusBar({ fields }: { fields: ReactNode[] }) {
  return (
    <div className="mt-[2px] flex shrink-0 gap-[2px] text-[12px]">
      {fields.map((field, i) => (
        <div
          key={i}
          className={cn(
            "bevel-thin-sunken truncate px-2 py-[3px]",
            i === 0 ? "flex-1" : "shrink-0",
          )}
        >
          {field}
        </div>
      ))}
    </div>
  );
}

export function AddressBar({ path, icon = "folder" }: { path: string; icon?: IconName }) {
  return (
    <div className="mb-[3px] flex shrink-0 items-center gap-2 px-1 py-[3px] text-[13px]">
      <span>Address</span>
      <div className="field98 flex min-w-0 flex-1 items-center gap-1.5 px-1.5! py-0.5!">
        <Icon98 name={icon} size={16} className="shrink-0" />
        <span className="truncate font-mono text-[13px]">{path}</span>
      </div>
    </div>
  );
}

/** Static window used for whole pages: only "close", which goes home. */
export function WindowFrame({
  title,
  icon,
  children,
  statusBar,
  closeHref = "/",
  className,
}: {
  title: string;
  icon: IconName;
  children: ReactNode;
  statusBar?: ReactNode[];
  closeHref?: string;
  className?: string;
}) {
  return (
    <div className={cn("bevel-window bg-face flex flex-col p-[3px]", className)}>
      <TitleBar title={title} icon={icon}>
        <Link
          href={closeHref}
          aria-label="Close and go to the desktop"
          className={titleButtonClass}
        >
          <TitleButtonGlyph glyph="close" />
        </Link>
      </TitleBar>
      <div className="flex min-h-0 flex-1 flex-col pt-[3px]">{children}</div>
      {statusBar && <StatusBar fields={statusBar} />}
    </div>
  );
}

/** Group box with a title on its frame, like the ones in Win98 dialogs. */
export function Group({
  legend,
  children,
  className,
}: {
  legend: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <fieldset className={cn("group98", className)}>
      <legend>{legend}</legend>
      {children}
    </fieldset>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="bevel-thin-raised bg-face inline-block px-1.5 py-px text-[12px]">
      {children}
    </span>
  );
}

/** Content area of a window: scrolls inside the window on the desktop. */
export function WindowBody({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("min-h-0 flex-1 md:overflow-auto", className)}>
      {children}
    </div>
  );
}
