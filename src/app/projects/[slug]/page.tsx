import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkle } from "@/components/icons";
import { MarginGrid, PageFallback } from "@/components/layout";
import { MDXContent } from "@/components/mdx-content";
import { ProjectStatus } from "@/components/project-row";
import { EMPTY_PARAM, getProject, getProjects, neighbours } from "@/lib/content";
import { yearOf } from "@/lib/format";

export function generateStaticParams() {
  const projects = getProjects();
  return projects.length ? projects.map(({ slug }) => ({ slug })) : [{ slug: EMPTY_PARAM }];
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, type: "article" },
  };
}

type Params = PageProps<"/projects/[slug]">["params"];

/**
 * The page itself is a static shell; everything that depends on the URL sits
 * inside <Suspense>. Links use prefetch={true}, so the prerendered content is
 * fetched ahead of the click and navigation is instant.
 */
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<PageFallback />}>
      <ProjectArticle params={params} />
    </Suspense>
  );
}

async function ProjectArticle({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { previous, next } = neighbours(getProjects(), slug);

  const facts = [
    { label: "Year", value: yearOf(project.date) },
    { label: "Status", value: <ProjectStatus project={project} showYear={false} /> },
    project.role && { label: "Role", value: project.role },
    project.team && { label: "Team", value: project.team },
  ].filter(Boolean) as { label: string; value: React.ReactNode }[];

  return (
    <article>
      <header className="pt-6 pb-12 md:pt-10 md:pb-16">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-3.5" />
          All projects
        </Link>

        <MarginGrid className="mt-10 md:mt-14" margin={<p className="section-label md:pt-4">Project</p>}>
          <h1 className="display-title">
            {project.title}
            {project.draft && <span className="draft-badge">Draft</span>}
          </h1>
          <p className="mt-6 max-w-[38rem] text-[1.3rem] leading-[1.5] text-muted">{project.summary}</p>
          {project.highlight && (
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-wash px-3.5 py-1.5 font-mono text-xs text-tea">
              <Sparkle className="size-3" />
              {project.highlight}
            </p>
          )}
        </MarginGrid>
      </header>

      {project.cover && (
        <Image
          src={project.cover}
          alt={project.coverAlt ?? ""}
          width={1600}
          height={900}
          sizes="(min-width: 1088px) 1024px, 100vw"
          className="mb-14 h-auto w-full rounded-xl border border-rule"
          priority
        />
      )}

      <div className="border-t border-rule pt-10 md:pt-14">
        <MarginGrid
          margin={
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 font-mono text-xs sm:grid-cols-3 md:grid-cols-1">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-muted">{fact.label}</dt>
                  <dd className="mt-1 text-ink">{fact.value}</dd>
                </div>
              ))}
              {project.stack.length > 0 && (
                <div className="col-span-2 sm:col-span-3 md:col-span-1">
                  <dt className="text-muted">Stack</dt>
                  <dd className="mt-1">
                    <ul className="slash-list leading-[1.7] text-ink md:block md:[&>li]:after:hidden">
                      {project.stack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
              {project.links.length > 0 && (
                <div className="col-span-2 sm:col-span-3 md:col-span-1">
                  <dt className="text-muted">Links</dt>
                  <dd className="mt-1">
                    <ul className="flex flex-wrap gap-x-4 gap-y-1 md:block md:space-y-1">
                      {project.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link inline-flex items-center gap-1"
                          >
                            {link.label}
                            <ArrowUpRight className="size-3" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
            </dl>
          }
        >
          <div className="max-w-[42rem]">
            <MDXContent source={project.body} />
          </div>
        </MarginGrid>
      </div>

      <nav
        aria-label="More projects"
        className="mt-20 grid gap-6 border-t border-rule pt-8 sm:grid-cols-2 md:mt-28"
      >
        {previous ? (
          <Link href={`/projects/${previous.slug}`} prefetch className="group">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
              <ArrowLeft className="size-3.5" /> Previous
            </span>
            <span className="mt-2 block font-serif text-[1.35rem] leading-tight transition-colors group-hover:text-tea">
              {previous.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/projects/${next.slug}`} prefetch className="group sm:text-right">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
              Next <ArrowRight className="size-3.5" />
            </span>
            <span className="mt-2 block font-serif text-[1.35rem] leading-tight transition-colors group-hover:text-tea">
              {next.title}
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}
