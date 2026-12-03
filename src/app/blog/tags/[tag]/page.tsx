import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BackLink, PageFallback, PageHeader } from "@/components/layout";
import { PostList } from "@/components/post-row";
import { TagLinks } from "@/components/tag-links";
import { EMPTY_PARAM, collectTags, getPosts } from "@/lib/content";
import { slugify } from "@/lib/format";

export function generateStaticParams() {
  const tags = collectTags(getPosts());
  return tags.length ? tags.map(({ slug }) => ({ tag: slug })) : [{ tag: EMPTY_PARAM }];
}

function findTag(slug: string) {
  return collectTags(getPosts()).find((tag) => tag.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/blog/tags/[tag]">): Promise<Metadata> {
  const tag = findTag((await params).tag);
  if (!tag) return {};
  return { title: `Posts about ${tag.name}`, description: `Blog posts tagged ${tag.name}.` };
}

type Params = PageProps<"/blog/tags/[tag]">["params"];

/** Static shell + URL-dependent content in <Suspense>; see projects/[slug]/page.tsx. */
export default function TagPage({ params }: PageProps<"/blog/tags/[tag]">) {
  return (
    <Suspense fallback={<PageFallback />}>
      <TagListing params={params} />
    </Suspense>
  );
}

async function TagListing({ params }: { params: Params }) {
  const tag = findTag((await params).tag);
  if (!tag) notFound();

  const posts = getPosts().filter((post) => post.tags.some((t) => slugify(t) === tag.slug));
  const allTags = collectTags(getPosts());

  return (
    <>
      <div className="pt-10 md:pt-14">
        <BackLink href="/blog">All posts</BackLink>
      </div>
      <PageHeader eyebrow="Topic" title={tag.name}>
        <p>
          {posts.length} {posts.length === 1 ? "post" : "posts"} on this topic.
        </p>
      </PageHeader>

      <div className="border-t border-line pt-8">
        {allTags.length > 1 && <TagLinks tags={allTags} active={tag.slug} />}
        <div className="mt-10">
          <PostList posts={posts} />
        </div>
      </div>
    </>
  );
}
