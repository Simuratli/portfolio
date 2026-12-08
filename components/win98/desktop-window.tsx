"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { IconName } from "./icons";
import {
  StatusBar,
  TitleBar,
  TitleButtonGlyph,
  titleButtonClass,
} from "./window-frame";

export type Geometry = { x: number; y: number; w: number; h: number };

const MIN_W = 300;
const MIN_H = 200;
const TASKBAR = 40;

export const isDesktopViewport = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 48rem)").matches;

export default function DesktopWindow({
  id,
  title,
  icon,
  initial,
  visible,
  maximized,
  active,
  z,
  statusBar,
  onFocus,
  onClose,
  onMinimize,
  onToggleMax,
  children,
}: {
  id: string;
  title: string;
  icon: IconName;
  initial: Geometry;
  visible: boolean;
  maximized: boolean;
  active: boolean;
  z: number;
  statusBar?: ReactNode[];
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMax: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [geo, setGeo] = useState<Geometry>(initial);
  const gesture = useRef<{
    mode: "move" | "resize";
    px: number;
    py: number;
    start: Geometry;
  } | null>(null);

  // Start from where the window really is on screen (CSS may have clamped it).
  const begin = (e: React.PointerEvent, mode: "move" | "resize") => {
    if (e.button !== 0 || maximized || !isDesktopViewport()) return;
    if ((e.target as HTMLElement).closest("button")) return;
    const r = ref.current!.getBoundingClientRect();
    const start = { x: r.left, y: r.top, w: r.width, h: r.height };
    setGeo(start);
    gesture.current = { mode, px: e.clientX, py: e.clientY, start };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.preventDefault();
  };

  const move = (e: React.PointerEvent) => {
    const g = gesture.current;
    if (!g) return;
    const dx = e.clientX - g.px;
    const dy = e.clientY - g.py;
    const vw = window.innerWidth;
    const vh = window.innerHeight - TASKBAR;
    const { start } = g;
    if (g.mode === "move") {
      setGeo({
        ...start,
        x: Math.min(Math.max(start.x + dx, 8), vw - start.w - 8),
        y: Math.min(Math.max(start.y + dy, 8), vh - start.h - 8),
      });
    } else {
      setGeo({
        ...start,
        w: Math.min(Math.max(start.w + dx, MIN_W), vw - start.x - 8),
        h: Math.min(Math.max(start.h + dy, MIN_H), vh - start.y - 8),
      });
    }
  };

  const end = () => {
    gesture.current = null;
  };

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-title`}
      onPointerDownCapture={onFocus}
      style={
        {
          "--x": `${geo.x}px`,
          "--y": `${geo.y}px`,
          "--w": `${geo.w}px`,
          "--h": `${geo.h}px`,
          zIndex: z,
        } as CSSProperties
      }
      className={cn(
        "bevel-window bg-face relative flex scroll-mt-3 flex-col p-[3px] max-md:mb-3",
        maximized ? "win-max" : "win-float",
        !visible && "md:hidden",
      )}
    >
      <TitleBar
        id={`${id}-title`}
        title={title}
        icon={icon}
        active={active}
        className="md:touch-none"
        onPointerDown={(e) => begin(e, "move")}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onDoubleClick={() => isDesktopViewport() && onToggleMax()}
      >
        <div className="flex max-md:hidden">
          <button
            type="button"
            aria-label={`Minimize ${title}`}
            onClick={onMinimize}
            className={titleButtonClass}
          >
            <TitleButtonGlyph glyph="minimize" />
          </button>
          <button
            type="button"
            aria-label={maximized ? `Restore ${title}` : `Maximize ${title}`}
            onClick={onToggleMax}
            className={titleButtonClass}
          >
            <TitleButtonGlyph glyph={maximized ? "restore" : "maximize"} />
          </button>
          <button
            type="button"
            aria-label={`Close ${title}`}
            onClick={onClose}
            className={cn(titleButtonClass, "ml-0.5")}
          >
            <TitleButtonGlyph glyph="close" />
          </button>
        </div>
      </TitleBar>

      <div className="flex min-h-0 flex-1 flex-col pt-[3px]">{children}</div>
      {statusBar && <StatusBar fields={statusBar} />}

      {!maximized && (
        <div
          aria-hidden="true"
          onPointerDown={(e) => begin(e, "resize")}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
          className="absolute right-[3px] bottom-[3px] hidden h-3.5 w-3.5 cursor-nwse-resize touch-none md:block"
          style={{
            background:
              "linear-gradient(135deg, transparent 45%, #fff 45% 52%, #808080 52% 62%, transparent 62% 70%, #fff 70% 77%, #808080 77% 87%, transparent 87%)",
          }}
        />
      )}
    </section>
  );
}
