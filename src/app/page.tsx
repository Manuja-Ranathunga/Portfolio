import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/portrait.jpg";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  CodeIcon,
  Download,
  GraduationCap,
  Mountain,
  SocialGlyph,
} from "@/components/icons";
import { Section, ViewAllLink } from "@/components/layout";
import { PostCard } from "@/components/post-row";
import { ProjectCard } from "@/components/project-card";
import { site, type NowIcon } from "@/config/site";
import { getFeaturedProjects, getPosts, getProjects } from "@/lib/content";
import { formatMonth } from "@/lib/format";

const nowIcons: Record<NowIcon, typeof Award> = {
  work: Briefcase,
  study: GraduationCap,
  build: CodeIcon,
  award: Award,
  outdoors: Mountain,
};

/** Stagger for the hero's entrance animation. */
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function HomePage() {
  const featured = getFeaturedProjects();
  const projectCount = getProjects().length;
  const posts = getPosts().slice(0, 3);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: site.work?.title ?? site.role,
    ...(site.work && { worksFor: { "@type": "Organization", name: site.work.legalName } }),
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
      <section className="grid items-center gap-12 py-14 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16 md:py-24">
        <div className="order-2 md:order-1">
          <h1
            className="hero-in text-4xl font-bold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[4rem] lg:leading-[1.05]"
            style={delay(0)}
          >
            {site.name}
          </h1>
          <div className="hero-in mt-4" style={delay(80)}>
            <p className="text-lg font-medium text-ink/85 sm:text-xl">
              {site.work ? `${site.work.title} at ${site.work.company}` : site.hero.subtitle}
            </p>
            {site.work && <p className="mt-1.5 text-base text-subtle">{site.hero.subtitle}</p>}
          </div>
          <p
            className="hero-in mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
            style={delay(160)}
          >
            {site.hero.intro}
          </p>

          {site.hero.focus.length > 0 && (
            <ul className="hero-in mt-6 flex flex-wrap gap-2" style={delay(220)} aria-label="Areas of work">
              {site.hero.focus.map((area) => (
                <li key={area} className="focus-chip">
                  {area}
                </li>
              ))}
            </ul>
          )}

          <div className="hero-in mt-8 flex flex-wrap items-center gap-3" style={delay(280)}>
            <Link href="/projects" className="btn btn-primary">
              View projects
              <ArrowRight className="icon-forward size-4" />
            </Link>
            <a href={site.cv} className="btn btn-secondary" download>
              <Download className="icon-down size-4" />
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
                className="icon-btn bg-bg"
              >
                <SocialGlyph icon={social.icon} className="size-[1.15rem]" />
              </a>
            ))}
          </div>
        </div>

        <div className="hero-in order-1 md:order-2" style={delay(120)}>
          <div className="group/photo relative w-40 md:w-[17.5rem] lg:w-80">
            <div
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-2 border-slate-300/80 md:translate-x-4 md:translate-y-4 dark:border-slate-600/60"
              aria-hidden
            />
            <Image
              src={portrait}
              alt={`Portrait of ${site.name}`}
              preload
              placeholder="blur"
              sizes="(min-width: 1024px) 320px, (min-width: 768px) 280px, 160px"
              className="relative aspect-[4/5] w-full rounded-2xl border border-line object-cover object-[50%_25%] shadow-2xl shadow-slate-900/15 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/photo:-translate-x-1 group-hover/photo:-translate-y-1"
            />
          </div>
        </div>
      </section>

      {/* Currently */}
      <Section
        eyebrow="Now"
        title="Currently"
        description={`What I'm focused on right now. Updated ${formatMonth(site.nowUpdated)}.`}
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.now.map((item) => {
            const Icon = nowIcons[item.icon];
            const body = (
              <>
                <span
                  className="icon-tile transition-transform duration-300 ease-out group-hover:scale-110"
                  data-tone={item.icon}
                >
                  <Icon className="size-[1.15rem]" />
                </span>
                {item.href && (
                  <ArrowUpRight
                    className="absolute top-5 right-5 size-4 text-subtle transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden
                  />
                )}
                <p className="mt-4 text-xs font-semibold tracking-wider text-subtle uppercase">{item.label}</p>
                <p className="mt-1.5 text-sm leading-6 text-ink">{item.text}</p>
              </>
            );
            return (
              <li key={item.label} className="reveal">
                {item.href ? (
                  <Link href={item.href} prefetch className="card card-link group relative block h-full p-5">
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
          eyebrow="Portfolio"
          title="Featured projects"
          description="Selected work across machine learning, distributed systems and web development."
          action={<ViewAllLink href="/projects">View all {projectCount} projects</ViewAllLink>}
        >
          <ul className="grid gap-5 md:grid-cols-2">
            {featured.map((project) => (
              <li key={project.slug} className="reveal">
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Latest writing */}
      {posts.length > 0 && (
        <Section
          eyebrow="Blog"
          title="Latest writing"
          description="Notes on what I'm building and learning."
          action={<ViewAllLink href="/blog">All posts</ViewAllLink>}
        >
          <ul className="grid gap-5 md:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug} className="reveal">
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Contact */}
      <section className="border-t border-line py-16 md:py-20">
        <div className="cta-panel reveal flex flex-col gap-8 p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="relative">
            <p className="text-sm font-semibold text-slate-400">Contact</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">Get in touch</h2>
            <p className="mt-3 max-w-xl leading-7 text-slate-300">
              Interested in my work or want to collaborate? The quickest way to reach me is a
              message on LinkedIn.
            </p>
          </div>
          <div className="relative flex flex-wrap gap-3">
            {site.socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn ${social.icon === "linkedin" ? "btn-light" : "btn-ghost-light"}`}
              >
                <SocialGlyph icon={social.icon} className="size-4" />
                {social.label}
              </a>
            ))}
            {site.email && (
              <a href={`mailto:${site.email}`} className="btn btn-ghost-light">
                Email
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
