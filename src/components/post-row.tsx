import Link from "next/link";
import type { PostMeta } from "@/lib/content";
import { formatDate } from "@/lib/format";

export function PostRow({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      prefetch
      className="group grid gap-x-8 gap-y-1.5 py-6 sm:grid-cols-[9rem_minmax(0,1fr)]"
    >
      <time dateTime={post.date} className="text-sm text-subtle sm:pt-0.5">
        {formatDate(post.date)}
      </time>
      <div>
        <h3 className="text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
          {post.title}
          {post.draft && <span className="draft-badge">Draft</span>}
        </h3>
        <p className="mt-1.5 leading-7 text-muted">{post.description}</p>
        <p className="mt-2 text-xs font-medium text-subtle">
          {post.readingTime} min read
          {post.tags.length > 0 && <> · {post.tags.join(", ")}</>}
        </p>
      </div>
    </Link>
  );
}

export function PostList({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="-my-6 divide-y divide-line">
      {posts.map((post) => (
        <li key={post.slug}>
          <PostRow post={post} />
        </li>
      ))}
    </ul>
  );
}
