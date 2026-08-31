import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Cta({
  href,
  label,
  variant = "primary",
}: {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
}) {
  const base =
    "group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold tracking-wide transition-colors duration-200";
  const styles =
    variant === "primary"
      ? "bg-gold text-white hover:bg-gold-deep"
      : "border-2 border-on-dark text-on-dark hover:bg-on-dark hover:text-green";

  return (
    <Link href={href} className={`${base} ${styles}`}>
      {label}
      <ArrowUpRight
        size={16}
        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
