import { evaluate } from "@mdx-js/mdx";
import { cacheLife } from "next/cache";
import * as runtime from "react/jsx-runtime";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import "katex/dist/katex.min.css";
import { mdxComponents } from "./mdx-components";

const prettyCode: PrettyCodeOptions = {
  theme: { light: "vitesse-light", dark: "vitesse-dark" },
  keepBackground: false,
  defaultLang: { block: "plaintext" },
};

/**
 * Compiles and renders an MDX string. Cached by its source text, so an edit
 * to a post produces a fresh render while unchanged posts are reused.
 */
export async function MDXContent({ source }: { source: string }) {
  "use cache";
  cacheLife("max");

  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm, remarkMath],
    rehypePlugins: [
      rehypeSlug,
      [rehypeAutolinkHeadings, { behavior: "wrap", properties: { className: ["heading-anchor"] } }],
      rehypeKatex,
      [rehypePrettyCode, prettyCode],
    ],
  });

  return (
    <div className="prose">
      <Content components={mdxComponents} />
    </div>
  );
}
