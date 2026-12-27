# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal bilingual blog (Vietnamese at `/vi/`, English at `/en/`; `/` only redirects to one of them) built with Astro as a fully static site, deployed to GitHub Pages at https://bambootv.github.io. No database, no server runtime. The README is in Vietnamese and documents the content rules for the author; keep it in sync when those rules change.

## Commands

```bash
npm run dev               # http://localhost:4321 (also `make dev`)
npm run dev -- --force    # rebuild the content cache; use after editing src/content.config.ts or renaming content folders
npm run check             # astro check (type-check .astro/.ts); there is no linter and no test suite
npm run build             # static output to dist/; this is where content-structure errors surface
npm run preview
```

Deploy: pushing to the `deployment` branch runs `.github/workflows/deploy.yml` (withastro/action, Node 22). `master` is the PR base branch, not the deploy branch.

## Content model: topic → series → post

Everything lives in `src/content/topics/<lang>/`, exactly three levels deep, and each language names its own folders and files. Each folder with an `index.md` is a node; posts are `NN-slug.md(x)` files and only sit inside series folders. There are six topics, ordered from the inner self outwards: `tam-thuc`, `tri-tue`, `suc-khoe`, `cong-viec`, `ket-noi`, `tai-chinh`. The three featured rows on the home page are fixed shortcuts with their own wording (`home.shortcut.*` in `ui.ts`, links in `src/pages/vi/index.astro`), not topics; the areas they link to (`tam-thuc`, `tri-tue`, `suc-khoe`) open their `description` with the same sentence and may add to it, so change both together.

- `src/content.config.ts` defines two collections over the same tree: `series` (every `index.md` below a language folder: topics and series alike) and `posts` (files starting with a digit).
- `src/lib/posts.ts` is the core. `getTopics(lang)` builds the whole tree, picks the right language file per node, numbers siblings by `order`, and **throws build errors** for structural violations (missing `index.md`, folders inside a series, posts outside a series, a topic named after a reserved URL segment, a `vi:` pointing nowhere, two posts with the same `NN` in a series, two pages with the same URL). Topics and series share the `Series` type and are distinguished by `level` (depth).
- URLs mirror each language's own folders with a segment inserted after the topic: `/vi/suc-khoe/chu-de/y-hoc-dong-tay/khac-biet-va-bo-tro/` ↔ `/en/health/topics/eastern-and-western-medicine/differences-and-complements/` (`seriesSegment` in `ui.ts`). The route folders `src/pages/vi/[topic]/chu-de/` and `src/pages/en/[topic]/topics/` must match it. Every node and post carries `paths` (its path in each language); `MainLayout` takes them as `alternates` for the switcher, hreflang and canonical, since `translatePath` only knows the top-level pages. `Series.path` stays the Vietnamese folder path in every language: `shorts.ts` and the home page shortcuts use it. The `NN-` prefix is ordering only and is stripped from the URL.
- A single catch-all route `src/pages/vi/[topic]/chu-de/[...path].astro` (wrapped by `src/pages/en/[topic]/...`) renders every topic, series and post page, using `getSeriesRouteStaticPaths(lang)`, which returns either `{ kind: 'series' }` (→ `SeriesView`) or `{ kind: 'post', prev, next }` (→ `PostView`). Prev/next stay within one series, in reading order.
- `RESERVED` in `posts.ts` is built from `pages` in `src/i18n/ui.ts` plus asset folders and locales; a new top-level page must go into `pages` so topic folders can't take its name.
- Reader-facing names differ from the code's: a topic is called "Lĩnh vực" / "Area" and a series "Chủ đề" / "Topic" (`level.*`, `nav.*` in `ui.ts`). Code keeps `topic`/`series`; the URL segment is `chu-de` in Vietnamese and `topics` in English.

## Short videos (`/vi/video-ngan/`, `/en/shorts/`)

`src/data/shorts.ts` is a hand-edited list of YouTube links with a Vietnamese `title` and an English `titleEn`, each tied to a `topic` and optionally a `series` (Vietnamese folder names). `getShorts(lang)` in `src/lib/shorts.ts` validates it against the content tree and throws build errors. `/vi/video-ngan/` is a grid shuffled in the browser; `/vi/video-ngan/<id>/` is the viewer (`ShortPlayer.astro`): one YouTube iframe driven by the IFrame API. The viewer is laid out like YouTube Shorts but keeps the site's light look and header (the author rejected a dark version), starts with sound, and falls back to muted until the first click where the browser blocks that. Moving between shorts slides a track of three slides like YouTube (the track follows a finger or trackpad, the neighbours show their thumbnails); the middle slide holds the iframe and never moves in the DOM, which would reload it: after each step the slides are refilled and the iframe stays hidden over its thumbnail until the new video plays. Two things to keep: nothing may be laid over the player (YouTube's embed rules, the author's choice), and the embed loops Shorts without ever reporting `ENDED`, so the end is detected from the playback position. Shorts are reached only through this page: topics have no "Video ngắn" series and don't list their shorts; the `topic`/`series` fields only group them.

## i18n

- Astro i18n with `vi` as default locale, but every language is prefixed (`prefixDefaultLocale: true`): pages live in sibling folders `src/pages/vi/` and `src/pages/en/`. Outside them are only `src/pages/index.astro`, which sends `/` to `/vi/` or `/en/` (stored choice, else browser language; noindex, left out of the sitemap), and `src/pages/404.astro`, which also sends old unprefixed links (`/cong-viec/...`, from before the `vi/` move) to `/vi/...`. Locales are also listed in `src/i18n/ui.ts` (`languages`, `defaultLang`) and in the sitemap config in `astro.config.mjs`.
- Every page under `src/pages/en/` is a thin wrapper that imports the Vietnamese page from `src/pages/vi/` and re-exports it (for dynamic routes it calls `getSeriesRouteStaticPaths('en')`). Add new pages in Vietnamese first, then add the matching `en/` wrapper; put language-dependent logic in the shared page via `getLang(Astro.currentLocale)`.
- Top-level menu pages have a URL segment per language, listed in `pages` in `src/i18n/ui.ts`: Bản đồ `/vi/ban-do/` ↔ `/en/map/`, Chủ đề `/vi/chu-de/` ↔ `/en/topics/`, Video ngắn `/vi/video-ngan/` ↔ `/en/shorts/`, Dự án `/vi/du-an/` ↔ `/en/projects/`. The Vietnamese page sits in `src/pages/vi/<vi>/`, its wrapper in `src/pages/en/<en>/`. Build links with `getRelativeLocaleUrl(lang, pagePath(key, lang))`, never a literal segment (links inside Markdown are the exception and must carry the `/vi/` or `/en/` prefix); `MainLayout` uses `translatePath` for the language switcher and hreflang links. The Projects page (`du-an`) holds hard-coded sample cards.
- Content is fully translated and kept close to the Vietnamese (the author's wish), folder and file names included: `src/content/topics/en/` mirrors `vi/` with English names. A translated folder's `index.md` names the Vietnamese folder it translates in `vi:` (omitted means same name); a translated post pairs with the Vietnamese post that has the same `NN` in that series. Keep the two trees in step when adding or changing content. Missing translations fall back to the Vietnamese file (`pick()` in `posts.ts`); the page then shows a fallback notice and `MainLayout` sets `canonical` to the Vietnamese URL. Untranslated posts are excluded from the English RSS (`src/lib/feed.ts`).
- On the first visit an inline script in `MainLayout`'s `<head>` moves the reader to their browser's language (`navigator.languages`: `vi*` → vi, anything else → en), using the page's `hreflang` alternate links, so untranslated pages stay put. Not by IP: the site is static and would need a third-party geo-IP call. The choice is stored in `localStorage['lang']`, after which nothing is redirected again; the VI/EN switcher overwrites it; bots are never redirected (keeps both languages indexed).
- UI strings live in `src/i18n/ui.ts`; the `en` object is typed against `vi`'s keys, so every new key must be added to both.

## Post page

`PostLayout.astro` is a reading view: no sidebar, one centred column about 680px wide (`.post-reading` in `prose.css`), so the reader only reads; the series is reached through the header chips, the series list after the post (`.post-series`, current part highlighted) and prev/next. The header is laid out the Medium way (the author chose this): chips (area, series, "Part n/N") → title → `description` as subtitle → byline with reading time (computed in `PostView.astro`) → action bar (sample views/save/share) → cover image. Body text keeps the theme's Open Sans (the author declined a serif); sizes, spacing and colours follow Medium in `src/styles/prose.css`. `src/lib/rehype-figure.mjs` (registered in `astro.config.mjs`) turns an image alone in its paragraph into a `<figure>` captioned with its title, else its alt text.

## SEO

All head tags come from `MainLayout`: canonical, hreflang (plus `x-default` → the English version, matching the first-visit redirect), Open Graph with `og:locale` and, for posts (`ogType="article"`), `article:published_time`/`modified_time`. A page passes `noindex` to drop out of search results: it then gets `noindex, follow` and no canonical, but keeps its hreflang links, which the redirect script reads. The 404 page and the short-video viewer pages are noindex (viewers are someone else's video with a one-line title; the grid pages stay indexed), and the viewers are filtered out of the sitemap in `astro.config.mjs`. Structured data goes through `src/components/JsonLd.astro` in the `head` slot: `BlogPosting` + `BreadcrumbList` on posts (`PostLayout`), `BreadcrumbList` on area/topic pages (`SeriesView`), and `WebSite` + `Person` on the home page. Top-level pages take their description from `meta.*` in `ui.ts`. `public/robots.txt` points at the sitemap.

## Theme

The look comes from the "Bootstrap Blog" theme (Bootstrap Temple). Its CSS/JS/fonts/images in `public/` are kept verbatim and loaded by `src/layouts/MainLayout.astro`; site-specific styles go in `public/css/custom*.css` or `src/styles/prose.css` (Markdown body), not in the theme files.

Keep pages as close to the original theme markup as possible, including sample blocks that don't work on a static site yet (sidebar search/tags/categories, comments and comment form, view counts, contact and newsletter forms, the home page). Hard-code them rather than removing or redesigning them; the author will wire up real data later. The original converted theme pages are in commit `a4befcc`, and the raw theme is in `bak/theme.zip`. Current posts and series under `src/content/` are placeholder data.

Style reference: combine two styles, the original theme and Medium (https://medium.com). Use Medium as the reference for things like typography, line length, spacing, the reading experience of a post, and how lists of posts and series are presented, applied through the site-specific stylesheets above. When the two conflict (for example, Medium would drop or redesign a theme block, or the theme's look differs from Medium's), don't pick one silently: tell the user what the conflict is, show the options, and let them choose.

## Git workflow

Before starting a task, check the current branch. If it is `master` and the working tree is clean, create a new branch named after what the task does (short kebab-case, e.g. `medium-style-typography`, `add-tags-page`) and do the work there.
