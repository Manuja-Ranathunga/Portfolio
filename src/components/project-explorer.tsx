"use client";

import { useState } from "react";
import type { ProjectMeta, Tag } from "@/lib/content";
import { groupByYear, slugify } from "@/lib/format";
import { MarginGrid } from "./layout";
import { ProjectRow } from "./project-row";

export function ProjectExplorer({ projects, tags }: { projects: ProjectMeta[]; tags: Tag[] }) {
  const [active, setActive] = useState<string | null>(null);

  const activeTag = tags.find((tag) => tag.slug === active);
  const shown = activeTag
    ? projects.filter((project) => project.tags.some((tag) => slugify(tag) === activeTag.slug))
    : projects;

  return (
    <>
      {tags.length > 1 && (
        <MarginGrid className="pb-10" margin={<p className="section-label">Filter</p>}>
          <div role="group" aria-label="Filter projects by topic" className="flex flex-wrap gap-2">
            <FilterChip pressed={!activeTag} count={projects.length} onClick={() => setActive(null)}>
              All
            </FilterChip>
            {tags.map((tag) => (
              <FilterChip
                key={tag.slug}
                pressed={activeTag?.slug === tag.slug}
                count={tag.count}
                onClick={() => setActive(activeTag?.slug === tag.slug ? null : tag.slug)}
              >
                {tag.name}
              </FilterChip>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {activeTag
              ? `Showing ${shown.length} ${shown.length === 1 ? "project" : "projects"} tagged ${activeTag.name}`
              : `Showing all ${shown.length} projects`}
          </p>
        </MarginGrid>
      )}

      {groupByYear(shown).map(({ year, entries }) => (
        <section key={year} className="border-t border-rule py-10 md:py-14">
          <MarginGrid margin={<h2 className="font-mono text-sm text-muted md:pt-1">{year}</h2>}>
            <ul className="-my-7 divide-y divide-rule">
              {entries.map((project) => (
                <li key={project.slug}>
                  <ProjectRow project={project} />
                </li>
              ))}
            </ul>
          </MarginGrid>
        </section>
      ))}
    </>
  );
}

function FilterChip({
  pressed,
  count,
  onClick,
  children,
}: {
  pressed: boolean;
  count: number;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full border border-rule px-3.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-ink hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
    >
      {children}
      <span className="opacity-60">{count}</span>
    </button>
  );
}
