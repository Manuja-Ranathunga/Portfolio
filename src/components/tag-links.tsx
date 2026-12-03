import Link from "next/link";
import type { Tag } from "@/lib/content";

export function TagLinks({ tags, active }: { tags: Tag[]; active?: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Topics">
      {tags.map((tag) => (
        <li key={tag.slug}>
          <Link
            href={`/blog/tags/${tag.slug}`}
            prefetch
            aria-current={tag.slug === active ? "page" : undefined}
            className="chip"
          >
            {tag.name}
            <span className="opacity-60">{tag.count}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
