import Link from "next/link";
import { site } from "@/config/site";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="container-page flex items-center justify-between gap-6 py-6 md:py-8">
      <Link href="/" className="font-serif text-[1.15rem] tracking-[-0.01em] transition-colors hover:text-tea">
        <span className="sm:hidden">{site.shortName}</span>
        <span className="hidden sm:inline">{site.name}</span>
      </Link>
      <nav aria-label="Main" className="flex items-center gap-3 sm:gap-5">
        <NavLinks items={site.nav} />
        <ThemeToggle />
      </nav>
    </header>
  );
}
