"use client";

import { useState } from "react";
import { Section } from "@/components/primitives/Section";
import { capabilityGroups } from "@/content/capabilities";

export function Capabilities() {
  const [openId, setOpenId] = useState<string | null>(capabilityGroups[0]?.id ?? null);

  return (
    <Section
      id="capabilities"
      eyebrow="04 — Capabilities"
      title="What Green Chillis actually executes."
    >
      <div className="flex flex-col divide-y divide-line-soft border-y border-line-soft">
        {capabilityGroups.map((group) => {
          const isOpen = openId === group.id;
          return (
            <div key={group.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : group.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between py-6 text-left"
              >
                <span className="font-[family-name:var(--font-display)] text-xl text-fg md:text-2xl">
                  {group.group}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-xs text-fg-faint">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && (
                <div className="grid grid-cols-1 gap-4 pb-8 md:grid-cols-2">
                  <p className="text-sm leading-relaxed text-fg-muted md:col-span-2">
                    {group.detailedDescription}
                  </p>
                  {group.items.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-line-soft bg-surface p-5"
                    >
                      <p className="mb-1 text-sm font-medium text-fg">{item.title}</p>
                      <p className="text-sm text-fg-muted">{item.shortDescription}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
