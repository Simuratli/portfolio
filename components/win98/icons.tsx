// Original pixel-style icons drawn for this site, in the spirit of late-90s
// desktops. All use a 32×32 grid so they stay crisp at 16, 24 and 32 px.
import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "computer"
  | "briefcase"
  | "folder"
  | "toolbox"
  | "notepad"
  | "chat"
  | "envelope"
  | "resume"
  | "fridge"
  | "globe"
  | "shutdown"
  | "error"
  | "app";

const O = "#0a0a0a"; // outline

const ICONS: Record<IconName, ReactNode> = {
  computer: (
    <>
      <rect x="4" y="3" width="24" height="19" fill="#c0c0c0" stroke={O} />
      <rect x="7" y="6" width="18" height="12" fill="#008080" stroke="#808080" />
      <rect x="9" y="8" width="7" height="2" fill="#7fd4d4" />
      <rect x="12" y="22" width="8" height="3" fill="#808080" stroke={O} />
      <rect x="6" y="25" width="20" height="4" fill="#c0c0c0" stroke={O} />
      <rect x="21" y="26" width="3" height="1" fill="#00a000" />
    </>
  ),
  briefcase: (
    <>
      <rect x="11" y="5" width="10" height="5" fill="none" stroke={O} strokeWidth="2" />
      <rect x="3" y="9" width="26" height="18" fill="#9c5a2b" stroke={O} />
      <rect x="4" y="10" width="24" height="2" fill="#c47a40" />
      <rect x="3" y="16" width="26" height="2" fill="#6b3a17" />
      <rect x="14" y="15" width="4" height="4" fill="#ffd200" stroke={O} />
    </>
  ),
  folder: (
    <>
      <path d="M2.5 7.5h10l2 3h15v17h-27z" fill="#e8b830" stroke={O} />
      <path d="M2.5 12.5h27v15h-27z" fill="#ffd75e" stroke={O} />
      <rect x="4" y="14" width="24" height="1" fill="#fff3b0" />
    </>
  ),
  toolbox: (
    <>
      <rect x="11" y="5" width="10" height="5" fill="none" stroke={O} strokeWidth="2" />
      <rect x="3" y="10" width="26" height="6" fill="#a01818" stroke={O} />
      <rect x="3" y="16" width="26" height="12" fill="#d02828" stroke={O} />
      <rect x="4" y="17" width="24" height="1" fill="#f06060" />
      <rect x="14" y="14" width="4" height="5" fill="#c0c0c0" stroke={O} />
    </>
  ),
  notepad: (
    <>
      <rect x="6" y="4" width="20" height="25" fill="#fff" stroke={O} />
      <rect x="6" y="4" width="20" height="4" fill="#1084d0" stroke={O} />
      <rect x="9" y="11" width="14" height="1" fill="#808080" />
      <rect x="9" y="14" width="14" height="1" fill="#808080" />
      <rect x="9" y="17" width="11" height="1" fill="#808080" />
      <rect x="9" y="20" width="14" height="1" fill="#808080" />
      <rect x="9" y="23" width="8" height="1" fill="#808080" />
    </>
  ),
  chat: (
    <>
      <path d="M2.5 4.5h20v12h-11l-5 4v-4h-4z" fill="#fff" stroke={O} />
      <path d="M11.5 12.5h18v11h-3v4l-5-4h-10z" fill="#ffd75e" stroke={O} />
      <rect x="15" y="17" width="2" height="2" fill={O} />
      <rect x="19" y="17" width="2" height="2" fill={O} />
      <rect x="23" y="17" width="2" height="2" fill={O} />
    </>
  ),
  envelope: (
    <>
      <rect x="3" y="7" width="26" height="18" fill="#fff" stroke={O} />
      <path d="M3.5 7.5l12.5 10 12.5-10" fill="none" stroke={O} />
      <path d="M3.5 24.5l9-8M28.5 24.5l-9-8" fill="none" stroke="#808080" />
    </>
  ),
  resume: (
    <>
      <path d="M6.5 3.5h14l5 5v20h-19z" fill="#fff" stroke={O} />
      <path d="M20.5 3.5v5h5" fill="#dfdfdf" stroke={O} />
      <rect x="4" y="14" width="18" height="8" fill="#c00000" stroke={O} />
      <text x="13" y="20.5" fontSize="6.5" fontWeight="bold" fill="#fff" textAnchor="middle" fontFamily="Tahoma, sans-serif">PDF</text>
      <rect x="9" y="24" width="13" height="1" fill="#808080" />
    </>
  ),
  fridge: (
    <>
      <rect x="8" y="2" width="16" height="28" fill="#f4f4f4" stroke={O} />
      <rect x="8" y="11" width="16" height="1" fill={O} />
      <rect x="20" y="5" width="2" height="4" fill="#808080" />
      <rect x="20" y="14" width="2" height="6" fill="#808080" />
      <rect x="11" y="23" width="3" height="3" fill="#2ca02c" />
      <rect x="15" y="24" width="3" height="2" fill="#e05a00" />
    </>
  ),
  globe: (
    <>
      <circle cx="16" cy="16" r="12.5" fill="#1084d0" stroke={O} />
      <path d="M10 8h5v3h-3v4h-4v-4zM17 14h6v4h-2v5h-4zM8 19h4v4H9z" fill="#2ca02c" />
      <ellipse cx="16" cy="16" rx="5.5" ry="12.5" fill="none" stroke="#7fc4ef" />
      <path d="M3.5 16h25" stroke="#7fc4ef" />
    </>
  ),
  shutdown: (
    <>
      <rect x="4" y="5" width="24" height="17" fill="#c0c0c0" stroke={O} />
      <rect x="7" y="8" width="18" height="11" fill="#0a0a0a" />
      <path d="M16 10v4" stroke="#e8a000" strokeWidth="2" />
      <path d="M13 11.5a4 4 0 1 0 6 0" fill="none" stroke="#e8a000" strokeWidth="1.5" />
      <rect x="8" y="22" width="16" height="5" fill="#c0c0c0" stroke={O} />
    </>
  ),
  error: (
    <>
      <circle cx="16" cy="16" r="13" fill="#e00000" stroke="#600000" />
      <path d="M11 11l10 10M21 11l-10 10" stroke="#fff" strokeWidth="3" />
    </>
  ),
  app: (
    <>
      <rect x="3" y="5" width="26" height="22" fill="#fff" stroke={O} />
      <rect x="3" y="5" width="26" height="5" fill="#000080" stroke={O} />
      <rect x="23" y="6" width="4" height="3" fill="#c0c0c0" />
      <rect x="6" y="13" width="9" height="11" fill="#ffd75e" stroke="#808080" />
      <rect x="17" y="13" width="9" height="2" fill="#808080" />
      <rect x="17" y="17" width="9" height="2" fill="#808080" />
      <rect x="17" y="21" width="6" height="2" fill="#808080" />
    </>
  ),
};

export function Icon98({
  name,
  size = 32,
  ...rest
}: { name: IconName; size?: number } & Omit<SVGProps<SVGSVGElement>, "name">) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {ICONS[name]}
    </svg>
  );
}
