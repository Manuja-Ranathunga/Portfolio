import { cacheLife } from "next/cache";
import { site } from "@/config/site";
import { Rss, SocialGlyph } from "./icons";

/** Captured at build time; the footer year updates whenever the site is redeployed. */
async function BuildYear() {
  "use cache";
  cacheLife("max");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-ink">{site.name}</p>
          <p className="mt-1 text-sm text-subtle">
            © <BuildYear /> · {site.role}, {site.affiliation}
          </p>
        </div>
        <ul className="flex items-center gap-2">
          {site.socials.map((social) => (
            <li key={social.href}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="icon-btn bg-bg"
              >
                <SocialGlyph icon={social.icon} className="size-[1.05rem]" />
              </a>
            </li>
          ))}
          <li>
            <a href="/feed.xml" aria-label="RSS feed" title="RSS feed" className="icon-btn bg-bg">
              <Rss className="size-[1.1rem]" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
