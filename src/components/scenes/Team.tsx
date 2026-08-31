import { UserRound } from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { team } from "@/content/team";

export function Team() {
  return (
    <Section id="team" eyebrow="07 — Team" title="Who operates the model.">
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
        {team.map((m) => (
          <div key={m.name} className="flex flex-col items-center text-center">
            <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-green">
              <UserRound size={36} strokeWidth={1.5} className="text-on-dark" />
            </div>
            <p className="text-sm font-bold text-fg">{m.name}</p>
            <p className="mt-0.5 text-xs text-fg-muted">{m.role}</p>
            <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[11px] text-gold-deep">
              {m.client}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
