import { cacheLife } from "next/cache";
import { site } from "@/config/site";

/** Captured at build time; the footer year updates whenever the site is redeployed. */
async function BuildYear() {
  "use cache";
  cacheLife("max");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="container-page mt-10 md:mt-16">
      <div className="flex flex-col gap-4 border-t border-rule py-8 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © <BuildYear /> {site.name}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {site.socials.map((social) => (
            <li key={social.href}>
              <a href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                {social.label}
              </a>
            </li>
          ))}
          <li>
            <a href="/feed.xml" className="hover:text-ink">
              RSS
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
