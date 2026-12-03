import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/portrait.jpg";
import { ArrowRight, Award, Download, SocialGlyph } from "@/components/icons";
import { Section, ViewAllLink } from "@/components/layout";
import { PostList } from "@/components/post-row";
import { ProjectCard } from "@/components/project-card";
import { site } from "@/config/site";
import { getFeaturedProjects, getPosts, getProjects } from "@/lib/content";
import { formatMonth } from "@/lib/format";

export default function HomePage() {
  const featured = getFeaturedProjects();
  const projectCount = getProjects().length;
  const posts = getPosts().slice(0, 3);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: site.role,
    affiliation: { "@type": "CollegeOrUniversity", name: site.affiliation },
    sameAs: site.socials.map((s) => s.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <section className="grid items-center gap-10 py-14 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16 md:py-24">
        <div className="order-2 md:order-1">
          {site.highlight && (
            <Link
              href={site.highlight.href}
              prefetch
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1.5 pr-3 pl-2 text-xs font-medium text-muted transition-colors hover:text-ink"
            >
              <span className="grid size-5 place-items-center rounded-full bg-accent-soft text-accent">
                <Award className="size-3.5" />
              </span>
              {site.highlight.text}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {site.name}
          </h1>
          <p className="mt-4 text-lg font-medium text-ink/80 sm:text-xl">{site.hero.title}</p>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {site.hero.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="btn btn-primary">
              View projects
              <ArrowRight className="size-4" />
            </Link>
            <a href={site.cv} className="btn btn-secondary" download>
              <Download className="size-4" />
              Download CV
            </a>
            <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden />
            {site.socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="icon-btn"
              >
                <SocialGlyph icon={social.icon} className="size-[1.15rem]" />
              </a>
            ))}
          </div>
        </div>

        <div className="order-1 md:order-2">
          <Image
            src={portrait}
            alt={`Portrait of ${site.name}`}
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 320px, (min-width: 768px) 280px, 160px"
            className="aspect-[4/5] w-40 rounded-2xl border border-line object-cover object-[50%_25%] shadow-xl shadow-slate-900/10 md:w-[17.5rem] lg:w-80"
          />
        </div>
      </section>

      {/* Currently */}
      <Section title="Currently" description={`What I'm focused on right now. Updated ${formatMonth(site.nowUpdated)}.`}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.now.map((item) => {
            const body = (
              <>
                <p className="text-xs font-semibold tracking-wider text-accent uppercase">{item.label}</p>
                <p className="mt-2 text-sm leading-6 text-ink">{item.text}</p>
              </>
            );
            return (
              <li key={item.label}>
                {item.href ? (
                  <Link href={item.href} prefetch className="card card-link block h-full p-5">
                    {body}
                  </Link>
                ) : (
                  <div className="card h-full p-5">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Featured projects */}
      {featured.length > 0 && (
        <Section
          title="Featured projects"
          description="A selection of recent work across machine learning, distributed systems and web development."
          action={<ViewAllLink href="/projects">View all {projectCount} projects</ViewAllLink>}
        >
          <ul className="grid gap-5 md:grid-cols-2">
            {featured.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Latest writing */}
      {posts.length > 0 && (
        <Section
          title="Latest writing"
          description="Notes on what I'm building and learning."
          action={<ViewAllLink href="/blog">All posts</ViewAllLink>}
        >
          <PostList posts={posts} />
        </Section>
      )}

      {/* Contact */}
      <section className="border-t border-line py-16 md:py-20">
        <div className="card flex flex-col gap-8 bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink">Get in touch</h2>
            <p className="mt-2 max-w-xl leading-7 text-muted">
              Interested in my work or want to collaborate? The quickest way to reach me is a
              message on LinkedIn.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {site.socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn ${social.icon === "linkedin" ? "btn-primary" : "btn-secondary"}`}
              >
                <SocialGlyph icon={social.icon} className="size-4" />
                {social.label}
              </a>
            ))}
            {site.email && (
              <a href={`mailto:${site.email}`} className="btn btn-secondary">
                Email
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
