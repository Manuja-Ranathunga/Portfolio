/**
 * Project screenshots and demo videos, discovered from the file system.
 *
 * Drop files into  public/media/projects/<project-slug>/  and they appear on
 * that project's page automatically, with no code or frontmatter changes:
 *
 * - Order:   files are sorted by name, so prefix them: 01-dashboard.png, 02-demo.mp4
 * - Cover:   the first file is the cover (card thumbnail + top of the page),
 *            unless the project's frontmatter sets `cover: some-file.png`
 * - Caption: taken from the file name: "02-admin_dashboard.png" -> "Admin dashboard"
 * - Video poster (optional): demo.mp4 + demo.poster.jpg
 */
import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import { MEDIA_ROOT } from "./media-path";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const IMAGE = /\.(png|jpe?g|webp|avif|gif|svg)$/i;
const VIDEO = /\.(mp4|webm|mov|m4v)$/i;
const POSTER = /\.poster\.(png|jpe?g|webp|avif)$/i;

export type MediaItem = {
  kind: "image" | "video";
  src: string;
  caption: string;
  width?: number;
  height?: number;
  poster?: string;
  /** SVGs and GIFs are served as-is rather than resized. */
  unoptimized?: boolean;
};

/** "02-admin_dashboard.png" -> "Admin dashboard" */
function captionFrom(file: string) {
  const words = file
    .replace(/\.[^.]+$/, "")
    .replace(/^\d+[\s._-]*/, "")
    .replace(/[_-]+/g, " ")
    .trim();
  return words ? words[0].toUpperCase() + words.slice(1) : "";
}

/** Image dimensions, cached per file version so large images aren't re-read on every render. */
const sizeCache = new Map<string, { width?: number; height?: number }>();

function dimensions(filePath: string) {
  const stat = fs.statSync(filePath);
  const key = `${filePath}:${stat.mtimeMs}:${stat.size}`;
  let size = sizeCache.get(key);
  if (!size) {
    try {
      const { width, height } = imageSize(fs.readFileSync(filePath));
      size = { width, height };
    } catch {
      size = {};
    }
    sizeCache.set(key, size);
  }
  return size;
}

const url = (slug: string, file: string) => `/${MEDIA_ROOT}/${slug}/${encodeURIComponent(file)}`;

export function getProjectMedia(slug: string, title: string, cover?: string): MediaItem[] {
  const dir = path.join(PUBLIC_DIR, MEDIA_ROOT, slug);
  if (!fs.existsSync(dir)) return [];

  const all = fs.readdirSync(dir).filter((file) => !file.startsWith(".") && !file.startsWith("_"));
  const files = all
    .filter((file) => (IMAGE.test(file) || VIDEO.test(file)) && !POSTER.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));

  if (cover) {
    const i = files.indexOf(cover);
    if (i > 0) files.unshift(...files.splice(i, 1));
    if (i === -1) console.warn(`[media] cover "${cover}" not found in public/${MEDIA_ROOT}/${slug}/`);
  }

  return files.map((file): MediaItem => {
    if (VIDEO.test(file)) {
      const base = file.replace(VIDEO, "");
      const poster = all.find((f) => POSTER.test(f) && f.replace(POSTER, "") === base);
      return {
        kind: "video",
        src: url(slug, file),
        caption: captionFrom(file) || `${title} demo`,
        poster: poster && url(slug, poster),
      };
    }
    return {
      kind: "image",
      src: url(slug, file),
      caption: captionFrom(file) || `${title} screenshot`,
      ...dimensions(path.join(dir, file)),
      unoptimized: /\.(svg|gif)$/i.test(file),
    };
  });
}
