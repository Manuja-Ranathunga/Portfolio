import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { collectTags, getPosts, getProjects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();
  const posts = getPosts();

  return [
    { url: url("/"), priority: 1 },
    { url: url("/projects"), priority: 0.9 },
    { url: url("/blog"), priority: 0.8 },
    { url: url("/about"), priority: 0.7 },
    ...getProjects().map((project) => ({
      url: url(`/projects/${project.slug}`),
      lastModified: project.date,
      priority: 0.7,
    })),
    ...posts.map((post) => ({
      url: url(`/blog/${post.slug}`),
      lastModified: post.updated ?? post.date,
      priority: 0.6,
    })),
    ...collectTags(posts).map((tag) => ({ url: url(`/blog/tags/${tag.slug}`), priority: 0.3 })),
  ];
}
