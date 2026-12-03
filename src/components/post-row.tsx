import Link from "next/link";
import type { PostMeta } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { PostThumb } from "./post-cover";

function PostMetaLine({ post }: { post: PostMeta }) {
  return (
    <p className="text-sm text-subtle">
      <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime} min read
    </p>
  );
}

/** A post in a list: thumbnail on the left, text on the right (stacked on mobile). */
export function PostRow({ post, eager = false }: { post: PostMeta; eager?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      prefetch
      className="group grid gap-5 py-7 sm:grid-cols-[15rem_minmax(0,1fr)] sm:items-center sm:gap-8"
    >
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-line bg-surface">
        <PostThumb post={post} eager={eager} sizes="(min-width: 640px) 240px, 100vw" />
      </div>
      <div>
        <PostMetaLine post={post} />
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
          {post.title}
          {post.draft && <span className="draft-badge">Draft</span>}
        </h3>
        <p className="mt-2 leading-7 text-muted">{post.description}</p>
        {post.tags.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Topics">
            {post.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}

export function PostList({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="-my-7 divide-y divide-line">
      {posts.map((post, index) => (
        <li key={post.slug} className="reveal">
          <PostRow post={post} eager={index === 0} />
        </li>
      ))}
    </ul>
  );
}

/** A post as a card with the thumbnail on top, for grids like the home page. */
export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/blog/${post.slug}`} prefetch className="card card-link group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-surface">
        <PostThumb post={post} sizes="(min-width: 768px) 360px, 100vw" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <PostMetaLine post={post} />
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-accent">
          {post.title}
          {post.draft && <span className="draft-badge">Draft</span>}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{post.description}</p>
      </div>
    </Link>
  );
}
