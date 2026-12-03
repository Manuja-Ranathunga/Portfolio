import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import portrait from "@/assets/portrait.jpg";
import { ArrowUpRight, Award, Download, SocialGlyph } from "@/components/icons";
import { Section } from "@/components/layout";
import { profile, type Entry } from "@/config/profile";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}: education, experience, recognition, publications and skills.`,
};

function EntryTitle({ entry }: { entry: Entry }) {
  return entry.href ? (
    <Link href={entry.href} prefetch className="hover:text-accent">
      {entry.title}
    </Link>
  ) : (
    <>{entry.title}</>
  );
}

/** Vertical timeline, for experience and education. */
function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol className="relative ml-1.5 border-l border-line">
      {entries.map((entry) => (
        <li key={`${entry.title}-${entry.period}`} className="reveal relative pb-10 pl-8 last:pb-0">
          <span
            className="absolute top-1.5 -left-[5px] size-2.5 rounded-full bg-accent ring-4 ring-bg"
            aria-hidden
          />
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <h3 className="font-semibold text-ink">
              <EntryTitle entry={entry} />
            </h3>
            {entry.period && <p className="shrink-0 text-sm text-subtle">{entry.period}</p>}
          </div>
          {entry.org && <p className="mt-0.5 text-muted">{entry.org}</p>}
          {entry.detail && <p className="mt-2 text-sm leading-6 text-muted">{entry.detail}</p>}
        </li>
      ))}
    </ol>
  );
}

/** Compact rows, for awards, activities and certifications. */
function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ul className="card reveal divide-y divide-line">
      {entries.map((entry) => (
        <li
          key={`${entry.title}-${entry.period}`}
          className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
        >
          <div>
            <p className="font-medium text-ink">
              <EntryTitle entry={entry} />
            </p>
            {entry.org && <p className="mt-0.5 text-sm text-muted">{entry.org}</p>}
            {entry.detail && <p className="mt-1 text-sm text-muted">{entry.detail}</p>}
          </div>
          {entry.period && <p className="shrink-0 text-sm text-subtle">{entry.period}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Bolds your own name in an author list. */
function Authors({ authors }: { authors: string }) {
  const me = "M. Ranathunga";
  const [before, after] = authors.split(me);
  if (after === undefined) return <>{authors}</>;
  return (
    <>
      {before}
      <strong className="font-semibold text-ink">{me}</strong>
      {after}
    </>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className="grid items-start gap-10 pt-12 pb-16 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16 md:pt-20 md:pb-20">
        <div>
          <h1 className="hero-in text-4xl font-bold tracking-[-0.03em] text-ink md:text-5xl">About me</h1>
          <div className="hero-in mt-6 max-w-2xl space-y-5 text-lg leading-8 text-muted" style={{ "--d": "90ms" } as CSSProperties}>
            {profile.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={site.cv} className="btn btn-primary" download>
              <Download className="icon-down size-4" />
              Download CV
            </a>
            {site.socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <SocialGlyph icon={social.icon} className="size-4" />
                {social.label}
              </a>
            ))}
          </div>
        </div>
        <Image
          src={portrait}
          alt={`Portrait of ${site.name}`}
          placeholder="blur"
          preload
          sizes="(min-width: 768px) 288px, 192px"
          className="hero-in aspect-[4/5] w-48 rounded-2xl border border-line object-cover object-[50%_25%] shadow-xl shadow-slate-900/10 md:w-72"
          style={{ "--d": "150ms" } as CSSProperties}
        />
      </section>

      {profile.experience.length > 0 && (
        <Section title="Experience">
          <Timeline entries={profile.experience} />
        </Section>
      )}

      {profile.education.length > 0 && (
        <Section title="Education">
          <Timeline entries={profile.education} />
        </Section>
      )}

      {profile.skills.length > 0 && (
        <Section title="Skills" description="Languages, frameworks and tools I work with.">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profile.skills.map((group) => (
              <li key={group.group} className="card reveal p-5">
                <h3 className="text-sm font-semibold text-ink">{group.group}</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {profile.publications.length > 0 && (
        <Section title="Publications">
          <ul className="space-y-4">
            {profile.publications.map((pub) => (
              <li key={pub.title} className="card reveal p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="text-subtle">
                    {pub.venue} · {pub.year}
                  </span>
                  {pub.note && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-tag px-2 py-0.5 text-tag-ink">
                      <Award className="size-3.5 text-amber-600 dark:text-amber-400" />
                      {pub.note}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-lg font-semibold leading-snug text-ink">{pub.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  <Authors authors={pub.authors} />
                </p>
                {pub.links.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {pub.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary group h-9 px-3.5"
                      >
                        {link.label}
                        <ArrowUpRight className="size-3.5 text-subtle transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {profile.recognition.length > 0 && (
        <Section title="Awards & recognition">
          <EntryList entries={profile.recognition} />
        </Section>
      )}

      {(profile.activities.length > 0 || profile.certifications.length > 0) && (
        <Section title="Activities & certifications">
          <div className="grid gap-8 lg:grid-cols-2">
            {profile.certifications.length > 0 && (
              <div>
                <h3 className="mb-3 text-sm font-semibold text-subtle">Certifications</h3>
                <EntryList entries={profile.certifications} />
              </div>
            )}
            {profile.activities.length > 0 && (
              <div>
                <h3 className="mb-3 text-sm font-semibold text-subtle">Activities</h3>
                <EntryList entries={profile.activities} />
              </div>
            )}
          </div>
        </Section>
      )}
    </>
  );
}
