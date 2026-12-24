# proinsias.github.io

Jekyll-based personal website hosted on GitHub Pages.

## Build & Preview

- Always use `bundle exec` prefix: `bundle exec jekyll serve`,
  `bundle exec jekyll build`
- Validate changes with `bundle exec jekyll build` — there is no test suite
- Commit `Gemfile.lock` always (same rule as `poetry.lock`)

## Pre-commit Hooks

- **YAML files must use double quotes** — `double-quote-string-fixer` enforces
  this; using `'single quotes'` triggers an auto-fix commit cycle
- **Commit title max length is 50 characters** — gitlint enforces this, stricter
  than the default
- **`actionlint` + `check-github-workflows`** run on any
  `.github/workflows/*.yml` change — lint before committing
- **`yaml-update-last-modified-date`** auto-modifies `last_modified_at` in post
  front matter — expect to re-stage after editing posts
- **`lychee` link checker** uses `.lycheecache`; slow on first run when adding
  new external links
- `shellcheck` requires Docker Desktop for `.sh` changes

## Git Workflow

Direct commits to `master` are the standard workflow for this repo. The global
rule "never commit directly to `master`" does not apply here.

If `git status` shows the local branch is behind `origin/master`, run
`git pull --ff-only` before committing to avoid unnecessary divergence.

## GitHub Actions

- All workflows restrict execution to the `proinsias` user via
  `github.event.pull_request.user.login == 'proinsias'` — preserve these guards,
  never weaken them

## Site Design

- The site uses its own layouts, not a theme: `_layouts/`, `_includes/`,
  `_sass/site/` (styles, with colours and fonts in `_tokens.scss`),
  `assets/css/main.scss` and `assets/js/main.js`.
- Header and footer links live in `_data/navigation.yml`; the home page's
  research cards live in `_data/research.yml`; the hero copy lives in
  `index.html`'s front matter.
- The About page uses `layout: about`. All its copy (hero, timeline, toolkit,
  contact buttons, closing pictures) lives in `_pages/about.md`'s front
  matter. Keep its toolkit in step with the GitHub profile README
  (`proinsias/proinsias`). Don't name a front matter key `path`: Jekyll owns
  `page.path`.
- Posts and pages use `layout: single`. Category and tag pages link to
  `/categories/#<slug>` and `/tags/#<slug>`; keep those anchors stable.
- Keep text contrast at WCAG AA (4.5:1) against `$ground` when changing
  colours.

## Post and Page Images

- **Set the hero with `header.overlay_image`.** It is shown under the title,
  full column width, cropped to at most 460 px tall with `object-fit: cover`.
- **Always set `image_description`.** It is the hero's alt text.
- **Pick a landscape photo, at least 1280 px wide, under about 250 KB** (JPEG
  quality 75-85 or WebP). The crop keeps the centre, so keep the subject near
  the middle.
- **Keep text-heavy graphics out of the hero.** Diagrams and infographics get
  cropped. Put them inline in the body instead.
- `caption` (Markdown) shows under the hero. `teaser` is kept for social cards;
  make it a 90x90 crop. `overlay_filter` is no longer used and can be left out.

## AI Disclosure

- When you help draft or write a blog post in this repo, end the post with
  `<small>_Drafted with AI and edited by me._</small>` on its own line after a
  blank line.
