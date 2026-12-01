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
            className="inline-flex items-center gap-2 rounded-full border border-rule px-3.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-ink hover:text-ink aria-[current=page]:border-ink aria-[current=page]:bg-ink aria-[current=page]:text-paper"
          >
            {tag.name}
            <span className="opacity-60">{tag.count}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
