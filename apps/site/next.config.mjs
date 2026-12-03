import { createMDX } from "fumadocs-mdx/next"

const withMDX = createMDX()

/** @type {import('next').NextConfig} */
const config = {
  // A fully static site: `next build` writes it to out/, and scripts/merge-site.mjs
  // puts it next to site/ in dist/, which the Worker serves. Nothing runs on a server.
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
}

export default withMDX(config)
