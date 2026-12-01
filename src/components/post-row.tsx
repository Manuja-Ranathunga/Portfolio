import Link from "next/link";
import type { PostMeta } from "@/lib/content";
import { formatDate, formatShort } from "@/lib/format";

export function PostRow({ post, showYear = false }: { post: PostMeta; showYear?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      prefetch
      className="group grid gap-x-6 gap-y-1 py-6 sm:grid-cols-[7rem_minmax(0,1fr)]"
    >
      <time dateTime={post.date} className="font-mono text-xs text-muted sm:pt-2">
        {showYear ? formatDate(post.date) : formatShort(post.date)}
      </time>
      <div>
        <h3 className="font-serif text-[1.4rem] leading-[1.25] tracking-[-0.01em] transition-colors group-hover:text-tea">
          {post.title}
          {post.draft && <span className="draft-badge">Draft</span>}
        </h3>
        <p className="mt-1.5 leading-[1.55] text-muted">{post.description}</p>
        <p className="mt-2 font-mono text-xs text-muted">
          {post.readingTime} min read
          {post.tags.length > 0 && <> · {post.tags.join(", ")}</>}
        </p>
      </div>
    </Link>
  );
}

export function PostList({ posts, showYear }: { posts: PostMeta[]; showYear?: boolean }) {
  return (
    <ul className="-mt-6 divide-y divide-rule">
      {posts.map((post) => (
        <li key={post.slug}>
          <PostRow post={post} showYear={showYear} />
        </li>
      ))}
    </ul>
  );
}
