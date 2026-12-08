"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { Icon98, type IconName } from "./icons";
import type { StartItem, WindowId } from "./start-menu-items";

export type Task = {
  id: string;
  title: string;
  icon: IconName;
  active: boolean;
};

// ── Clock: client-only, so the server HTML never disagrees with it. ──
function subscribeMinute(cb: () => void) {
  const id = setInterval(cb, 10_000);
  return () => clearInterval(id);
}
function Clock() {
  const time = useSyncExternalStore(
    subscribeMinute,
    () =>
      new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }),
    () => "",
  );
  return (
    <div className="bevel-thin-sunken flex h-[26px] min-w-[72px] items-center justify-center px-2 text-[12px]">
      <time suppressHydrationWarning>{time}</time>
    </div>
  );
}

function ShutdownScreen({ onRestart }: { onRestart: () => void }) {
  useEffect(() => {
    const onKey = () => onRestart();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onRestart]);

  return (
    <button
      type="button"
      onClick={onRestart}
      className="fixed inset-0 z-[10000] flex cursor-default flex-col items-center justify-center gap-6 bg-black px-6 text-center font-pixel"
      autoFocus
    >
      <span className="text-3xl text-[#f0a030] md:text-5xl">
        It&apos;s now safe to close this tab.
      </span>
      <span className="text-sm text-[#808080]">
        Click anywhere or press any key to restart.
      </span>
    </button>
  );
}

export default function Taskbar({
  items,
  tasks = [],
  onTask,
  onOpenWindow,
}: {
  items: StartItem[];
  tasks?: Task[];
  onTask?: (id: string) => void;
  /** On the desktop page windows open in place; elsewhere they link home. */
  onOpenWindow?: (id: WindowId) => void;
}) {
  const [open, setOpen] = useState(false);
  const [shutdown, setShutdown] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const startRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        startRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    menuRef.current?.querySelector<HTMLElement>("[role=menuitem]")?.focus();
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Arrow-key navigation inside the menu.
  const onMenuKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const els = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>("[role=menuitem]") ?? [],
    );
    const i = els.indexOf(document.activeElement as HTMLElement);
    const next = e.key === "ArrowDown" ? i + 1 : i - 1;
    els[(next + els.length) % els.length]?.focus();
  };

  const itemClass =
    "flex h-9 w-full items-center gap-3 pr-6 pl-2 text-left text-[13px] outline-none hover:bg-navy hover:text-white focus:bg-navy focus:text-white";

  return (
    <>
      {shutdown && <ShutdownScreen onRestart={() => setShutdown(false)} />}
      <div
        ref={rootRef}
        className="fixed inset-x-0 bottom-0 z-[9000] flex h-10 items-center gap-1 bg-face px-1 shadow-[inset_0_1px_#dfdfdf,inset_0_2px_#fff]"
      >
        <button
          ref={startRef}
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls="start-menu"
          onClick={() => setOpen((v) => !v)}
          className="btn98 min-w-0! shrink-0 gap-1! px-1.5! font-bold"
        >
          <Image
            src="/icon.png"
            alt=""
            width={18}
            height={18}
            unoptimized
          />
          Start
        </button>

        {open && (
          <div className="bevel-window bg-face absolute bottom-10 left-0.5 flex p-[3px]">
            <div className="flex w-7 items-end justify-center bg-gradient-to-t from-navy to-sky pb-2">
              <span className="rotate-180 font-pixel text-xl font-bold text-white [writing-mode:vertical-rl]">
                Simuratli<span className="font-normal text-light">98</span>
              </span>
            </div>
            <ul
              id="start-menu"
              ref={menuRef}
              role="menu"
              aria-label="Start menu"
              onKeyDown={onMenuKey}
              className="min-w-52"
            >
              {items.map((item, i) => {
                if (item.kind === "separator")
                  return <li key={i} role="separator" className="separator98 mx-1 my-1" />;

                const content = (
                  <>
                    <Icon98 name={item.icon} size={24} />
                    <span className="flex-1">{item.label}</span>
                  </>
                );

                if (item.kind === "shutdown")
                  return (
                    <li key={i} role="none">
                      <button
                        type="button"
                        role="menuitem"
                        className={itemClass}
                        onClick={() => {
                          setOpen(false);
                          setShutdown(true);
                        }}
                      >
                        {content}
                      </button>
                    </li>
                  );

                if (item.kind === "window" && onOpenWindow)
                  return (
                    <li key={i} role="none">
                      <button
                        type="button"
                        role="menuitem"
                        className={itemClass}
                        onClick={() => {
                          setOpen(false);
                          onOpenWindow(item.windowId);
                        }}
                      >
                        {content}
                      </button>
                    </li>
                  );

                const href = item.kind === "window" ? `/#${item.windowId}` : item.href;
                const external = item.kind === "link" && item.external;
                return (
                  <li key={i} role="none">
                    {external ? (
                      <a
                        role="menuitem"
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={itemClass}
                        onClick={() => setOpen(false)}
                      >
                        {content}
                      </a>
                    ) : (
                      <Link
                        role="menuitem"
                        href={href}
                        className={itemClass}
                        onClick={() => setOpen(false)}
                      >
                        {content}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="mx-1 h-[26px] w-px shrink-0 bg-shade shadow-[1px_0_#fff]" />

        {/* Below md every desktop window is already on the page, so the
            buttons would only be cramped duplicates. */}
        <div
          className={cn(
            "flex min-w-0 flex-1 gap-1 overflow-hidden",
            tasks.length > 1 && "max-md:invisible",
          )}
        >
          {tasks.map((task) => (
            <button
              key={task.id}
              type="button"
              aria-pressed={task.active}
              onClick={() => onTask?.(task.id)}
              className={cn(
                "btn98 min-w-0! max-w-40 flex-1 justify-start! px-1.5! font-normal",
                task.active && "dither font-bold",
              )}
            >
              <Icon98 name={task.icon} size={16} className="shrink-0" />
              <span className="truncate">{task.title}</span>
            </button>
          ))}
        </div>

        <Clock />
      </div>
    </>
  );
}
