import Link from "next/link";
import { site } from "@/config/site";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-40 bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="text-[0.95rem] font-semibold tracking-tight text-ink transition-colors hover:text-accent">
          <span className="sm:hidden">{site.shortName}</span>
          <span className="hidden sm:inline">{site.name}</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          <NavLinks items={site.nav} />
          <span className="mx-1 h-5 w-px bg-line" aria-hidden />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
