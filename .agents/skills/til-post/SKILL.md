---
name: til-post
description:
    Drafts a short TIL blog post in _posts/ from a prompt, matching site front
    matter. Use for TIL requests. Do NOT use for essays; use writing-pro.
---

# Drafting a TIL post

Turn the user's prompt into one short post in `_posts/<year>/`. Never commit,
push, or open a PR: publishing is the user's call.

## Rules

- **One idea per post.** If the prompt holds several, ask whether to split.
- **No long intro or conclusion.** Lead with the thing learned, then a code
  block or example, then one to three sentences of explanation, then sources.
- **Never invent a URL, quote, or command output.** Use only links the user gave
  or you fetched. `lychee` fails the commit on dead links.
- **Footer is mandatory on every draft.** The file's last line, after one blank
  line, is exactly: `<small>_Drafted with AI and edited by me._</small>`
  (required by `AGENTS.md`).
- **Wrap Liquid syntax** (`{{ ... }}`, `{% ... %}`) in `{% raw %}` /
  `{% endraw %}`, including inline code. Jekyll otherwise breaks the build.
- **Include install instructions when the post is about a tool the reader may
  not have** (a CLI, app, or package, not a built-in like `git commit`). Put
  them after the main example and before the footer, as one code block with the
  package manager command. Prefer Homebrew on macOS. Confirm the package name
  first (`brew info <name>` or `brew search <name>`); never guess it. Skip this
  for built-ins and for posts about a flag of a tool the post assumes is
  installed.
- Write in first person, plainly, like telling a coworker. No hype, no filler.

## Workflow

1. **Parse** the prompt: the one thing learned, any source URL, topic tags.
2. **Check duplicates:** `rg -il "<keyword>" _posts`. Read the closest hit. If
   the topic exists, say so and offer to extend that post instead.
3. **Verify** runnable claims by running them, including the install command
   (confirm the package exists with `brew info`; do not reinstall). List
   anything you could not verify in the final reply.
4. **Pick a size.** Short (default): about 50-150 words. Standard: 150-300
   words, adding the problem and context. Title form `Tool: What you learned`
   (for example `Git: Create an empty commit`).
5. **Write** `_posts/<year>/<YYYY-MM-DD>-<slug>.md` with today's date and a
   lowercase hyphenated slug. Template:

    ```markdown
    ---
    layout: single
    title: "Tool: What you learned"
    excerpt: One short phrase
    date: YYYY-MM-DD
    # Uncomment in step 6 once an image passes the gates:
    # header:
    #     overlay_image: /assets/images/<slug>.jpg
    #     overlay_filter: 0.5
    #     image_description: "Plain-language description of the image"
    #     caption: >-
    #         Photo:
    #         [Author](https://commons.wikimedia.org/wiki/File:<name>),
    #         [CC BY-SA 4.0](<LicenseUrl from the API>)
    #     teaser: /assets/images/<slug>-thumbnail.jpg
    categories:
        - til
    tags:
        - <topic>
        - til
    ---

    Body. Wrap at 80 columns.

    Via [source name](https://example.com).

    <small>_Drafted with AI and edited by me._</small>
    ```

    Leave out `last_modified_at`; a pre-commit hook adds it. Indent YAML lists
    four spaces, as in existing posts. See [examples](references/examples.md).

6. **Add an image.** Always attempt this step; it is never optional. Search,
   gate, and apply the best passing candidate without waiting for the user.
    - **Search** Wikimedia Commons only: WebSearch with
      `allowed_domains: ["commons.wikimedia.org"]`. Use one or two concrete
      visual metaphors for the topic (a stuck state, the tool's physical
      analogue), not the tool name.
    - **License gate.** For each candidate, fetch the license from the Commons
      API (`prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1280` on the file's
      title), never from a search snippet. Read `extmetadata.LicenseShortName`,
      `LicenseUrl` and `Artist`. Offer only CC BY, CC BY-SA, CC0 or public
      domain. Reject NC, ND, and anything unknown or under review.
    - **Fit gate.** Offer only landscape images at least 1280 px wide. The hero
      is a `cover` background centred behind the title, so the subject must
      survive a centre crop and the middle must be calm enough for white text.
      Skip diagrams and infographics.
    - **Apply the best, list the rest.** Choose the passing candidate whose
      subject best survives a centre crop. Apply it, then list up to two
      alternates in the final reply, each with its file-page link, license and
      author, so the user can swap. If none pass the gates, or the download or
      `magick` step fails, publish the draft without a header, leave the
      `header:` block commented out, and say why in the final reply. Never relax
      a gate to find an image.
    - **Apply this recipe:**
        1. Download the API's 1280px `thumburl` to `assets/images/<slug>.jpg`.
        2. Make the thumbnail:
           `magick assets/images/<slug>.jpg -resize 90x90^ -gravity center -extent 90x90 assets/images/<slug>-thumbnail.jpg`
        3. Uncomment the template's `header:` block. Keep `overlay_image` and
           `overlay_filter: 0.5`: never use `header.image`, which renders at
           full width and full native height and fills a wide monitor. The
           `caption` credits the author (linked to the file page) and the
           license (linked to `LicenseUrl`); `image_description` says what the
           image shows.
7. **Humanize.** Always call the `humanizer` skill on the draft with the Skill
   tool; it is never optional. Run it before the self-check so the checks cover
   the final text. Tell it to edit only the prose and to leave the front matter,
   code blocks, links, `{% raw %}` blocks and footer untouched. Apply its edits
   to the file.
8. **Self-check:**
    - `til` appears in both `categories` and `tags`
    - no body line over 80 columns (code blocks excepted)
    - Liquid syntax is wrapped in `{% raw %}`
    - every link came from the user or a fetched page
    - `tail -n 1 <file>` prints the footer exactly; add it if missing
    - an image was applied, or the reply says why none was. If applied: `header`
      uses `overlay_image` with `overlay_filter`, the credit link and license
      link are in `caption`, both image files exist, and `file` shows the
      expected sizes (1280 pixels wide for `<slug>.jpg`, 90 x 90 for
      `<slug>-thumbnail.jpg`)
9. **Build:** `bundle exec jekyll build`; fix any error it reports.
10. **Report:** the file path, unverified claims, that the footer was added, the
    image applied (or why none was) with up to two alternates, and what the
    humanizer pass changed.
