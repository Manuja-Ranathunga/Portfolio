import Link from "next/link";
import type { ProjectMeta } from "@/lib/content";
import { yearOf } from "@/lib/format";
import { site } from "@/config/site";
import { ArrowRight, Award } from "./icons";
import { MediaPlaceholder, MediaThumb } from "./project-media";

const statusLabels = { ongoing: "Ongoing", completed: "Completed", archived: "Archived" } as const;

export function StatusBadge({ status }: { status: ProjectMeta["status"] }) {
  if (status === "ongoing") {
    return (
      <span className="inline-flex items-center gap-1.5 font-medium text-success">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full rounded-full bg-success opacity-30" />
          <span className="relative inline-flex size-2 rounded-full bg-success" />
        </span>
        Ongoing
      </span>
    );
  }
  return <span className="font-medium text-subtle">{statusLabels[status]}</span>;
}

export function HighlightBadge({ text }: { text: string }) {
  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-tag px-2.5 py-1 text-xs font-semibold text-tag-ink">
      <Award className="size-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
      {text}
    </span>
  );
}

export function TechTags({ items, max }: { items: string[]; max?: number }) {
  const shown = max ? items.slice(0, max) : items;
  const hidden = items.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {shown.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
      {hidden > 0 && <li className="tag">+{hidden}</li>}
    </ul>
  );
}

export function ProjectCard({ project, eager = false }: { project: ProjectMeta; eager?: boolean }) {
  const cover = project.media[0];
  const showMedia = cover || site.showMediaPlaceholders;

  return (
    <Link
      href={`/projects/${project.slug}`}
      prefetch
      className="card card-link group flex h-full flex-col overflow-hidden"
    >
      {showMedia && (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-surface">
          {cover ? <MediaThumb item={cover} eager={eager} /> : <MediaPlaceholder slug={project.slug} compact />}
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-4 text-xs">
          {project.status === "ongoing" ? (
            <StatusBadge status="ongoing" />
          ) : (
            <span className="font-medium text-subtle">{yearOf(project.date)}</span>
          )}
          <ArrowRight className="size-4 text-subtle transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:text-accent" />
        </div>

        <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
          {project.title}
          {project.draft && <span className="draft-badge">Draft</span>}
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p>

        {project.highlight && (
          <div className="mt-4">
            <HighlightBadge text={project.highlight} />
          </div>
        )}

        {project.stack.length > 0 && (
          <div className="mt-auto pt-5">
            <TechTags items={project.stack} max={5} />
          </div>
        )}
      </div>
    </Link>
  );
}
