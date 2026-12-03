# AGENTS.md

Sehat is a static site of health lessons in Indonesian, where every lesson is an animation you tap or slide. The hub and topic pages are hand-written HTML in `site/`, the docs are a Next.js + Fumadocs app in `apps/site`, and one Cloudflare Worker serves both at sehat.zakiego.com. The human-facing tour is `README.md`. `CLAUDE.md` links here.

## Layout

- `site/index.html`: the hub, with the body map and the topic cards (the `cats` array).
- `site/<topic>/index.html`: one self-contained page per topic: kolesterol, gula-darah, jantung, hipertensi, gizi.
- `site/vendor/ui-sdk/`: a vendored browser build of ui-sdk (0.1.0-beta.23, Apache-2.0, its `LICENSE` sits next to it).
- `src/worker.js`: the Worker. It serves `dist/` and sends the old kolesterol.zakiego.com to `/kolesterol/`.
- `apps/site/`: the docs, the changelog, `llms.txt`, `robots.txt`, the sitemap and the social cards. No home page: the hub is `site/index.html`.
- `scripts/merge-site.mjs`: builds `dist/` from `site/` and the docs export.
- `docs/style/`: the shared writing, code, UI and git rules. `docs/site-contract.md`: what's specific to this site.
- `DESIGN.md`: the design decisions log. `PRODUCT.md`: who it's for and what's true about it.

## Rules

- pnpm only. Never npm or yarn.
- Lesson copy is Indonesian. Code, comments, docs, commits and PRs are English.
- A topic page is one HTML file with its CSS and script inline. Copy the shell of an existing topic. No build step and no framework for `site/`.
- Each lesson is the animation. No code-style text panels or logs beside it.
- Nothing may scroll sideways at 320 to 430 pixels wide, including transformed layers. Place a moving knob with `left`, never `translateX` on a wide layer. Never hide an overflow with `overflow-x: hidden` on the body, and never block pinch zoom.
- `html { touch-action: manipulation; }` on every page, so a double tap doesn't zoom.
- Every `<script>` carries `data-cfasync="false"`. Cloudflare Rocket Loader is on for the zone.
- A new or changed number gets its source on `apps/site/content/docs/numbers.mdx` in the same change.
- A new topic is also added to `cats` in `site/index.html` and to `hubPages` in `apps/site/lib/shared.ts`.
- Match the surrounding code's comment density, naming and idiom.

## Commands

```bash
python3 -m http.server 4731 --bind 127.0.0.1 --directory site   # the hub and topics, no install
pnpm install
pnpm dev:site              # the docs at http://localhost:4830/docs
pnpm typecheck
pnpm test                  # vitest, the changelog parser
pnpm build                 # docs export + site/ into dist/
pnpm preview               # serve dist/ at http://127.0.0.1:4731
pnpm run deploy            # build, then wrangler deploy
bash scripts/check-style.sh
node scripts/release.ts check
bash ~/.agents/skills/zaki-design-ui/scripts/phone-width.sh http://127.0.0.1:4731/kolesterol/
```

`pnpm deploy` is pnpm's own command, so the deploy script needs `pnpm run deploy`. `scripts/setup-worktree.sh` sets up a new git worktree, and `scripts/clean-worktree.sh` deletes a finished one's `node_modules` and build output.

## Versions and changelog

- SemVer. The version lives only in the root `package.json` `"version"`. It is `0.0.0` until the first release, which is `0.1.0`.
- The changelog is `apps/site/content/docs/changelog.mdx` (https://sehat.zakiego.com/docs/changelog). Every user-visible PR adds one short line under `## Unreleased` in the same PR, ending with its PR link once the PR is open. `node scripts/release.ts check` fails when the changelog and the version disagree.
- A release is a PR from `release/vX.Y.Z`, opened with `node scripts/release.ts open <bump>`. Merging it is the maintainer's yes, and `node scripts/release.ts tag-merged` tags it after. Other PRs never bump the version. Never bump it by hand.
- `docs/style/git.md` has the full rules.

## Style

- `docs/style/writing.md`: every piece of text. `bash scripts/check-style.sh` checks it.
- `docs/style/code.md`: every code change.
- `docs/style/ui.md`: the public site's shared look.
- `docs/style/git.md`: branches, commits, pull requests, changelog entries and releases.

In this repo:

- The hub is the landing page and keeps its own frame. Only the shared footer applies to it (`docs/site-contract.md`).
- Merging to `main` doesn't deploy. The maintainer deploys with `pnpm run deploy`.
- The Cloudflare Worker keeps its first name, `paham-kolesterol`, on purpose: renaming it means moving both custom domains.

## Skills

Repo workflows live in `.agents/skills/` (`.claude/skills` links there). Use them instead of improvising:

- `sehat-changelog`: add an Unreleased entry for a user-visible change.
- `sehat-release`: tag the merged release, open the next release PR.
- `sehat-pr`: checks and conventions before opening a PR against `main`.

## Topic pages

Every topic copies the kolesterol shell: the tokens, the sticky top bar with the Sehat mark and the topic crumb, the hero card with the key numbers and the lesson list, one `<section class="demo">` per lesson, the "Ringkasnya" wrap-up and the shared footer.

- `lessons` (an array of `[id, title]`) drives the lesson list, the progress ring (`--total`, `--done`) and the done marks. Each id matches a section.
- Helpers in kolesterol: `artery()` draws the anatomical vessel cutaway, `setBuild()` grows the plaque (`--build`), `shoot()` runs a one-shot with `element.animate()`, `gauge()` positions a knob with `left`, `say()` sets the hint under a stage, `setStatus()` a colored status, `markDone()` a finished lesson.
- An `IntersectionObserver` sets `data-paused` on lessons off screen. `prefers-reduced-motion` stops the loops.
- ui-sdk components (`ui-button`, `ui-slider`, `ui-segmented-control`, `ui-toggle-group`, `ui-radio-group`, `ui-popover`, `ui-collapsible`) are styled through `data-slot`. The base look sits on the page's own classes so a lesson reads right before the components load. Listen for `action` on buttons and `valuechange` on the rest.

## Build and deploy

`pnpm build` runs `next build` in `apps/site` (a static export to `apps/site/out`), then `scripts/merge-site.mjs` copies `site/` and the export into `dist/`. `wrangler.jsonc` serves `dist/` through the `ASSETS` binding with `run_worker_first`, so the Worker can redirect the old host. Deploys go to the Zakiego Lab Cloudflare account.
