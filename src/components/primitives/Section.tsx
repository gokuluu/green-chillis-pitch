import { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
  bleed = false,
  tone = "light",
}: {
  id: string;
  eyebrow?: string;
  title?: ReactNode;
  children: ReactNode;
  className?: string;
  bleed?: boolean;
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";
  return (
    <section
      id={id}
      className={`relative min-h-screen w-full scroll-mt-0 border-b border-line-soft py-24 md:py-32 ${
        isDark ? "gc-dark" : ""
      } ${className}`}
    >
      <div className={bleed ? "" : "mx-auto w-full max-w-[1180px] px-6 md:px-10"}>
        {eyebrow && (
          <p className={`gc-eyebrow mb-4 ${isDark ? "on-dark" : ""}`}>{eyebrow}</p>
        )}
        {title && (
          <h2
            className={`mb-12 max-w-3xl font-[family-name:var(--font-display)] text-3xl leading-[1.1] font-black md:mb-16 md:text-5xl ${
              isDark ? "text-on-dark" : "text-fg"
            }`}
          >
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}
