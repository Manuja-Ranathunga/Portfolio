import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl py-24 text-center md:py-32">
      <p className="text-sm font-semibold text-accent">404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink md:text-5xl">Page not found</h1>
      <p className="mt-5 text-lg leading-8 text-muted">
        The link may be mistyped, or the page may have moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Go home
        </Link>
        <Link href="/projects" className="btn btn-secondary">
          Projects
        </Link>
        <Link href="/blog" className="btn btn-secondary">
          Blog
        </Link>
      </div>
    </section>
  );
}
