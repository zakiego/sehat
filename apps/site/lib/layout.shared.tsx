import type { BaseLayoutProps, LinkItemType } from "fumadocs-ui/layouts/shared"
import { appName, githubUrl } from "./shared"

// The site's mark (site/favicon.svg): a blood cell seen in cross-section, with
// a band of plaque along its top.
export function SehatMark({ className = "size-6 shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <circle cx="16" cy="16" r="15" fill="#f3c9c3" />
      <circle cx="16" cy="16" r="10.5" fill="#d9463f" />
      <path d="M6.2 12.4A10.5 10.5 0 0 1 25.8 12.4C22 15 10 15 6.2 12.4Z" fill="#f2c14e" />
    </svg>
  )
}

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2 font-semibold tracking-tight">
          <SehatMark />
          {appName}
        </span>
      ),
    },
    githubUrl,
    // The hub is light only, so the docs are too.
    themeSwitch: { enabled: false },
    links: [{ text: "Docs", url: "/docs", active: "nested-url" }, hubLink],
  }
}

// The hub at / is plain HTML in site/, not part of this app, so it's a plain
// link with no client-side routing.
export const hubLink: LinkItemType = {
  text: "Open Sehat",
  url: "/",
  external: true,
}
