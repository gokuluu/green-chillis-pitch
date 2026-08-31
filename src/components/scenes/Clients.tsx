import { Section } from "@/components/primitives/Section";
import { clients } from "@/content/clients";

export function Clients() {
  return (
    <Section
      id="clients"
      eyebrow="06 — Clients"
      title="Relevant institutional experience."
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {clients.map((c) => (
          <div
            key={c.id}
            className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-line-soft bg-surface p-6 transition-shadow duration-200 hover:shadow-md"
          >
            {c.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={c.logoUrl}
                alt={c.name}
                className="max-h-14 w-auto max-w-full object-contain"
                loading="lazy"
              />
            ) : (
              <span className="text-center text-xs font-bold tracking-wide text-fg-muted">
                {c.name}
              </span>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
