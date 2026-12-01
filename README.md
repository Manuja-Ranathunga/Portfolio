# Manuja Ranathunga: portfolio

Personal site with projects, a blog and an about page. Built with Next.js 16 (App Router),
TypeScript, Tailwind CSS and MDX. Every page is prerendered to static HTML.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000, drafts visible
npm run build    # production build, drafts hidden
npm start        # serve the production build
```

## Where things live

| To change… | Edit |
| --- | --- |
| Name, intro, social links, the "Now" list | `src/config/site.ts` |
| About page: bio, education, experience, awards, skills… | `src/config/profile.ts` |
| Projects | `content/projects/*.mdx` |
| Blog posts | `content/blog/*.mdx` |
| Photo | `src/assets/portrait.jpg` (replace the file, keep the name) |
| CV | `public/cv/Manuja_Ranathunga_CV.pdf` |
| Colours and fonts | `src/app/globals.css` (tokens at the top) and `src/app/layout.tsx` |

## Add a project

1. Copy `content/projects/_template.mdx` to `content/projects/your-project.mdx`.
   The file name becomes the URL: `/projects/your-project`.
2. Fill in the frontmatter and write the page in Markdown below it.
3. Set `featured: true` to show it on the home page.

## Write a blog post

1. Copy `content/blog/_template.mdx` to `content/blog/your-post.mdx`.
2. Keep `draft: true` while writing: drafts only appear in `npm run dev`.
3. Remove `draft` (or set it to `false`) to publish.

`content/blog/style-guide.mdx` is a draft that shows everything a post can use: code
blocks with highlighted lines, math (`$…$` and `$$…$$`), tables, `<Callout>` and `<Figure>`.

Tags are free-form. Each tag gets its own page at `/blog/tags/<tag>`, and the RSS feed at
`/feed.xml` updates automatically.

If a frontmatter field is missing or misspelled, the build stops and names the file and field.

## Deploy

The easiest route is [Vercel](https://vercel.com/new): import the GitHub repository and deploy,
no configuration needed. Once you have a custom domain, set the environment variable
`NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) so link previews, the sitemap
and RSS use it.

Any host that runs Node.js also works with `npm run build && npm start`.
