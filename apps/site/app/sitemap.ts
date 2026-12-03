import type { MetadataRoute } from "next"
import { hubPages, siteUrl } from "@/lib/shared"
import { source } from "@/lib/source"

// Exported as out/sitemap.xml: the hand-written hub and topics in site/, then
// every docs page.
export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return [...hubPages, ...source.getPages().map((page) => page.url)].map((path) => ({ url: `${siteUrl}${path}` }))
}
