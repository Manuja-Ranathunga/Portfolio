import Image from "next/image";
import type { MediaItem } from "@/lib/media";
import { MEDIA_ROOT } from "@/lib/media-path";
import { ImageIcon, Play } from "./icons";

const IS_DEV = process.env.NODE_ENV !== "production";

/** A screenshot or video at its natural aspect ratio (capped in height), for the top of a project page. */
export function MediaHero({ item }: { item: MediaItem }) {
  return (
    <figure>
      <div className="flex justify-center overflow-hidden rounded-xl border border-line bg-surface">
        {item.kind === "video" ? (
          <video
            src={item.src}
            poster={item.poster}
            controls
            playsInline
            preload="metadata"
            className="max-h-[75vh] w-full bg-black object-contain"
          >
            <track kind="captions" />
          </video>
        ) : item.width && item.height ? (
          <Image
            src={item.src}
            alt={item.caption}
            width={item.width}
            height={item.height}
            unoptimized={item.unoptimized}
            preload
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="h-auto max-h-[75vh] w-auto max-w-full"
          />
        ) : (
          <div className="relative aspect-video w-full">
            <Image src={item.src} alt={item.caption} fill unoptimized={item.unoptimized} preload sizes="100vw" className="object-contain" />
          </div>
        )}
      </div>
      <figcaption className="mt-3 text-sm text-subtle">{item.caption}</figcaption>
    </figure>
  );
}

/**
 * Cropped preview that fills its parent box, for project cards.
 * Pass `eager` for cards that are on screen when the page loads.
 */
export function MediaThumb({ item, eager = false }: { item: MediaItem; eager?: boolean }) {
  const loading = eager ? "eager" : undefined;
  if (item.kind === "video") {
    return (
      <>
        {item.poster ? (
          <Image src={item.poster} alt="" fill loading={loading} sizes="(min-width: 768px) 540px, 100vw" className="media-zoom object-cover" />
        ) : (
          // Browsers show the frame at 0.1s as a still preview.
          <video src={`${item.src}#t=0.1`} muted playsInline preload="metadata" className="size-full object-cover" />
        )}
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid size-11 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-transform duration-300 ease-out group-hover:scale-110">
            <Play className="ml-0.5 size-4" />
          </span>
        </span>
      </>
    );
  }
  // Very wide images (charts, panoramas) are shown whole rather than cropped.
  const wide = item.width && item.height ? item.width / item.height > 2 : false;
  return (
    <Image
      src={item.src}
      alt=""
      fill
      loading={loading}
      unoptimized={item.unoptimized}
      sizes="(min-width: 768px) 540px, 100vw"
      className={`media-zoom ${wide ? "bg-white object-contain p-2" : "object-cover object-top"}`}
    />
  );
}

/** Everything after the cover, in a two-column grid below the write-up. */
export function MediaGallery({ items }: { items: MediaItem[] }) {
  if (items.length === 0) return null;
  return (
    <section className="mt-14 border-t border-line pt-10">
      <h2 className="text-xl font-semibold tracking-tight text-ink">Gallery</h2>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.src}>
            <figure>
              {item.kind === "video" ? (
                <div className="overflow-hidden rounded-lg border border-line bg-black">
                  <video
                    src={item.src}
                    poster={item.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-[16/10] w-full object-contain"
                  >
                    <track kind="captions" />
                  </video>
                </div>
              ) : (
                <a
                  href={item.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open full size: ${item.caption}`}
                  className="group relative block aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface"
                >
                  <MediaThumb item={item} />
                </a>
              )}
              <figcaption className="mt-2 text-sm text-subtle">{item.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Shown where media will go, until files are added to the project's media folder. */
export function MediaPlaceholder({ slug, compact = false }: { slug: string; compact?: boolean }) {
  if (compact) {
    return (
      <div className="flex size-full flex-col items-center justify-center gap-2 bg-surface text-subtle">
        <ImageIcon className="size-6 opacity-70" />
        <span className="text-xs font-medium">Media coming soon</span>
      </div>
    );
  }
  return (
    <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line bg-surface p-6 text-center sm:aspect-[21/9]">
      <span className="grid size-12 place-items-center rounded-full border border-line bg-bg text-subtle">
        <ImageIcon className="size-5" />
      </span>
      <p className="font-medium text-muted">Screenshots and demo video coming soon</p>
      {IS_DEV && (
        <p className="max-w-md text-xs leading-5 text-subtle">
          Add images or videos to{" "}
          <code className="rounded bg-tag px-1.5 py-0.5 font-mono text-tag-ink">
            public/{MEDIA_ROOT}/{slug}/
          </code>{" "}
          and they’ll appear here. This hint only shows while developing.
        </p>
      )}
    </div>
  );
}
