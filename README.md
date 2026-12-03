# Sehat

Health lessons in Indonesian where every lesson is an animation you tap or slide: what the numbers on a lab result mean, how the heart pumps, why salt raises blood pressure, and what goes on a plate.

[Website](https://sehat.zakiego.com) · [Docs](https://sehat.zakiego.com/docs) · [Changelog](https://sehat.zakiego.com/docs/changelog)

> [!NOTE]
> Sehat is experimental and still early. Pages may change between releases. It teaches how the body works and doesn't diagnose anyone, so take a result that worries you to a doctor.

![Sehat: pahami cara kerja tubuhmu lewat animasi yang bisa diketuk](https://sehat.zakiego.com/og/home.png?v=1)

It started as one page explaining a cholesterol result of 340 and grew into a hub of topics. Each topic is a single HTML file with five to seven lessons, and each lesson is one drawing that moves when you tap, slide or toggle something. There are no accounts, no tracking and no requests besides the page's own files.

## Features

- Five topics in four groups: Kolesterol and Gula darah (checkup numbers), Jantung (how the body works), Hipertensi (common diseases) and Gizi (food).
- 27 lessons, from what LDL and HDL are to how a ruptured plaque causes a heart attack or a stroke.
- A hub with a body map: tap an organ to open its topic.
- Every range a lesson shows comes from a named guideline, listed on the [numbers and sources](https://sehat.zakiego.com/docs/numbers) page.
- Built for phones: nothing scrolls sideways from 320 pixels up, and a quick double tap never zooms.

## How it works

The hub and the topics are hand-written HTML, CSS and JavaScript in `site/`, with inline SVG drawings, CSS keyframes and `element.animate()`. The controls are [ui-sdk](https://github.com/vercel-labs/ui) web components, vendored in `site/vendor/ui-sdk`. The docs are a Next.js and Fumadocs app in `apps/site`, exported as static files. `pnpm build` puts both in `dist/`, and one Cloudflare Worker serves it.

## Quick start

```bash
git clone https://github.com/zakiego/sehat.git
cd sehat
python3 -m http.server 4731 --bind 127.0.0.1 --directory site
```

Open `http://127.0.0.1:4731`. The pages need no install.

## Configuration

There's nothing to configure for the pages. For your own deploy, set the Worker name and your domains in `wrangler.jsonc`, and drop the kolesterol.zakiego.com redirect from `src/worker.js`.

## Deployment

```bash
pnpm install
pnpm build
npx wrangler deploy
```

The [deployment docs](https://sehat.zakiego.com/docs/deployment) cover custom domains and what the Worker does.

## Development

Node 24 and pnpm (the version in `package.json` `packageManager`) for the docs:

```bash
pnpm install
pnpm dev:site              # the docs at http://localhost:4830/docs
pnpm typecheck
pnpm test
pnpm build                 # docs export + site/ into dist/
pnpm preview               # serve dist/ at http://127.0.0.1:4731
bash scripts/check-style.sh
node scripts/release.ts check
```

[Add a topic](https://sehat.zakiego.com/docs/add-a-topic) walks through a new topic page. `AGENTS.md` has the conventions.

## Contributing

Bug reports and small fixes are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) has the setup and the conventions, and the [code of conduct](CODE_OF_CONDUCT.md) applies. Report a vulnerability privately, the way [SECURITY.md](SECURITY.md) describes.

## License

[MIT](LICENSE)
