#!/usr/bin/env node
// Builds dist/, the folder the Worker serves: the hand-written site in site/
// (the hub at / and one folder per topic) plus the docs export from
// apps/site/out (/docs, /llms.txt, /og, robots.txt, sitemap.xml). The docs
// must not ship a root index.html, or it would hide the hub.
//
// Runs after the docs build (see the root `build` script). A file both sides
// have is a collision: it fails the build rather than let one side silently
// replace the other.
import { cpSync, existsSync, readdirSync, rmSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const hub = join(root, 'site')
const docs = join(root, 'apps/site/out')
const dist = join(root, 'dist')

if (!existsSync(docs)) throw new Error(`No docs build at ${relative(root, docs)}. Run: pnpm build:site`)

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? files(path) : [path]
  })
}

if (existsSync(join(docs, 'index.html'))) {
  throw new Error('apps/site/out/index.html would replace the hub at /, which is site/index.html.')
}

const all = files(docs)
const clashes = all.map((f) => relative(docs, f)).filter((rel) => existsSync(join(hub, rel)))
if (clashes.length) {
  throw new Error(`site/ and the docs both have:\n  ${clashes.join('\n  ')}\nRename one of them.`)
}

rmSync(dist, { recursive: true, force: true })
cpSync(hub, dist, { recursive: true })
cpSync(docs, dist, { recursive: true })
console.log(`merge-site: copied site/ and ${all.length} files from apps/site/out into dist/`)
