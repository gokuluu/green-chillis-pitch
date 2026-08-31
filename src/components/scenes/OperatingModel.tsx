"use client";

import { useState } from "react";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { ArrowRight } from "lucide-react";

const engines = [
  { key: "market-dev", label: "Market Development", detail: "Identifies and prioritizes markets based on demand, feasibility and fit." },
  { key: "recruitment", label: "Recruitment Engine", detail: "Runs the agent and direct-channel demand generation that fills the pipeline." },
  { key: "admissions", label: "Admissions & Operations", detail: "Supports applicants from enquiry through to enrolment." },
  { key: "marketing", label: "Marketing", detail: "Produces and runs the campaigns and creative that drive qualified enquiries." },
  { key: "reporting", label: "Reporting & Intelligence", detail: "Feeds performance and market signals back into the operating plan." },
] as const;

const outputs = ["Agents", "Students", "School Counsellors", "University Partners", "Local Collaborators"];

function FlowArrow() {
  return (
    <div className="flex shrink-0 items-center justify-center px-1 text-on-dark-muted lg:px-3">
      <ArrowRight size={20} className="hidden lg:block" />
      <div className="h-8 w-px bg-on-dark-muted/40 lg:hidden" />
    </div>
  );
}

export function OperatingModel() {
  const [active, setActive] = useState<string | null>(engines[0].key);
  const activeEngine = engines.find((e) => e.key === active);

  return (
    <Section
      id="operating-model"
      tone="dark"
      eyebrow="03 — GC Operating Model"
      title="A managed local operating layer, not a single point of contact."
    >
      {/* Horizontal flow: Institution -> Green Chillis hub -> Engines -> Market outputs */}
      <div className="flex flex-col items-stretch gap-0 lg:flex-row lg:items-center">
        {/* Stage 1 */}
        <Reveal className="shrink-0">
          <div className="flex h-full items-center justify-center rounded-2xl border-2 border-on-dark-muted px-6 py-5 text-center font-[family-name:var(--font-mono)] text-sm font-medium tracking-wide text-on-dark-muted lg:w-40">
            University /<br />Institution
          </div>
        </Reveal>

        <FlowArrow />

        {/* Stage 2: hub */}
        <Reveal delay={0.1} className="shrink-0">
          <div className="flex h-full items-center justify-center rounded-2xl bg-gold px-6 py-5 text-center font-[family-name:var(--font-display)] text-lg font-black tracking-wide text-white shadow-lg lg:w-40">
            GREEN
            <br />
            CHILLIS
          </div>
        </Reveal>

        <FlowArrow />

        {/* Stage 3: engines, stacked */}
        <Reveal delay={0.15} className="flex-1">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {engines.map((engine) => (
              <button
                key={engine.key}
                type="button"
                onMouseEnter={() => setActive(engine.key)}
                onFocus={() => setActive(engine.key)}
                onClick={() => setActive(engine.key)}
                aria-pressed={active === engine.key}
                className={`w-full rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold transition-colors duration-150 ${
                  active === engine.key
                    ? "border-gold bg-surface text-fg"
                    : "border-line-soft bg-surface/90 text-fg hover:border-gold"
                }`}
              >
                {engine.label}
              </button>
            ))}
          </div>
        </Reveal>

        <FlowArrow />

        {/* Stage 4: outputs */}
        <Reveal delay={0.2} className="shrink-0 lg:w-52">
          <div className="flex flex-col gap-2">
            {outputs.map((item) => (
              <span
                key={item}
                className="rounded-2xl border-2 border-on-dark-muted px-4 py-2 text-center font-[family-name:var(--font-mono)] text-xs font-medium tracking-wide text-on-dark-muted"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Active engine detail strip */}
      <Reveal delay={0.3}>
        <div className="mt-10 flex min-h-[3rem] items-center justify-center rounded-2xl border border-on-dark-muted/40 px-6 py-4 text-center">
          <p className="font-[family-name:var(--font-mono)] text-sm text-on-dark-muted">
            {activeEngine
              ? activeEngine.detail
              : "Hover, focus or tap an engine above to see what it does."}
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
