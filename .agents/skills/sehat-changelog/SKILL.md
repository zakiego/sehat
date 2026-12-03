---
name: sehat-changelog
description: Add a Sehat change to the Unreleased section of the docs changelog (apps/site/content/docs/changelog.mdx). Use whenever a branch changes something a person using Sehat would notice (a topic, a lesson, a number, a fix, the hub or the docs) and before opening its PR, or when asked to "add a changelog entry", "update the changelog" or "note this in the changelog".
---

# Sehat changelog entry

Every PR that changes what Sehat shows the person using it adds its line to `## Unreleased` in `apps/site/content/docs/changelog.mdx`, in the same PR. The release skill (`sehat-release`) later moves that section under a version. Never write a version heading yourself, and never bump `package.json`.

## Does this PR need one?

Yes: new topics and lessons, a changed number or range, fixes a reader could hit, changes to the hub, the docs or the domain.

No: refactors with no visible effect, tests, internal tooling, typo fixes in code comments, agent skills. When unsure, add it. Cutting a line at release time is cheap; finding a missing one isn't.

## How to write it

1. Open the file and find `## Unreleased`. If its body is `Nothing yet.`, replace that line.
2. Put the line under the category it belongs to, creating the heading if needed. Headings go in this order, and only these exist (`CATEGORIES` in `apps/site/lib/changelog.ts`):
   - `### Breaking`: anything a reader or someone running their own copy has to do on upgrade. Always first, entries have no type.
   - `### Topics`: the topic pages, their lessons, animations and numbers.
   - `### Site`: the hub, the docs, the footer, the domain and the Worker.
3. Start the line with its type: `Added: `, `Changed: ` or `Fixed: `. Inside a category, keep Added, then Changed, then Fixed. The type picks the version bump (`node scripts/release.ts suggest` reads it), so mark it honestly: a new lesson marked Fixed would ship as a quiet patch.
4. One line per change, kept short. One sentence of about 15 words, two short sentences at most, and never over 30 words (the check fails past that):
   - Say what they'll notice, not how it works.
   - The why, the limits and the sources go in the docs page and the PR body. The PR link takes the reader there.
   - Name the surface: the topic, the lesson, the page.
   - Breaking lines end with what to do on upgrade. Several steps go in a nested list under the line.
   - Plain English, no em dashes, no bold, no marketing words (`docs/style/writing.md`). Topic and lesson names stay in Indonesian, as the page shows them.
5. End the line with its PR link: `([#123](https://github.com/zakiego/sehat/pull/123))`. A change that took several PRs lists them. The number only exists once the PR is open, so open the PR first (`sehat-pr`), then add the link and push it as a follow-up commit (`docs(changelog): link the PR`).
6. Check it parses:
   ```bash
   node scripts/release.ts check
   ```
   An Unreleased line may wait for its link until the PR is open, but a release won't be cut without it.

## Example

```md
## Unreleased

### Topics

- Fixed: The LDL slider on Kolesterol no longer pushes the page wider than a phone screen. ([#12](https://github.com/zakiego/sehat/pull/12))
```
