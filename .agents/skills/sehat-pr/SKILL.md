---
name: sehat-pr
description: Open a pull request in zakiego/sehat the repo's way. Branches from origin/main, runs the checks, makes sure the changelog has the change, and opens a draft PR against main with a TL;DR-first body. Use when asked to "open a PR", "create a PR", "ship this", or "/pd" in the sehat repo. Overrides the generic github-create-pr skill here.
---

# Sehat PR

## Before pushing

1. The branch is based on `origin/main`, and the PR targets `main`.
2. Commits are Conventional Commits, one logical change each, checks passing at every commit (`docs/style/git.md`). Scopes in use: `kolesterol`, `gula-darah`, `jantung`, `hipertensi`, `gizi`, `hub`, `site`, `worker`. Breaking changes get `!`.
3. Run the checks:
   ```bash
   pnpm typecheck                    # the docs site
   pnpm test                         # vitest, the changelog parser
   pnpm build                        # docs export merged with site/ into dist/
   bash scripts/check-style.sh
   ```
4. A page in `site/` changed? Run the phone width check on it at load and with every control at its widest state (`bash ~/.agents/skills/zaki-design-ui/scripts/phone-width.sh <url>`), and tap through every lesson you touched at 390 pixels wide.
5. A number changed? `apps/site/content/docs/numbers.mdx` names its source.
6. Changelog: if the change is user-visible, `## Unreleased` in `apps/site/content/docs/changelog.mdx` has its line (`sehat-changelog`), one short sentence. `node scripts/release.ts check` passes. Don't bump the version in the PR: that happens in the release PR (`sehat-release`).
- Visible change? You have before and after screenshots.
- No em dashes in code, comments, docs or the PR. Lesson copy is Indonesian, everything else is English.

## Open it

- Draft, assigned to `zakiego`, labels picked from `gh label list`.
- Body through `--body-file`, never inline. No session links.
- Title is the main commit's subject, Conventional Commits style.

```bash
gh pr create --draft --base main --assignee zakiego --label <label> --title "<type(scope): subject>" --body-file /tmp/sehat-pr.md
```

Body shape (one line per paragraph, GitHub reflows them):

```md
TL;DR: <one or two sentences on what changes for someone using Sehat>

## What changed
- <one line per logical change>

## How I checked
- <commands run and their result>
- <screenshots for visible changes>

## Changelog
<the Unreleased lines this PR adds, or "None: internal only">
```

Right after `gh pr create`, end the changelog line with the new PR's link (`([#N](https://github.com/zakiego/sehat/pull/N))`), commit it as `docs(changelog): link the PR` and push.

When the user asked for the PR, push and create it without showing a draft first, then send the link. Otherwise show the title and body and wait.
