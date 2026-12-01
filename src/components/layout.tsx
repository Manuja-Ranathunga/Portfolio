import type { ReactNode } from "react";

/**
 * The site's core layout: a narrow "margin" column for labels and metadata,
 * like notes in the margin of a notebook, next to a wide content column.
 * On small screens the margin stacks above the content.
 */
export function MarginGrid({
  margin,
  children,
  className = "",
}: {
  margin: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`grid gap-y-5 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-12 ${className}`}>
      <div className="md:sticky md:top-10 md:self-start">{margin}</div>
      <div className="min-w-0">{children}</div>
    </div>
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

export function Section({
  label,
  children,
  id,
}: {
  label: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="border-t border-rule py-14 md:py-20">
      <MarginGrid margin={<h2 className="section-label">{label}</h2>}>{children}</MarginGrid>
    </section>
  );
}

export function PageHeader({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="pt-8 pb-14 md:pt-16 md:pb-20">
      <MarginGrid margin={<p className="section-label md:pt-4">{kicker}</p>}>
        <h1 className="display-title">{title}</h1>
        {children && (
          <div className="mt-6 max-w-[38rem] text-[1.2rem] leading-[1.55] text-muted">{children}</div>
        )}
      </MarginGrid>
    </header>
  );
}
