import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { KEZPOS } from "./config";

export const EMAIL = KEZPOS.email;

const base =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-btn)] px-5 h-12 text-[15px] font-medium transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
export const btn = {
  primary: cn(
    base,
    "bg-primary text-primary-foreground shadow-soft hover:-translate-y-0.5 hover:brightness-110",
  ),
  ghost: cn(
    base,
    "bg-card text-foreground shadow-soft hover:-translate-y-0.5 hover:text-primary",
  ),
  soft: cn(base, "bg-primary-soft text-primary hover:-translate-y-0.5"),
};

/** Retired. Renders nothing; kept so older imports compile. Safe to delete once unused. */
export function Chapter(_props: {
  n?: string;
  children?: ReactNode;
  className?: string;
}) {
  return null;
}

export function Heading({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "font-display text-3xl leading-[1.1] font-medium tracking-tight text-balance sm:text-[2.5rem]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** A plain section, separated from the one above by a hairline. `folio` is ignored. */
export function Page({
  children,
  className,
  id,
}: {
  children: ReactNode;
  folio?: string;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "mx-auto w-full max-w-5xl scroll-mt-24 border-t px-5 py-16 sm:py-24",
        className,
      )}
    >
      {children}
    </section>
  );
}

/** Ruled list, like lines on a ledger. */
export function Bullets({
  items,
  className,
}: {
  items: readonly string[];
  className?: string;
}) {
  return (
    <ul className={cn("mt-7 divide-y border-y text-base", className)}>
      {items.map((t) => (
        <li key={t} className="py-3 leading-6 text-foreground/85">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function TextLink({
  to,
  children,
}: {
  to: "/" | "/features" | "/install" | "/privacy" | "/terms";
  children: ReactNode;
}) {
  return (
    <Link
      to={to}
      className="font-medium text-primary underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}
