/**
 * File-based content: every .mdx file in content/projects and content/blog
 * becomes a page. Frontmatter is validated so a typo fails loudly with the
 * file name instead of rendering a broken page.
 *
 * Files are read synchronously on purpose. Prerendering captures them into
 * static HTML at build time, and in `next dev` every refresh re-reads them,
 * so edits show up immediately.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { slugify } from "./format";
import { getPostCover, getProjectMedia, type MediaItem } from "./media";

const CONTENT_DIR = path.join(process.cwd(), "content");
const SHOW_DRAFTS = process.env.NODE_ENV !== "production";

/**
 * Cache Components requires generateStaticParams() to return at least one
 * entry. While a collection is empty (e.g. no published posts yet), routes
 * prerender this placeholder, which resolves to a 404. Files starting with
 * "_" are never loaded, so it cannot collide with a real slug.
 */
export const EMPTY_PARAM = "_empty";

/** YAML dates arrive as Date objects, quoted ones as strings: normalise to YYYY-MM-DD. */
const isoDate = z.coerce.date().transform((d) => d.toISOString().slice(0, 10));

const link = z.object({ label: z.string(), href: z.string() });

const projectSchema = z.object({
  title: z.string(),
  summary: z.string(),
  date: isoDate,
  status: z.enum(["ongoing", "completed", "archived"]).default("completed"),
  tags: z.array(z.string()).default([]),
  stack: z.array(z.string()).default([]),
  role: z.string().optional(),
  team: z.string().optional(),
  highlight: z.string().optional(),
  links: z.array(link).default([]),
  /** File name in public/media/projects/<slug>/ to use as the cover. Defaults to the first file. */
  cover: z.string().optional(),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
});

const postSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: isoDate,
  updated: isoDate.optional(),
  tags: z.array(z.string()).default([]),
  /** File name in public/media/blog/<slug>/ to use as the featured image. Defaults to cover.* */
  cover: z.string().optional(),
  draft: z.boolean().default(false),
});

export type Project = z.infer<typeof projectSchema> & {
  slug: string;
  body: string;
  /** Screenshots and videos from public/media/projects/<slug>/, cover first. */
  media: MediaItem[];
};
export type Post = z.infer<typeof postSchema> & {
  slug: string;
  body: string;
  readingTime: number;
  /** Featured image from public/media/blog/<slug>/, if there is one. */
  coverImage?: MediaItem;
};
/** List views only need metadata, not the MDX source. */
export type ProjectMeta = Omit<Project, "body">;
export type PostMeta = Omit<Post, "body">;
export type Tag = { name: string; slug: string; count: number };

function withoutBody<T extends { body: string }>(item: T): Omit<T, "body"> {
  const copy: Partial<T> = { ...item };
  delete copy.body;
  return copy as Omit<T, "body">;
}

function readCollection<T extends object>(folder: string, schema: z.ZodType<T>) {
  const dir = path.join(CONTENT_DIR, folder);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => /\.mdx?$/.test(file) && !file.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      const parsed = schema.safeParse(data);
      if (!parsed.success) {
        throw new Error(
          `Invalid frontmatter in content/${folder}/${file}:\n${z.prettifyError(parsed.error)}`,
        );
      }
      return {
        ...parsed.data,
        slug: file.replace(/\.mdx?$/, ""),
        body: content,
      };
    });
}

const visible = (item: { draft: boolean }) => SHOW_DRAFTS || !item.draft;
const newestFirst = (a: { date: string }, b: { date: string }) => b.date.localeCompare(a.date);

/* ---------- Projects ---------- */

/** Ongoing work first, then newest. */
function loadProjects(): Project[] {
  return readCollection("projects", projectSchema)
    .filter(visible)
    .map((project) => ({ ...project, media: getProjectMedia(project.slug, project.title, project.cover) }))
    .sort((a, b) => {
      if ((a.status === "ongoing") !== (b.status === "ongoing")) {
        return a.status === "ongoing" ? -1 : 1;
      }
      return newestFirst(a, b);
    });
}

export function getProjects(): ProjectMeta[] {
  return loadProjects().map(withoutBody);
}

export function getFeaturedProjects(): ProjectMeta[] {
  return getProjects().filter((p) => p.featured);
}

export function getProject(slug: string): Project | undefined {
  return loadProjects().find((p) => p.slug === slug);
}

/* ---------- Blog ---------- */

function readingTime(text: string) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 230));
}

function loadPosts(): Post[] {
  return readCollection("blog", postSchema)
    .filter(visible)
    .map((post) => ({
      ...post,
      readingTime: readingTime(post.body),
      coverImage: getPostCover(post.slug, post.title, post.cover),
    }))
    .sort(newestFirst);
}

export function getPosts(): PostMeta[] {
  return loadPosts().map(withoutBody);
}

export function getPost(slug: string): Post | undefined {
  return loadPosts().find((p) => p.slug === slug);
}

/* ---------- Tags ---------- */

export function collectTags(items: { tags: string[] }[]): Tag[] {
  const counts = new Map<string, Tag>();
  for (const item of items) {
    for (const name of item.tags) {
      const slug = slugify(name);
      const tag = counts.get(slug) ?? { name, slug, count: 0 };
      tag.count += 1;
      counts.set(slug, tag);
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Neighbouring items in a sorted list, for "previous / next" links. */
export function neighbours<T extends { slug: string }>(items: T[], slug: string) {
  const i = items.findIndex((item) => item.slug === slug);
  return { previous: items[i - 1], next: items[i + 1] };
}
