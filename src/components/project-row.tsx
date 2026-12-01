import Link from "next/link";
import type { ProjectMeta } from "@/lib/content";
import { yearOf } from "@/lib/format";
import { ArrowRight, Sparkle } from "./icons";

const statusLabels = { ongoing: "Ongoing", completed: "Completed", archived: "Archived" } as const;

/** "Ongoing" with a dot for live work; otherwise the year (or the status word when showYear is false). */
export function ProjectStatus({ project, showYear = true }: { project: ProjectMeta; showYear?: boolean }) {
  if (project.status === "ongoing") {
    return (
      <span className="inline-flex items-center gap-1.5 text-tea">
        <span className="size-1.5 rounded-full bg-tea" aria-hidden />
        Ongoing
      </span>
    );
  }
  return <>{showYear ? yearOf(project.date) : statusLabels[project.status]}</>;
}

export function ProjectRow({ project }: { project: ProjectMeta }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      prefetch
      className="group grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[minmax(0,1fr)_auto]"
    >
      <div>
        <h3 className="font-serif text-[1.6rem] leading-[1.15] tracking-[-0.015em] transition-colors group-hover:text-tea">
          {project.title}
          <ArrowRight className="ml-2 inline-block size-[0.6em] -translate-x-1 align-[0.02em] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
          {project.draft && <span className="draft-badge">Draft</span>}
        </h3>
        <p className="mt-2 leading-[1.55] text-muted">{project.summary}</p>
        {project.highlight && (
          <p className="mt-3 flex items-center gap-1.5 font-mono text-xs text-tea">
            <Sparkle className="size-3 shrink-0" />
            {project.highlight}
          </p>
        )}
        {project.stack.length > 0 && (
          <ul className="slash-list mt-3 font-mono text-xs text-muted" aria-label="Built with">
            {project.stack.slice(0, 6).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
      <p className="order-first font-mono text-xs text-muted sm:order-none sm:pt-3">
        <ProjectStatus project={project} />
      </p>
    </Link>
  );
}
