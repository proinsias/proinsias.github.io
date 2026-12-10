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

Direct commits to `master` are the standard workflow for this repo. The
global rule "never commit directly to `master`" does not apply here.

If `git status` shows the local branch is behind `origin/master`, run
`git pull --ff-only` before committing to avoid unnecessary divergence.

## GitHub Actions

- All workflows restrict execution to the `proinsias` user via
  `github.event.pull_request.user.login == 'proinsias'` — preserve these guards,
  never weaken them

## Post and Page Images

- **Use `overlay_image`, never `header.image`, for hero images.** Minimal
  Mistakes stretches `header.image` to the full page width at its native aspect
  ratio, so a 4:3 photo fills a wide monitor. `overlay_image` is a CSS
  `background-size: cover` backdrop whose height follows the title text, so any
  aspect ratio works.
- **Always add `overlay_filter: 0.5`.** The title is drawn in white over the
  image; without the filter, light photos make it unreadable.
- **Pick a landscape photo, at least 1280 px wide, under about 250 KB** (JPEG
  quality 75-85 or WebP). `cover` crops to the centre, so keep the subject near
  the middle and prefer a calm area where the title will sit.
- **Keep text-heavy graphics out of the hero.** Diagrams and infographics get
  cropped and have the title drawn over their own labels. Put them inline in the
  body instead.
- `overlay_image` renders as a background, so `image_description` is not used as
  alt text. Keep it anyway as the record of what the image shows.
- `caption` and `teaser` work unchanged. Make the teaser a 90x90 crop.

## AI Disclosure

- When you help draft or write a blog post in this repo, end the post with
  `<small>_Drafted with AI and edited by me._</small>` on its own line after a
  blank line.
