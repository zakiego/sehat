import type { Metadata, Viewport } from "next"
import { Provider } from "@/components/provider"
import { appName, headline, siteDescription, siteImage, siteUrl } from "@/lib/shared"
import "./global.css"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${appName}: ${headline.toLowerCase()}`, template: `%s · ${appName}` },
  description: siteDescription,
  applicationName: appName,
  authors: [{ name: "Zakiego", url: "https://zakiego.com" }],
  // The hub's icon, served from site/ on the same host.
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
  openGraph: { type: "website", siteName: appName, locale: "en_US", images: [siteImage] },
  twitter: { card: "summary_large_image", images: [siteImage] },
}

// The hub's page color (--canvas in site/index.html). The hub is light only.
export const viewport: Viewport = {
  themeColor: "#f6f1ec",
  colorScheme: "light",
}

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <Provider>{children}</Provider>
      </body>
    </html>
  )
}
