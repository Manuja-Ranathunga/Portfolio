import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/portrait.jpg";
import { ArrowDown, ArrowRight, ArrowUpRight } from "@/components/icons";
import { Section } from "@/components/layout";
import { PostList } from "@/components/post-row";
import { ProjectRow } from "@/components/project-row";
import { site } from "@/config/site";
import { getFeaturedProjects, getPosts, getProjects } from "@/lib/content";
import { formatMonth } from "@/lib/format";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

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
      <section className="pt-10 pb-16 md:pt-20 md:pb-24">
        <p className="rise font-mono text-xs text-muted" style={delay(0)}>
          Computer Science &amp; Engineering · {site.affiliation}
        </p>

        <h1 className="hero-title mt-6 font-serif text-[clamp(3.1rem,10vw,7.25rem)] leading-[1] tracking-[-0.035em]">
          <span className="rise inline-block" style={delay(80)}>
            Hi, I’m
          </span>{" "}
          <span className="portrait-chip rise" style={delay(260)} aria-hidden>
            <Image
              src={portrait}
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 170px, 90px"
              className="object-cover object-[50%_22%]"
            />
          </span>{" "}
          <span className="rise inline-block text-tea italic" style={delay(180)}>
            Manuja.
          </span>
        </h1>

        <div className="mt-10 max-w-[36rem] md:mt-14 md:ml-[13rem]">
          <p className="rise text-[1.3rem] leading-[1.5] md:text-[1.45rem]" style={delay(380)}>
            I study computer science and like building things end to end: web backends,
            event-driven systems, data pipelines, and the machine learning models that sit on
            top of them. This is where I keep my projects and write about what I’m learning.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={delay(480)}>
            <Link href="/projects" className="btn btn-solid">
              Browse projects
              <ArrowRight className="size-3.5" />
            </Link>
            <a href={site.cv} className="btn btn-ghost" download>
              Download CV
              <ArrowDown className="size-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Now */}
      <Section label="Now">
        <dl className="divide-y divide-rule">
          {site.now.map((item) => (
            <div key={item.label} className="grid gap-x-6 gap-y-1 py-4 first:pt-0 sm:grid-cols-[7rem_minmax(0,1fr)]">
              <dt className="font-mono text-xs text-tea sm:pt-1.5">{item.label}</dt>
              <dd className="leading-[1.55]">
                {item.href ? (
                  <Link href={item.href} prefetch className="decoration-rule underline-offset-[0.2em] hover:text-tea hover:underline">
                    {item.text}
                  </Link>
                ) : (
                  item.text
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 font-mono text-xs text-muted">Updated {formatMonth(site.nowUpdated)}</p>
      </Section>

      {/* Selected work */}
      {featured.length > 0 && (
        <Section label="Selected work">
          <ul className="-mt-7 divide-y divide-rule">
            {featured.map((project) => (
              <li key={project.slug}>
                <ProjectRow project={project} />
              </li>
            ))}
          </ul>
          <Link href="/projects" className="link mt-4 inline-flex items-center gap-2 font-mono text-sm">
            All {projectCount} projects
            <ArrowRight className="size-3.5" />
          </Link>
        </Section>
      )}

      {/* Writing */}
      {posts.length > 0 && (
        <Section label="Writing">
          <PostList posts={posts} showYear />
          <Link href="/blog" className="link mt-4 inline-flex items-center gap-2 font-mono text-sm">
            All posts
            <ArrowRight className="size-3.5" />
          </Link>
        </Section>
      )}

      {/* Contact */}
      <Section label="Say hello">
        <p className="max-w-[34rem] text-[1.3rem] leading-[1.5]">
          The quickest way to reach me is a message on LinkedIn. My code lives on GitHub, and my CV
          is a click away.
        </p>
        <ul className="mt-7 flex flex-wrap gap-3">
          {site.socials.map((social) => (
            <li key={social.href}>
              <a href={social.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                {social.label}
                <ArrowUpRight className="size-3.5" />
              </a>
            </li>
          ))}
          {site.email && (
            <li>
              <a href={`mailto:${site.email}`} className="btn btn-ghost">
                Email
                <ArrowUpRight className="size-3.5" />
              </a>
            </li>
          )}
          <li>
            <a href={site.cv} className="btn btn-ghost" download>
              CV
              <ArrowDown className="size-3.5" />
            </a>
          </li>
        </ul>
      </Section>
    </>
  );
}
