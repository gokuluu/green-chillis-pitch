"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { MapPin, Mail } from "lucide-react";

export function Close() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Section
      id="close"
      tone="dark"
      eyebrow="08 — Close / CTA"
      className="min-h-0 border-b-0 py-32"
    >
      <Reveal>
        <h2 className="max-w-3xl font-[family-name:var(--font-display)] text-3xl leading-[1.1] font-black text-on-dark md:text-5xl">
          {site.closeHeadline}
        </h2>
        <p className="mt-6 font-[family-name:var(--font-mono)] text-sm font-medium tracking-wide text-gold-soft">
          {site.closeSupport}
        </p>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-12 flex flex-wrap gap-4">
          {site.closeCtas.map((cta, i) => (
            <a
              key={cta.label}
              href={cta.href}
              className={`rounded-full px-6 py-3.5 text-sm font-bold transition-colors duration-200 ${
                i === 0
                  ? "bg-gold text-white hover:bg-gold-deep"
                  : "border-2 border-on-dark text-on-dark hover:bg-on-dark hover:text-green"
              }`}
            >
              {cta.label}
            </a>
          ))}
        </div>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-[1fr_1fr]">
        <Reveal delay={0.3}>
          <form
            className="max-w-md rounded-2xl bg-surface p-8"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <p className="gc-eyebrow mb-4">Or leave your details</p>
            {submitted ? (
              <p className="rounded-2xl border border-green bg-surface-raised p-4 text-sm text-green">
                Thank you. Your message has been noted — we will be in touch.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                <input
                  required
                  type="text"
                  name="name"
                  placeholder="Name"
                  className="rounded-2xl border border-line-soft bg-bg px-4 py-3 text-sm text-fg placeholder:text-fg-faint focus:border-gold"
                />
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="Work email"
                  className="rounded-2xl border border-line-soft bg-bg px-4 py-3 text-sm text-fg placeholder:text-fg-faint focus:border-gold"
                />
                <textarea
                  name="message"
                  placeholder="What would you like to discuss?"
                  rows={3}
                  className="rounded-2xl border border-line-soft bg-bg px-4 py-3 text-sm text-fg placeholder:text-fg-faint focus:border-gold"
                />
                <button
                  type="submit"
                  className="mt-2 w-fit rounded-full bg-gold px-6 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-gold-deep"
                >
                  Send
                </button>
                <p className="font-[family-name:var(--font-mono)] text-[11px] text-fg-faint">
                  Or email {site.contactEmail} directly.
                </p>
              </div>
            )}
          </form>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="rounded-2xl border border-on-dark-muted p-8">
            <p className="gc-eyebrow on-dark mb-4 flex items-center gap-2">
              <MapPin size={14} />
              {site.hq.label}
            </p>
            <address className="not-italic text-lg leading-relaxed text-on-dark">
              {site.hq.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={`mailto:${site.contactEmail}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold-soft hover:text-white"
            >
              <Mail size={14} />
              {site.contactEmail}
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
