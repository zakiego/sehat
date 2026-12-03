# Sehat

Health lessons in Indonesian where every lesson is an animation you tap or slide: what the numbers on a lab result mean, how organs work, how common diseases develop, and what goes on a plate. A static site at sehat.zakiego.com, with docs for contributors at `/docs`.

## Users

Indonesian readers who just got a lab result or a diagnosis in the family, mostly on a phone, often from a link in a chat. Visits are short: open one topic, tap through it, maybe share it. Contributors read the docs in English.

## Surfaces

- The hub at `/` (`site/index.html`): a body map and topic cards in four groups.
- Topic pages (`site/<topic>/index.html`): a hero card with the key numbers, then five to seven lessons.
- The docs at `/docs` (`apps/site`), with the changelog last. See `docs/site-contract.md`.

## Product truth

- Each lesson is one animation with a few controls. No text panels beside it.
- Every range is a general adult reference with a named source, never advice for one person.
- Nothing a reader does is stored or sent anywhere.
