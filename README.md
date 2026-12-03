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
| Name, intro, social links, the "Currently" cards | `src/config/site.ts` |
| About page: bio, education, experience, awards, skills… | `src/config/profile.ts` |
| Projects | `content/projects/*.mdx` |
| Project screenshots and videos | `public/media/projects/<project>/` |
| Blog post cover images | `public/media/blog/<post>/cover.png` |
| Blog posts | `content/blog/*.mdx` |
| Photo | `src/assets/portrait.jpg` (replace the file, keep the name) |
| CV | `public/cv/Manuja_Ranathunga_CV.pdf` |
| Colours and fonts | `src/app/globals.css` (tokens at the top) and `src/app/layout.tsx` |

## Add a project

1. Copy `content/projects/_template.mdx` to `content/projects/your-project.mdx`.
   The file name becomes the URL: `/projects/your-project`.
2. Fill in the frontmatter and write the page in Markdown below it.
3. Set `featured: true` to show it on the home page.

## Add screenshots and demo videos

Every project has a media folder named after its file in `content/projects/`:

```
public/media/projects/
├── trendcast/                     ← content/projects/trendcast.mdx
├── agricultural-price-forecasting/
└── …
```

Drop images (`.png`, `.jpg`, `.webp`, `.gif`, `.svg`) or videos (`.mp4`, `.webm`) into a
project's folder and they appear automatically, with no code changes:

- **Order:** files are sorted by name, so number them: `01-dashboard.png`, `02-demo.mp4`.
- **Cover:** the first file is shown on the project card and at the top of the project page.
  To choose a different one, add `cover: some-file.png` to the project's frontmatter.
- **Captions:** come from the file name: `02-admin_dashboard.png` becomes "Admin dashboard".
- **Video thumbnail (optional):** add an image with the same name plus `.poster`, e.g.
  `demo.mp4` + `demo.poster.jpg`.

Until a folder has files, the project shows a "media coming soon" placeholder while you run
`npm run dev`. The live site hides empty placeholders; set `showMediaPlaceholders: true` in
`src/config/site.ts` to show them there too.

For a new project, create its folder with the same name as the new `.mdx` file.
Keep videos short and compressed (MP4/H.264, ideally under ~20 MB). GitHub rejects files over 100 MB.

## Write a blog post

1. Copy `content/blog/_template.mdx` to `content/blog/your-post.mdx`.
2. Keep `draft: true` while writing: drafts only appear in `npm run dev`.
3. Remove `draft` (or set it to `false`) to publish.

**Featured image:** create `public/media/blog/<post-file-name>/` and put a `cover.png`
(or `.jpg` / `.webp`, ideally 1600×900) in it. It's used as the thumbnail in post lists
and at the top of the post. Other images in that folder can be used inside the post, e.g.
`![Diagram](/media/blog/my-post/diagram.png)`. Posts without a cover get a generated
tile with their first topic.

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
