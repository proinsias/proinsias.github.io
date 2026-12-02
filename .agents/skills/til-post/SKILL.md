---
name: til-post
description: Drafts a short TIL blog post in _posts/ from a prompt, matching site front matter. Use for TIL requests. Do NOT use for essays; use writing-pro.
---

# Drafting a TIL post

Turn the user's prompt into one short post in `_posts/<year>/`. Never commit,
push, or open a PR: publishing is the user's call.

## Rules

- **One idea per post.** If the prompt holds several, ask whether to split.
- **No long intro or conclusion.** Lead with the thing learned, then a code
  block or example, then one to three sentences of explanation, then sources.
- **Never invent a URL, quote, or command output.** Use only links the user
  gave or you fetched. `lychee` fails the commit on dead links.
- **Footer is mandatory on every draft.** The file's last line, after one blank
  line, is exactly:
  `<small>_Drafted with AI and edited by me._</small>` (required by `AGENTS.md`).
- **Wrap Liquid syntax** (`{{ ... }}`, `{% ... %}`) in `{% raw %}` /
  `{% endraw %}`, including inline code. Jekyll otherwise breaks the build.
- Write in first person, plainly, like telling a coworker. No hype, no filler.

## Workflow

1. **Parse** the prompt: the one thing learned, any source URL, topic tags.
2. **Check duplicates:** `rg -il "<keyword>" _posts`. Read the closest hit. If
   the topic exists, say so and offer to extend that post instead.
3. **Verify** runnable claims by running them. List anything you could not
   verify in the final reply.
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
6. **Self-check:**
   - `til` appears in both `categories` and `tags`
   - no body line over 80 columns (code blocks excepted)
   - Liquid syntax is wrapped in `{% raw %}`
   - every link came from the user or a fetched page
   - `tail -n 1 <file>` prints the footer exactly; add it if missing
7. **Build:** `bundle exec jekyll build`; fix any error it reports.
8. **Report:** the file path, unverified claims, and that the footer was
   added. Optionally suggest the `humanizer` skill for a prose pass.
