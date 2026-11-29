# phillipcarter.dev

Phillip Carter’s personal site, with essays on building software and working with AI, plus short notes on news and links. Subscribe to posts via [RSS](https://phillipcarter.dev/rss.xml).

[Visit the site](https://phillipcarter.dev)

## Run locally

Use Node.js 24 or newer and the pnpm version pinned in [package.json](package.json).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The site builds without a database or any publishing credentials.

| Command | What it does |
| --- | --- |
| `pnpm check` | Checks Astro templates and TypeScript |
| `pnpm build` | Builds and exports the site to `out/` |
| `pnpm lock` | Refreshes the lockfile after dependency changes |

Run `pnpm preview` after building to preview the production export. Run `python3 scripts/check-export.py` to check local links and assets in `out/`.

## Write a post

Add a Markdown file to [content/posts](content/posts). Its filename becomes the URL slug, so `a-new-post.md` renders at `/posts/a-new-post/`.

```md
---
title: A new post
description: A short summary for the homepage and RSS feed.
date: "2026-11-21"
tags: engineering, ai
---

Write the post here.
```

Only `title` and `date` are required. Label fenced code blocks with a language such as `fsharp`, `go`, or `json` for Shiki highlighting in both themes. Put post images in [public/img](public/img) and reference them as `/img/filename.png`. Edit [about.md](content/pages/about.md) to update both the homepage bio and `/about/`.

## Write a note

Add a Markdown file under [content/notes](content/notes) using `YYYY/Mon/D/slug.md`. The folder names set the publication date, and the filename sets the slug. For example, `content/notes/2026/Nov/9/a-headline-for-the-note.md` appears at `/2026/Nov/9/a-headline-for-the-note/` and in the `/notes/` archive. Use a three-letter English month such as `Nov` and a day without a leading zero.

```md
---
title: A headline for the note
source: "https://example.com/story"
tags: engineering, ai
---

Write a paragraph or two of commentary here.
```

`source` and `tags` are optional. Use the same tag spelling as a post to list both under that tag. Flat note files in `content/notes/` still use their frontmatter `date`.

## Deploy

[The Pages workflow](.github/workflows/pages.yml) checks and builds pull requests. Pushes to `main` and manual runs also deploy `out/`. Pushes that only change the README, agent instructions, or license skip deployment.

For a new setup, select **GitHub Actions** under **Settings → Pages**. To use a custom domain, set it there and point its DNS to GitHub Pages. The workflow detects whether the site is served at the domain root or a project path such as `/website/`. Run the workflow again after changing the domain so the exported links and assets use the new path.

For a local project-path build, run `SITE_BASE_PATH=/website SITE_URL=https://cartermp.github.io/website pnpm build` and serve `out/` under `/website/`.

The static route `/email/` redirects to `email.phillipcarter.dev`.

## How it fits together

- [The collections](src/content.config.ts) validate Markdown frontmatter and derive post and note slugs from filenames. [PostList](src/components/PostList.astro) renders long-form listings, and [Note](src/components/Note.astro) renders short commentary on the notes archive, permalinks, and tag pages.
- [Global CSS](src/styles/global.css) and the [default theme styles](src/styles/creative.css) define the themes. [The site layout](src/layouts/SiteLayout.astro) applies a reader’s saved choice before the page renders.
- [Astro config](astro.config.mjs) wires up Tailwind and Shiki, prefixes Markdown asset URLs for project sites, and preserves encoded tag URLs such as `/tags/F%23/`. [The RSS endpoint](src/pages/rss.xml.ts) preserves existing item identifiers.
- [AGENTS.md](AGENTS.md) records the build and lockfile requirements.

[MIT license](LICENSE)
