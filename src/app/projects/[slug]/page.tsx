import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";
import { BackLink, PageFallback, PagerLinks } from "@/components/layout";
import { MDXContent } from "@/components/mdx-content";
import { HighlightBadge, StatusBadge, TechTags } from "@/components/project-card";
import { MediaGallery, MediaHero, MediaPlaceholder } from "@/components/project-media";
import { site } from "@/config/site";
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
  const [cover, ...gallery] = project.media;

  const facts = [
    { label: "Year", value: yearOf(project.date) },
    { label: "Status", value: <StatusBadge status={project.status} /> },
    project.role && { label: "Role", value: project.role },
    project.team && { label: "Team", value: project.team },
  ].filter(Boolean) as { label: string; value: ReactNode }[];

  return (
    <article className="pt-10 md:pt-14">
      <BackLink href="/projects">All projects</BackLink>

      <header className="hero-in mt-8 max-w-3xl">
        {project.tags.length > 0 && (
          <p className="text-sm font-semibold text-accent">{project.tags.join(" · ")}</p>
        )}
        <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-ink md:text-5xl">
          {project.title}
          {project.draft && <span className="draft-badge">Draft</span>}
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted">{project.summary}</p>
        {project.highlight && (
          <div className="mt-6">
            <HighlightBadge text={project.highlight} />
          </div>
        )}
      </header>

      {cover ? (
        <div className="hero-in mt-10" style={{ "--d": "120ms" } as CSSProperties}>
          <MediaHero item={cover} />
        </div>
      ) : (
        site.showMediaPlaceholders && (
          <div className="mt-10">
            <MediaPlaceholder slug={project.slug} />
          </div>
        )
      )}

      <div className="mt-10 grid gap-10 border-t border-line pt-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14">
        <aside className="lg:order-2 lg:sticky lg:top-24 lg:self-start">
          <div className="card bg-surface p-6">
            <h2 className="text-sm font-semibold text-ink">Project details</h2>
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 text-sm lg:grid-cols-1">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs font-medium text-subtle">{fact.label}</dt>
                  <dd className="mt-1 text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>

            {project.stack.length > 0 && (
              <div className="mt-6 border-t border-line pt-5">
                <h3 className="text-xs font-medium text-subtle">Tech stack</h3>
                <div className="mt-3">
                  <TechTags items={project.stack} />
                </div>
              </div>
            )}

            {project.links.length > 0 && (
              <div className="mt-6 flex flex-col gap-2 border-t border-line pt-5">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary group justify-between"
                  >
                    {link.label}
                    <ArrowUpRight className="size-4 text-subtle transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </aside>

        <div className="min-w-0 max-w-3xl lg:order-1">
          <MDXContent source={project.body} />
          <MediaGallery items={gallery} />
        </div>
      </div>

      <PagerLinks
        label="More projects"
        previous={previous && { href: `/projects/${previous.slug}`, title: previous.title, caption: "Previous project" }}
        next={next && { href: `/projects/${next.slug}`, title: next.title, caption: "Next project" }}
      />
    </article>
  );
}
