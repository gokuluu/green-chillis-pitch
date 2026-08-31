"use client";

import { useEffect, useState } from "react";
import { scenes, site } from "@/content/site";
import { Menu, X } from "lucide-react";
import { Cta } from "@/components/primitives/Cta";

export function Nav() {
  const [active, setActive] = useState<string>(scenes[0].id);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = scenes
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop: persistent side navigation */}
      <nav
        aria-label="Scene navigation"
        className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex"
      >
        {scenes.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={active === s.id ? "true" : undefined}
            className="group flex items-center justify-end gap-3"
          >
            <span
              className={`font-[family-name:var(--font-mono)] text-[11px] tracking-wide opacity-0 transition-opacity duration-150 group-hover:opacity-100 ${
                active === s.id ? "text-gold-soft opacity-100" : "text-fg-muted"
              }`}
            >
              {s.number} — {s.label}
            </span>
            <span
              className={`block h-[6px] w-[6px] rounded-full border transition-all duration-200 ${
                active === s.id
                  ? "scale-125 border-gold bg-gold"
                  : "border-fg-faint bg-transparent group-hover:border-gold-soft"
              }`}
            />
          </a>
        ))}
      </nav>

      {/* Top bar: logo + CTA (desktop) + mobile menu trigger */}
      <div className="fixed top-0 left-0 z-40 flex w-full items-center justify-between bg-bg/90 px-6 py-4 backdrop-blur-sm md:px-10">
        <a href="#hero" className="flex items-center gap-2" aria-label={site.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/green-chillis-mark.png" alt="" className="h-8 w-8 object-contain" />
          <span className="hidden font-[family-name:var(--font-display)] text-sm font-black tracking-wide text-green sm:inline">
            GREEN CHILLIS
          </span>
        </a>
        <div className="hidden md:block">
          <Cta href={site.secondaryCta.href} label="Start Your Market Entry" />
        </div>
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="flex items-center gap-2 rounded-2xl border border-line px-3 py-2 text-fg md:hidden"
        >
          {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-wide">
            {scenes.find((s) => s.id === active)?.number} /{" "}
            {String(scenes.length).padStart(2, "0")}
          </span>
        </button>
      </div>

      {/* Mobile: full menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 flex flex-col justify-center bg-bg/98 px-8 md:hidden">
          <ul className="flex flex-col gap-1">
            {scenes.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-baseline gap-4 border-b border-line-soft py-4 ${
                    active === s.id ? "text-gold-soft" : "text-fg"
                  }`}
                >
                  <span className="font-[family-name:var(--font-mono)] text-xs text-fg-muted">
                    {s.number}
                  </span>
                  <span className="font-[family-name:var(--font-display)] text-xl">
                    {s.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Mobile: compact progress indicator when menu closed */}
      <div className="fixed right-0 bottom-0 left-0 z-40 h-[3px] bg-line-soft md:hidden">
        <div
          className="h-full bg-green transition-all duration-300"
          style={{
            width: `${
              ((scenes.findIndex((s) => s.id === active) + 1) / scenes.length) * 100
            }%`,
          }}
        />
      </div>
    </>
  );
}
