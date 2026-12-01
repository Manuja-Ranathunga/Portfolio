import type { Metadata } from "next";
import { MarginGrid, PageHeader } from "@/components/layout";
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
      <PageHeader kicker="Blog" title="Notes & writing">
        <p>
          What I’m building and learning, written down. Topics wander: software engineering,
          data, machine learning, and whatever I’m curious about that month.
        </p>
        <p className="mt-3 font-mono text-xs">
          <a href="/feed.xml" className="link">
            Subscribe via RSS
          </a>
        </p>
      </PageHeader>

      {posts.length === 0 ? (
        <section className="border-t border-rule py-14">
          <MarginGrid margin={<p className="section-label">Soon</p>}>
            <p className="max-w-[34rem] text-[1.2rem] leading-[1.55]">
              Nothing published yet. The first post is in the works. Subscribe to the{" "}
              <a href="/feed.xml" className="link">
                RSS feed
              </a>{" "}
              to get it when it lands.
            </p>
          </MarginGrid>
        </section>
      ) : (
        <>
          {tags.length > 1 && (
            <MarginGrid className="pb-10" margin={<p className="section-label">Topics</p>}>
              <TagLinks tags={tags} />
            </MarginGrid>
          )}
          {groupByYear(posts).map(({ year, entries }) => (
            <section key={year} className="border-t border-rule py-10 md:py-14">
              <MarginGrid margin={<h2 className="font-mono text-sm text-muted md:pt-1">{year}</h2>}>
                <PostList posts={entries} />
              </MarginGrid>
            </section>
          ))}
        </>
      )}
    </>
  );
}
