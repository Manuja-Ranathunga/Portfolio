"use client";

import { useState } from "react";
import type { ProjectMeta, Tag } from "@/lib/content";
import { slugify } from "@/lib/format";
import { ProjectCard } from "./project-card";

export function ProjectExplorer({ projects, tags }: { projects: ProjectMeta[]; tags: Tag[] }) {
  const [active, setActive] = useState<string | null>(null);

  const activeTag = tags.find((tag) => tag.slug === active);
  const shown = activeTag
    ? projects.filter((project) => project.tags.some((tag) => slugify(tag) === activeTag.slug))
    : projects;

  return (
    <div className="border-t border-line pt-8">
      {tags.length > 1 && (
        <div role="group" aria-label="Filter projects by topic" className="flex flex-wrap gap-2">
          <button type="button" className="chip" aria-pressed={!activeTag} onClick={() => setActive(null)}>
            All <span className="opacity-60">{projects.length}</span>
          </button>
          {tags.map((tag) => (
            <button
              key={tag.slug}
              type="button"
              className="chip"
              aria-pressed={activeTag?.slug === tag.slug}
              onClick={() => setActive(activeTag?.slug === tag.slug ? null : tag.slug)}
            >
              {tag.name} <span className="opacity-60">{tag.count}</span>
            </button>
          ))}
        </div>
      )}

      <p className="mt-6 text-sm text-subtle" aria-live="polite">
        {activeTag
          ? `${shown.length} ${shown.length === 1 ? "project" : "projects"} in ${activeTag.name}`
          : `${shown.length} projects · ongoing work first, then newest`}
      </p>

      <ul className="mt-4 grid gap-5 md:grid-cols-2">
        {shown.map((project, index) => (
          <li key={project.slug} className="reveal">
            <ProjectCard project={project} eager={index < 2} />
          </li>
        ))}
      </ul>
    </div>
  );
}
