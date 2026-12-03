import { createGetUrl } from "fumadocs-core/source"

export const appName = "Sehat"
export const siteUrl = "https://sehat.zakiego.com"
export const githubUrl = "https://github.com/zakiego/sehat"
// The hub's own headline (site/index.html), in Indonesian like the hub.
export const headline = "Pahami cara kerja tubuhmu lewat animasi yang bisa diketuk"
export const siteDescription =
  "Interactive health lessons in Indonesian. Tap through animations of checkup numbers, how the body works, common diseases and nutrition."
// The hub and topic pages point their og:image here too.
export const siteImage = {
  url: "/og/home.png?v=1",
  width: 1200,
  height: 630,
  alt: `${appName}: ${headline.toLowerCase()}`,
}
// The hub and its topics, written by hand in site/. The sitemap lists them.
export const hubPages = ["/", "/kolesterol/", "/gula-darah/", "/jantung/", "/hipertensi/", "/gizi/"]
export const docsRoute = "/docs"
export const docsImageRoute = "/og/docs"
export const docsContentRoute = "/llms.mdx/docs"
export const searchIndexRoute = "/docs/search.json"

const getContentUrl = createGetUrl(docsContentRoute)

export function getPageMarkdownUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, "content.md"]
  return { segments, url: getContentUrl(segments, page.locale) }
}

const getImageUrl = createGetUrl(docsImageRoute)

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, "image.png"]
  return { segments, url: getImageUrl(segments, page.locale) }
}
