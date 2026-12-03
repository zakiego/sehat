# Contributing

Thanks for looking. Sehat is a personal project with one maintainer, so small, focused pull requests get reviewed fastest. For anything bigger than a fix, like a new topic, open an issue first so we can agree on the approach.

## Setup

See [Development](README.md#development) in the README. In short: the pages in `site/` need only `python3 -m http.server 4731 --directory site`. The docs need Node (the version in `package.json` `engines`), pnpm (the version in `packageManager`), then `pnpm install`.

## Before you open a PR

```bash
pnpm typecheck
pnpm test
pnpm build
bash scripts/check-style.sh
node scripts/release.ts check
```

CI runs the same checks. For a change to a page in `site/`, also open it at 390 pixels wide and tap through every lesson you touched: nothing may scroll sideways, and a quick double tap must not zoom.

## Conventions

- Commits, branches, pull requests and changelog entries follow [docs/style/git.md](docs/style/git.md). In short: [Conventional Commits](https://www.conventionalcommits.org), one logical change per commit, and a change someone using Sehat would notice adds one line under `## Unreleased` in `apps/site/content/docs/changelog.mdx`.
- Text follows [docs/style/writing.md](docs/style/writing.md), code follows [docs/style/code.md](docs/style/code.md), and anything visible follows [docs/style/ui.md](docs/style/ui.md). `bash scripts/check-style.sh` checks the writing rules.
- Lesson copy is Indonesian. Code, comments, docs and commit messages are English.
- A new or changed number names its source on the [numbers and sources](https://sehat.zakiego.com/docs/numbers) page in the same PR.
- Don't put real names, real lab results or other health details in examples, fixtures or docs. Use numbers that are plainly made up.

`AGENTS.md` has the full set of conventions.

## Security

Found a vulnerability? Don't open an issue or a pull request. Follow [SECURITY.md](SECURITY.md).

## Code of conduct

Taking part means following the [code of conduct](CODE_OF_CONDUCT.md).

## License

By contributing, you agree your work is released under the [MIT License](LICENSE).
