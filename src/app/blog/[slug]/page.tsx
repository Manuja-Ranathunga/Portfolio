import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { MarginGrid, PageFallback } from "@/components/layout";
import { MDXContent } from "@/components/mdx-content";
import { site } from "@/config/site";
import { EMPTY_PARAM, getPost, getPosts, neighbours } from "@/lib/content";
import { formatDate, slugify } from "@/lib/format";

export function generateStaticParams() {
  const posts = getPosts();
  return posts.length ? posts.map(({ slug }) => ({ slug })) : [{ slug: EMPTY_PARAM }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [site.name],
      tags: post.tags,
    },
  };
}

type Params = PageProps<"/blog/[slug]">["params"];

/** Static shell + URL-dependent content in <Suspense>; see projects/[slug]/page.tsx. */
export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PostArticle params={params} />
    </Suspense>
  );
}

async function PostArticle({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // Posts are sorted newest first, so the list's "next" item is the older post.
  const { previous: newer, next: older } = neighbours(getPosts(), slug);

  return (
    <article>
      <header className="pt-6 pb-12 md:pt-10 md:pb-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-3.5" />
          All posts
        </Link>

        <MarginGrid
          className="mt-10 md:mt-14"
          margin={
            <p className="font-mono text-xs leading-[1.8] text-muted md:pt-4">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <br />
              {post.readingTime} min read
            </p>
          }
        >
          <h1 className="display-title">
            {post.title}
            {post.draft && <span className="draft-badge">Draft</span>}
          </h1>
          <p className="mt-6 max-w-[38rem] text-[1.3rem] leading-[1.5] text-muted">{post.description}</p>
        </MarginGrid>
      </header>

      <div className="border-t border-rule pt-10 md:pt-14">
        <MarginGrid
          margin={
            <div className="space-y-5 font-mono text-xs">
              {post.updated && (
                <p className="text-muted">
                  Updated
                  <br />
                  <time dateTime={post.updated} className="text-ink">
                    {formatDate(post.updated)}
                  </time>
                </p>
              )}
              {post.tags.length > 0 && (
                <div>
                  <p className="text-muted">Filed under</p>
                  <ul className="mt-1 flex flex-wrap gap-x-3 md:block">
                    {post.tags.map((tag) => (
                      <li key={tag}>
                        <Link href={`/blog/tags/${slugify(tag)}`} prefetch className="link">
                          {tag}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          }
        >
          <div className="max-w-[42rem]">
            <MDXContent source={post.body} />
          </div>
        </MarginGrid>
      </div>

      {(newer || older) && (
        <nav aria-label="More posts" className="mt-20 grid gap-6 border-t border-rule pt-8 sm:grid-cols-2 md:mt-28">
          {older ? (
            <Link href={`/blog/${older.slug}`} prefetch className="group">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                <ArrowLeft className="size-3.5" /> Older
              </span>
              <span className="mt-2 block font-serif text-[1.35rem] leading-tight transition-colors group-hover:text-tea">
                {older.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link href={`/blog/${newer.slug}`} prefetch className="group sm:text-right">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                Newer <ArrowRight className="size-3.5" />
              </span>
              <span className="mt-2 block font-serif text-[1.35rem] leading-tight transition-colors group-hover:text-tea">
                {newer.title}
              </span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
