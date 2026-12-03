import Image from "next/image";
import type { PostMeta } from "@/lib/content";
import { MEDIA_ROOTS } from "@/lib/media-path";

const IS_DEV = process.env.NODE_ENV !== "production";

/**
 * A post's featured image, cropped to fill its parent box. Posts without a
 * cover get a generated tile with their first topic, so lists stay even.
 */
export function PostThumb({ post, sizes, eager = false }: { post: PostMeta; sizes: string; eager?: boolean }) {
  if (post.coverImage) {
    return (
      <Image
        src={post.coverImage.src}
        alt=""
        fill
        loading={eager ? "eager" : undefined}
        unoptimized={post.coverImage.unoptimized}
        sizes={sizes}
        className="media-zoom object-cover"
      />
    );
  }

  return (
    <div className="cover-fallback flex size-full flex-col justify-between p-4">
      <span className="relative text-[0.7rem] font-semibold tracking-wider text-blue-200 uppercase">
        {post.tags[0] ?? "Notes"}
      </span>
      <span className="relative line-clamp-2 text-sm font-semibold leading-snug text-white">{post.title}</span>
      {IS_DEV && (
        <span className="absolute right-2 bottom-2 rounded bg-black/40 px-1.5 py-0.5 font-mono text-[0.6rem] text-white/80">
          add public/{MEDIA_ROOTS.blog}/{post.slug}/cover.png
        </span>
      )}
    </div>
  );
}
