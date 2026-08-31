"use client";

import { scenes } from "@/content/site";
import { Reveal } from "@/components/primitives/Reveal";

export function SceneGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "" : "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4"}>
      {compact ? (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {scenes.map((scene, i) => (
            <Reveal key={scene.id} delay={0.7 + i * 0.03}>
              <a
                href={`#${scene.id}`}
                className="group flex items-center gap-2.5 rounded-2xl border-2 border-line-soft bg-surface px-3 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:shadow-lg"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green font-[family-name:var(--font-mono)] text-[11px] font-bold text-on-dark transition-colors duration-200 group-hover:bg-gold">
                  {scene.number}
                </span>
                <span className="font-[family-name:var(--font-display)] text-[13px] leading-tight font-bold text-fg">
                  {scene.label}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      ) : (
        scenes.map((scene, i) => (
          <Reveal key={scene.id} delay={i * 0.03}>
            <a
              href={`#${scene.id}`}
              className="group flex h-full flex-col rounded-2xl border-2 border-line-soft bg-surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:shadow-lg md:p-5"
            >
              <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-green font-[family-name:var(--font-mono)] text-xs font-bold text-on-dark transition-colors duration-200 group-hover:bg-gold">
                {scene.number}
              </span>
              <span className="font-[family-name:var(--font-display)] text-sm font-bold leading-snug text-fg md:text-base">
                {scene.label}
              </span>
              <span className="mt-1 text-xs leading-snug text-fg-muted">
                {scene.blurb}
              </span>
            </a>
          </Reveal>
        ))
      )}
    </div>
  );
}
