# Sehat site: design contract

What's specific to Sehat's public site: the hub and topics in `site/`, and the docs in `apps/site`. The shared rules are in `docs/style/ui.md` and `docs/style/writing.md`. The finish gate checks against both.

## Audience and task

Two groups land on sehat.zakiego.com:

- Indonesian readers who just got a lab result or a diagnosis in the family and want to understand it, mostly on a phone, often from a link in a chat.
- Engineers and contributors who want to see how it's built, add a topic or run their own copy. They go to `/docs`.

Primary task for a reader: pick a topic on the hub and tap through its lessons. Nobody here is buying anything, and nothing asks for an account.

## Category default and its opposite

- Default: a health portal. A wall of article cards, stock photos of doctors, banner ads, "consult now" buttons.
- Predictable opposite: a textbook page, all text and tables.
- Neither. Sehat's idea is that each lesson is one animation you tap or slide, so the hub leads with a body you can tap and every topic page is a column of animations with almost no text.

## The hub is the landing page

The hub (`site/index.html`) is the product, the way todo's app screen is its landing page. It keeps its own frame and doesn't follow the shared landing page shape in `docs/style/ui.md`:

- Header: the Sehat mark and name, then the four topic groups as anchors (hidden under 640px). No `Docs` or `GitHub` pills, because readers aren't contributors.
- Hero: the headline, one sentence, "Lihat topik", and the body map with a link on each organ.
- One section per topic group, with a card per topic.
- No "Experimental" tag. The README and the docs overview carry the experimental note.
- The footer is the shared one: the domain, "built by Zakiego", then Docs, Changelog and GitHub ↗. The same footer closes every topic page.

## Content rules

- Lessons are Indonesian, plain words, short. The docs are English.
- Every number on a page has its source on the docs page "Numbers and sources".
- Every page says it's for learning and isn't a substitute for a doctor.
- No invented numbers, no testimonials, no stock photos, no product or brand names in lessons.

## Look

- Light only. Warm paper (`#f6f1ec`), near-black ink (`#1c1715`) and one blood red (`#d9463f`), with soft rose, amber and green washes behind the hub. The docs use the same paper, ink and red (`apps/site/app/global.css`).
- Pages use the system face. The docs use Inter and JetBrains Mono, like the sibling sites.
- Mark: a blood cell in cross-section with a band of plaque (`site/favicon.svg`).
- Social cards are on the warm paper and live under `/og/`. The hub and every topic share `/og/home.png` for now.

## Docs

- Order: Overview, Quick start, Deployment, then How a topic page works and Add a topic, then Numbers and sources, and the changelog last (`content/docs/meta.json`).
- No theme switch, since the hub has no dark mode.

## Same host as the hub

The docs are a static export (`apps/site/out/`) that `scripts/merge-site.mjs` copies next to `site/` in `dist/`, which the Worker serves.

- The docs never ship `/index.html`, and never a path that `site/` already has. The merge script fails the build on either.
- `robots.txt`, `sitemap.xml`, `/llms.txt` and the social cards come from the docs app. The sitemap lists the hub and topic paths from `hubPages` in `apps/site/lib/shared.ts`.

## States and sizes

- Static pages, so no loading or error states of their own. A lesson works before the ui-sdk components load, from the page's own classes.
- Works at 320, 360, 375, 390 and 430 wide with no sideways scroll, and at 768, 1024 and 1440. A quick double tap never zooms.

## Motion

- Lessons loop only while on screen, and stop for `prefers-reduced-motion`. The hub's heart beats and its vessels flow, and both stop for reduced motion too.
