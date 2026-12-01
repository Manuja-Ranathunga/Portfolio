import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/portrait.jpg";
import { ArrowDown, ArrowUpRight } from "@/components/icons";
import { MarginGrid, Section } from "@/components/layout";
import { profile, type Entry } from "@/config/profile";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}: education, recognition, publications and the tools I work with.`,
};

function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ul className="-mt-4 divide-y divide-rule">
      {entries.map((entry) => (
        <li key={`${entry.title}-${entry.period}`} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="text-[1.15rem] leading-[1.35]">
              {entry.href ? (
                <Link href={entry.href} prefetch className="transition-colors hover:text-tea">
                  {entry.title}
                </Link>
              ) : (
                entry.title
              )}
            </p>
            {entry.org && <p className="text-muted">{entry.org}</p>}
            {entry.detail && <p className="mt-1 text-base text-muted">{entry.detail}</p>}
          </div>
          {entry.period && (
            <p className="order-first font-mono text-xs text-muted sm:order-none sm:pt-1.5">{entry.period}</p>
          )}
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
      <strong className="font-medium text-ink">{me}</strong>
      {after}
    </>
  );
}

export default function AboutPage() {
  return (
    <>
      <header className="pt-8 pb-14 md:pt-16 md:pb-20">
        <MarginGrid
          margin={
            <Image
              src={portrait}
              alt={`Portrait of ${site.name}`}
              placeholder="blur"
              sizes="(min-width: 768px) 160px, 128px"
              className="w-32 rotate-[-2deg] rounded-2xl border border-rule md:w-40"
              priority
            />
          }
        >
          <p className="section-label">About</p>
          <h1 className="display-title mt-2">A little about me</h1>
          <div className="mt-8 max-w-[38rem] space-y-5 text-[1.2rem] leading-[1.6]">
            {profile.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.cv} className="btn btn-solid" download>
              Download CV
              <ArrowDown className="size-3.5" />
            </a>
            {site.socials.map((social) => (
              <a key={social.href} href={social.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                {social.label}
                <ArrowUpRight className="size-3.5" />
              </a>
            ))}
          </div>
        </MarginGrid>
      </header>

      {profile.experience.length > 0 && (
        <Section label="Experience">
          <EntryList entries={profile.experience} />
        </Section>
      )}

      {profile.education.length > 0 && (
        <Section label="Education">
          <EntryList entries={profile.education} />
        </Section>
      )}

      {profile.recognition.length > 0 && (
        <Section label="Recognition">
          <EntryList entries={profile.recognition} />
        </Section>
      )}

      {profile.publications.length > 0 && (
        <Section label="Publications">
          <ul className="space-y-8">
            {profile.publications.map((pub) => (
              <li key={pub.title}>
                <p className="text-[1.2rem] leading-[1.4]">“{pub.title}”</p>
                <p className="mt-2 text-base leading-[1.55] text-muted">
                  <Authors authors={pub.authors} />
                </p>
                <p className="mt-2 font-mono text-xs text-muted">
                  {pub.venue}, {pub.year}
                  {pub.note && <span className="text-tea"> · {pub.note}</span>}
                </p>
                {pub.links.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-x-5 font-mono text-xs">
                    {pub.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                          {link.label}
                          <ArrowUpRight className="size-3" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {profile.skills.length > 0 && (
        <Section label="Toolbox">
          <dl className="-mt-4 divide-y divide-rule">
            {profile.skills.map((group) => (
              <div key={group.group} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <dt className="font-mono text-xs text-muted sm:pt-1.5">{group.group}</dt>
                <dd className="leading-[1.55]">{group.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {profile.activities.length > 0 && (
        <Section label="Activities">
          <EntryList entries={profile.activities} />
        </Section>
      )}

      {profile.certifications.length > 0 && (
        <Section label="Certifications">
          <EntryList entries={profile.certifications} />
        </Section>
      )}
    </>
  );
}
