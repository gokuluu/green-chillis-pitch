"use client";

import { useState } from "react";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { launchTimeline } from "@/content/timeline";
import { Check, X } from "lucide-react";

const rows = [
  "Country lead",
  "Local office",
  "Recruitment team",
  "Marketing function",
  "Admissions support",
  "Agent management",
  "Analytics & reporting",
];

export function BuildVsGc() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section
      id="build-vs-gc"
      tone="dark"
      eyebrow="05 — Build vs Green Chillis & How We Launch"
      title="Two ways to enter a market — and how we launch it."
    >
      {/* Build vs Green Chillis */}
      <Reveal>
        <div className="overflow-hidden rounded-2xl border border-line-soft bg-surface">
          <div className="grid grid-cols-[1fr_auto_auto] items-center border-b border-line-soft bg-surface-raised px-6 py-4 text-left">
            <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-wide text-fg-faint">
              Requirement
            </span>
            <span className="w-32 text-center font-[family-name:var(--font-mono)] text-xs font-bold tracking-wide text-fg-faint">
              Build Internally
            </span>
            <span className="w-32 text-center font-[family-name:var(--font-mono)] text-xs font-bold tracking-wide text-gold-deep">
              With Green Chillis
            </span>
          </div>
          {rows.map((row) => (
            <div
              key={row}
              className="grid grid-cols-[1fr_auto_auto] items-center border-b border-line-soft px-6 py-4 last:border-0"
            >
              <span className="text-sm font-medium text-fg">{row}</span>
              <span className="flex w-32 justify-center">
                <X size={18} className="text-fg-faint" />
              </span>
              <span className="flex w-32 justify-center">
                <Check size={18} className="text-green" />
              </span>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="my-16 h-px bg-on-dark-muted/30" />

      {/* How We Launch */}
      <Reveal>
        <p className="gc-eyebrow on-dark mb-3">How We Launch</p>
        <h3 className="mb-10 max-w-2xl font-[family-name:var(--font-display)] text-2xl font-black text-on-dark md:text-3xl">
          A repeatable operating system, not a one-off project.
        </h3>
      </Reveal>

      <div className="flex flex-col gap-0 md:flex-row md:gap-4">
        {launchTimeline.map((stage, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={stage.day}
              className="flex-1 border-t border-on-dark-muted/30 py-6 md:border-t-0 md:border-l md:py-0 md:pl-4"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-expanded={isOpen}
                className="w-full text-left"
              >
                <p
                  className={`gc-eyebrow mb-2 ${isOpen ? "text-gold-soft" : "on-dark"}`}
                >
                  {stage.day}
                </p>
                <p className="font-[family-name:var(--font-display)] text-lg text-on-dark md:text-xl">
                  {stage.title}
                </p>
              </button>
              {isOpen && (
                <div className="mt-4">
                  <p className="mb-4 text-sm leading-relaxed text-on-dark-muted">
                    {stage.description}
                  </p>
                  <ul className="space-y-2">
                    {stage.deliverables.map((d) => (
                      <li key={d} className="flex gap-2 text-sm text-on-dark-muted">
                        <span className="text-gold-soft">—</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
