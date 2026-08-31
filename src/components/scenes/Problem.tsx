import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";

const chain = [
  "No local market intelligence",
  "No trusted channel network",
  "No in-market team",
  "Inconsistent lead conversion",
  "Slow market learning",
  "High fixed cost",
];

export function Problem() {
  return (
    <Section
      id="problem"
      tone="dark"
      eyebrow="02 — The Market Problem"
      title="Entering a new student market is operationally difficult."
    >
      <div className="flex flex-col divide-y divide-line-soft">
        {chain.map((item, i) => (
          <Reveal key={item} delay={i * 0.06}>
            <div className="flex items-baseline gap-6 py-5 md:gap-10">
              <span className="w-8 shrink-0 font-[family-name:var(--font-mono)] text-xs text-on-dark-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-[family-name:var(--font-display)] text-xl text-on-dark md:text-2xl">
                {item}
              </span>
              {i < chain.length - 1 && (
                <span className="ml-auto hidden text-on-dark-muted md:block">↓</span>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.4}>
        <p className="mt-16 max-w-2xl font-[family-name:var(--font-display)] text-2xl leading-snug text-gold-soft italic md:text-3xl">
          The problem is not simply recruiting students. It is building local
          operating capability.
        </p>
      </Reveal>
    </Section>
  );
}
