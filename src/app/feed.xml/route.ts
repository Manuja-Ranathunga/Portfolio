import { site } from "@/config/site";
import { getPosts } from "@/lib/content";

const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

/** RSS 2.0 feed of published posts, prerendered at build time. */
export function GET() {
  const posts = getPosts().filter((post) => !post.draft);
  const link = (path: string) => new URL(path, site.url).toString();
  const rfc822 = (iso: string) => new Date(`${iso}T00:00:00Z`).toUTCString();

  const items = posts
    .map(
      (post) => `
    <item>
      <title>${escape(post.title)}</title>
      <link>${link(`/blog/${post.slug}`)}</link>
      <guid isPermaLink="true">${link(`/blog/${post.slug}`)}</guid>
      <description>${escape(post.description)}</description>
      <pubDate>${rfc822(post.date)}</pubDate>
      ${post.tags.map((tag) => `<category>${escape(tag)}</category>`).join("")}
    </item>`,
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(site.name)}: Blog</title>
    <link>${link("/blog")}</link>
    <description>${escape(`Notes by ${site.name} on software, data and machine learning.`)}</description>
    <language>en</language>
    <atom:link href="${link("/feed.xml")}" rel="self" type="application/rss+xml" />${
      posts[0] ? `\n    <lastBuildDate>${rfc822(posts[0].updated ?? posts[0].date)}</lastBuildDate>` : ""
    }${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
