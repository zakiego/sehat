import { ogImage } from "@/lib/og"
import { headline } from "@/lib/shared"

// Exported as out/og/home.png. The hub and every topic page use it.
export const dynamic = "force-static"

export function GET() {
  return ogImage({
    kicker: "by Zakiego",
    title: headline,
    description: "Angka hasil cek, cara kerja tubuh, penyakit umum dan gizi",
  })
}
