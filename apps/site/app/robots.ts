import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/shared"

// Exported as out/robots.txt, served at the root next to the hub.
export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
