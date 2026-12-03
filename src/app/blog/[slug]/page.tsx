import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BackLink, PageFallback, PagerLinks } from "@/components/layout";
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
      ...(post.coverImage && { images: [post.coverImage.src] }),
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
    <article className="mx-auto max-w-3xl pt-10 md:pt-14">
      <BackLink href="/blog">All posts</BackLink>

      <header className="hero-in mt-8 border-b border-line pb-8">
        {post.tags.length > 0 && (
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm font-semibold">
            {post.tags.map((tag) => (
              <li key={tag}>
                <Link href={`/blog/tags/${slugify(tag)}`} prefetch className="text-accent hover:text-accent-hover">
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
        )}
        <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-ink md:text-5xl">
          {post.title}
          {post.draft && <span className="draft-badge">Draft</span>}
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted">{post.description}</p>
        <p className="mt-6 text-sm text-subtle">
          <span className="font-medium text-ink">{site.name}</span>
          {" · "}
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {" · "}
          {post.readingTime} min read
          {post.updated && (
            <>
              {" · Updated "}
              <time dateTime={post.updated}>{formatDate(post.updated)}</time>
            </>
          )}
        </p>
      </header>

      {post.coverImage && (
        <div className="mt-10 overflow-hidden rounded-xl border border-line bg-surface">
          <Image
            src={post.coverImage.src}
            alt=""
            width={post.coverImage.width ?? 1600}
            height={post.coverImage.height ?? 900}
            unoptimized={post.coverImage.unoptimized}
            preload
            sizes="(min-width: 768px) 768px, 100vw"
            className="h-auto w-full"
          />
        </div>
      )}

      <div className="pt-10">
        <MDXContent source={post.body} />
      </div>

      <PagerLinks
        label="More posts"
        previous={older && { href: `/blog/${older.slug}`, title: older.title, caption: "Older post" }}
        next={newer && { href: `/blog/${newer.slug}`, title: newer.title, caption: "Newer post" }}
      />
    </article>
  );
}
