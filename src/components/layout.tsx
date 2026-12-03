import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "./icons";

/** A titled page section, separated from the one above by a rule. */
export function Section({
  eyebrow,
  title,
  description,
  action,
  children,
  id,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="border-t border-line py-16 md:py-20">
      <div className="reveal mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 md:mb-10">
        <div>
          {eyebrow && <p className="mb-2 text-sm font-semibold text-subtle">{eyebrow}</p>}
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-ink md:text-[1.875rem]">{title}</h2>
          {description && <p className="mt-2.5 max-w-2xl leading-7 text-muted">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="pt-12 pb-10 md:pt-20 md:pb-14">
      {eyebrow && <p className="hero-in mb-3 text-sm font-semibold text-subtle">{eyebrow}</p>}
      <h1 className="hero-in text-4xl font-bold tracking-[-0.03em] text-ink md:text-5xl">{title}</h1>
      {children && (
        <div className="hero-in mt-4 max-w-2xl text-lg leading-8 text-muted" style={{ "--d": "90ms" } as CSSProperties}>
          {children}
        </div>
      )}
    </header>
  );
}

export function ViewAllLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-link inline-flex items-center gap-1.5 text-sm">
      <span className="link-line">{children}</span>
      <ArrowRight className="icon-forward size-4" />
    </Link>
  );
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink"
    >
      <ArrowLeft className="size-4 transition-transform duration-300 ease-out group-hover:-translate-x-1" />
      {children}
    </Link>
  );
}

/** Previous / next navigation at the end of a project or post. */
export function PagerLinks({
  label,
  previous,
  next,
}: {
  label: string;
  previous?: { href: string; title: string; caption: string };
  next?: { href: string; title: string; caption: string };
}) {
  if (!previous && !next) return null;
  return (
    <nav aria-label={label} className="mt-16 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
      {previous ? (
        <Link href={previous.href} prefetch className="card card-link group p-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-subtle">
            <ArrowLeft className="size-3.5 transition-transform duration-300 ease-out group-hover:-translate-x-1" />{" "}
            {previous.caption}
          </span>
          <span className="mt-1.5 block font-semibold text-ink transition-colors group-hover:text-accent">{previous.title}</span>
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next && (
        <Link href={next.href} prefetch className="card card-link group p-5 sm:text-right">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-subtle">
            {next.caption}{" "}
            <ArrowRight className="size-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
          </span>
          <span className="mt-1.5 block font-semibold text-ink transition-colors group-hover:text-accent">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}

/** Quiet placeholder while URL-dependent content loads (rarely seen: links prefetch it). */
export function PageFallback() {
  return (
    <div aria-busy="true" className="min-h-[70vh]">
      <span className="sr-only">Loading…</span>
    </div>
  );
}
