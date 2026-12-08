"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Icon98, type IconName } from "./icons";
import DesktopWindow, { isDesktopViewport, type Geometry } from "./desktop-window";
import Taskbar, { type Task } from "./taskbar";
import type { StartItem, WindowId } from "./start-menu-items";

export type DesktopWindowDef = {
  id: WindowId;
  title: string;
  icon: IconName;
  geometry: Geometry;
  statusBar?: ReactNode[];
  content: ReactNode;
};

export type DesktopIconDef =
  | { label: string; icon: IconName; windowId: WindowId }
  | { label: string; icon: IconName; href: string; external?: boolean };

type WinState = { open: boolean; minimized: boolean; maximized: boolean };

export default function Desktop({
  windows,
  icons,
  startItems,
  initiallyOpen,
  initiallyMinimized = [],
}: {
  windows: DesktopWindowDef[];
  icons: DesktopIconDef[];
  startItems: StartItem[];
  /** Back to front: the last one starts focused. */
  initiallyOpen: WindowId[];
  initiallyMinimized?: WindowId[];
}) {
  const [state, setState] = useState<Record<string, WinState>>(() =>
    Object.fromEntries(
      windows.map((w) => [
        w.id,
        {
          open: initiallyOpen.includes(w.id) || initiallyMinimized.includes(w.id),
          minimized: initiallyMinimized.includes(w.id),
          maximized: false,
        },
      ]),
    ),
  );
  // z-order, back to front
  const [order, setOrder] = useState<string[]>(() => [
    ...initiallyMinimized,
    ...initiallyOpen,
  ]);

  const visible = (id: string) => state[id]?.open && !state[id]?.minimized;
  const topId = [...order].reverse().find(visible);

  const patch = useCallback(
    (id: string, p: Partial<WinState>) =>
      setState((s) => ({ ...s, [id]: { ...s[id], ...p } })),
    [],
  );
  const focus = useCallback(
    (id: string) => setOrder((o) => [...o.filter((x) => x !== id), id]),
    [],
  );

  const openWindow = useCallback(
    (id: string) => {
      if (!windows.some((w) => w.id === id)) return;
      patch(id, { open: true, minimized: false });
      focus(id);
      // Below md every window is already on the page: just scroll to it.
      if (!isDesktopViewport()) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document
          .getElementById(id)
          ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
    },
    [windows, patch, focus],
  );

  // Links such as /#projects from other pages open that window.
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) openWindow(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [openWindow]);

  // In-page links like <a href="#contact"> open windows instead of jumping.
  const onClickCapture = (e: React.MouseEvent) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    const id = a?.getAttribute("href")?.slice(1);
    if (id && windows.some((w) => w.id === id)) {
      e.preventDefault();
      openWindow(id);
    }
  };

  const tasks: Task[] = order
    .filter((id) => state[id]?.open)
    .map((id) => {
      const w = windows.find((x) => x.id === id)!;
      return { id, title: w.title, icon: w.icon, active: id === topId };
    })
    // Taskbar keeps a stable left-to-right order, not the z-order.
    .sort(
      (a, b) =>
        windows.findIndex((w) => w.id === a.id) -
        windows.findIndex((w) => w.id === b.id),
    );

  const onTask = (id: string) => {
    if (id === topId) patch(id, { minimized: true });
    else {
      patch(id, { minimized: false });
      focus(id);
    }
  };

  const iconClass =
    "group flex w-[76px] flex-col items-center gap-1 p-1 text-white outline-none";
  const labelClass =
    "px-0.5 text-center text-[12px] leading-tight group-focus-visible:bg-navy group-focus-visible:outline-1 group-focus-visible:outline-dotted group-focus-visible:outline-white group-active:bg-navy";

  return (
    <div onClickCapture={onClickCapture}>
      <main className="relative px-3 pt-3 pb-14 md:fixed md:inset-x-0 md:top-0 md:bottom-10 md:overflow-hidden md:p-0">
        <nav
          aria-label="Desktop icons"
          className="mb-3 grid grid-cols-4 justify-items-center gap-y-2 sm:grid-cols-5 md:absolute md:top-2 md:left-2 md:mb-0 md:flex md:h-[calc(100%-16px)] md:flex-col md:flex-wrap md:content-start md:gap-2"
        >
          {icons.map((icon) => {
            const inner = (
              <>
                <Icon98 name={icon.icon} size={32} className="group-active:brightness-75" />
                <span className={labelClass}>{icon.label}</span>
              </>
            );
            if ("windowId" in icon)
              return (
                <button
                  key={icon.label}
                  type="button"
                  className={iconClass}
                  onClick={() => openWindow(icon.windowId)}
                >
                  {inner}
                </button>
              );
            return (
              <a
                key={icon.label}
                href={icon.href}
                className={iconClass}
                {...(icon.external && { target: "_blank", rel: "noopener noreferrer" })}
              >
                {inner}
              </a>
            );
          })}
        </nav>

        {windows.map((w) => {
          const s = state[w.id];
          return (
            <DesktopWindow
              key={w.id}
              id={w.id}
              title={w.title}
              icon={w.icon}
              initial={w.geometry}
              visible={!!visible(w.id)}
              maximized={s.maximized}
              active={w.id === topId}
              z={10 + Math.max(0, order.indexOf(w.id))}
              statusBar={w.statusBar}
              onFocus={() => w.id !== topId && focus(w.id)}
              onClose={() => patch(w.id, { open: false, minimized: false, maximized: false })}
              onMinimize={() => patch(w.id, { minimized: true })}
              onToggleMax={() => patch(w.id, { maximized: !s.maximized })}
            >
              {w.content}
            </DesktopWindow>
          );
        })}
      </main>

      <Taskbar
        items={startItems}
        tasks={tasks}
        onTask={onTask}
        onOpenWindow={openWindow}
      />
    </div>
  );
}

