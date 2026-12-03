import type { Metadata } from "next";
import { Rss } from "@/components/icons";
import { PageHeader } from "@/components/layout";
import { PostList } from "@/components/post-row";
import { TagLinks } from "@/components/tag-links";
import { collectTags, getPosts } from "@/lib/content";
import { groupByYear } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes by Manuja Ranathunga on software engineering, data, machine learning and more.",
};

export default function BlogPage() {
  const posts = getPosts();
  const tags = collectTags(posts);

  return (
    <>
      <PageHeader title="Blog">
        <p>
          Notes on what I’m building and learning: software engineering, data, machine learning and
          more.
        </p>
        <a href="/feed.xml" className="text-link mt-4 inline-flex items-center gap-1.5 text-sm">
          <Rss className="size-4" />
          <span className="link-line">Subscribe via RSS</span>
        </a>
      </PageHeader>

      <div className="border-t border-line pt-8">
        {posts.length === 0 ? (
          <div className="card border-dashed px-6 py-14 text-center">
            <h2 className="text-lg font-semibold text-ink">No posts yet</h2>
            <p className="mx-auto mt-2 max-w-md text-muted">
              The first post is in the works. Subscribe to the RSS feed to get it as soon as it’s
              published.
            </p>
            <a href="/feed.xml" className="btn btn-secondary mt-6">
              <Rss className="size-4" />
              RSS feed
            </a>
          </div>
        ) : (
          <>
            {tags.length > 1 && <TagLinks tags={tags} />}
            {groupByYear(posts).map(({ year, entries }) => (
              <section key={year} className="mt-10 first:mt-8">
                <h2 className="border-b border-line pb-3 text-sm font-semibold text-subtle">{year}</h2>
                <div className="pt-6">
                  <PostList posts={entries} />
                </div>
              </section>
            ))}
          </>
        )}
      </div>
    </>
  );
}
