---
name: link-post
description:
    Drafts a link blog post in _posts/ from an article URL and optional seed
    text: an introduction, the best passages quoted, and commentary. Use for
    "share this article" requests. Do NOT use for TILs (use til-post) or essays
    (use writing-pro).
---

# Drafting a link post

Turn an article URL, plus optional seed text from the user, into one post in
`_posts/<year>/`: a short introduction to the article, its most interesting
passages quoted, and brief commentary. The model post is
`_posts/2025/2025-07-24-writing-code-was-never-the-bottleneck.md`. Never commit,
push, or open a PR: publishing is the user's call.

## Rules

- **Quote only what you fetched.** Every blockquote must be copied verbatim from
  the page you fetched in this session, never from memory or a search snippet.
  If the fetch fails or returns a paywall stub, stop and ask the user to paste
  the text. Do not draft from the title alone.
- **Quote sparingly.** One to four passages, about 200 words in total and well
  under a third of the article. The post sends readers to the source; it does
  not replace it. Mark omissions with `...` and change nothing else, including
  spelling and emphasis.
- **Never invent a URL, quote, statistic, or personal anecdote.** Use only links
  the user gave or the fetched page contains. `lychee` fails the commit on dead
  links.
- **Commentary is the user's voice, not yours.** Build it from the seed text. If
  there is none, write one to three sentences that connect the article to ideas
  already in this blog or ask a pointed question, and claim no experience the
  user has not stated. Say in the final reply that the commentary needs their
  edit.
- **Attribute plainly.** Name the author (or site) and link the article in the
  introduction, as in the model post.
- **Footer is mandatory on every draft.** The file's last line, after one blank
  line, is exactly: `<small>_Drafted with AI and edited by me._</small>`
  (required by `AGENTS.md`).
- **Wrap Liquid syntax** (`{{ ... }}`, `{% ... %}`) in `{% raw %}` /
  `{% endraw %}`, including inline code. Jekyll otherwise breaks the build.
- Write in first person, plainly. No hype, no filler, no "In today's world".

## Workflow

1. **Parse** the prompt: the URL, any seed text, and any topic hints. If there
   is no URL, ask for one.
2. **Check duplicates:** `rg -il "<url host and path>" _posts` and
   `rg -il "<distinctive title words>" _posts`. If the article is already
   linked, say so and offer to extend that post instead.
3. **Fetch** the article with WebFetch (or the `web-fetch` agent if WebFetch is
   unavailable). Note the title, author, and publication date. If the page
   redirects to a different host, use the final URL.
4. **Choose the passages.** Pick the lines a reader would most want to see: the
   thesis, a surprising claim, a sharp example. Prefer passages that stand alone
   without the surrounding text. Skip setup, caveats, and calls to action.
5. **Pick tags.** Reuse existing tags where one fits:
   `rg --no-filename --only-matching '^    - \S+$' _posts | sort | uniq -c | sort -rn | head -40`.
   Add a new tag only when no existing one covers the topic.
6. **Write** `_posts/<year>/<YYYY-MM-DD>-<slug>.md` with today's date and a
   lowercase hyphenated slug taken from the title. Template:

    ```markdown
    ---
    layout: single
    title: "Article title, or a short phrase of your own"
    excerpt: One sentence stating the article's point
    date: YYYY-MM-DD HH:MM
    categories:
        - posts
    tags:
        - <topic>
    ---

    Introduction: who wrote it, the [linked article](https://example.com), and
    its main point in one to three sentences. Wrap at 80 columns.

    > Verbatim quote, wrapped at 80 columns.
    >
    > A second paragraph of the same quote, if needed.

    Commentary in the user's voice: why it matters, where you agree or disagree,
    what to do about it. Optionally a second quote, then more commentary.

    <small>_Drafted with AI and edited by me._</small>
    ```

    Leave out `last_modified_at`; a pre-commit hook adds it. Indent YAML lists
    four spaces. Quote a title that contains a colon. Use the current local time
    for `date`.

    **Shape.** Introduction, then quote, then commentary. With several passages,
    interleave them (quote, one line of reaction, next quote) instead of
    stacking them. Keep the whole post under about 300 words, quotes included.
    The commentary may be as short as one sentence.

7. **Add an image.** Always attempt this step; it is never optional. Follow step
   6 of `.agents/skills/til-post/SKILL.md` (search, license and fit gates, apply
   the best candidate, list alternates) and the "Post and Page Images" rules in
   `AGENTS.md`. Build the search from the article's subject, not its title. Add
   the `header:` block to the front matter in the same field order as the model
   post, after `categories`.
8. **Humanize.** Always call the `humanizer` skill on the draft with the Skill
   tool; it is never optional. Run it before the self-check so the checks cover
   the final text. Tell it to edit only your own prose (introduction and
   commentary) and to leave the front matter, blockquotes, links, `{% raw %}`
   blocks and footer untouched. Rewriting a quote breaks the verbatim rule.
   Apply its edits to the file, keeping the voice in the user's seed text.
9. **Self-check:**
    - every blockquote appears verbatim in the fetched text (search for a
      distinctive phrase from each)
    - the article is linked in the introduction and the URL matches the final
      fetched URL
    - `posts` is in `categories`, and at least one topic is in `tags`
    - an image was applied and passes the `til-post` step 8 image checks, or the
      reply says why none was
    - no body line over 80 columns (blockquote lines included)
    - Liquid syntax is wrapped in `{% raw %}`
    - every link came from the user or the fetched page
    - `tail -n 1 <file>` prints the footer exactly; add it if missing
10. **Build:** `bundle exec jekyll build`; fix any error it reports. If `lychee`
    is installed, also run `lychee --no-progress <file>`.
11. **Report:** the file path, the image applied (or why none was) with up to
    two alternates, anything you could not verify, that the commentary needs the
    user's edit (and whether it came from their seed text or from you), that the
    footer was added, and what the humanizer pass changed.
