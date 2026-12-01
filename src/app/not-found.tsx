import Link from "next/link";
import { MarginGrid } from "@/components/layout";

export default function NotFound() {
  return (
    <section className="pt-8 pb-10 md:pt-16">
      <MarginGrid margin={<p className="font-mono text-sm text-muted md:pt-4">404</p>}>
        <h1 className="display-title">This page doesn’t exist</h1>
        <p className="mt-6 max-w-[34rem] text-[1.2rem] leading-[1.55] text-muted">
          The link may be mistyped, or the page may have moved. Try one of these instead:
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          <li>
            <Link href="/" className="btn btn-solid">
              Home
            </Link>
          </li>
          <li>
            <Link href="/projects" className="btn btn-ghost">
              Projects
            </Link>
          </li>
          <li>
            <Link href="/blog" className="btn btn-ghost">
              Blog
            </Link>
          </li>
        </ul>
      </MarginGrid>
    </section>
  );
}
